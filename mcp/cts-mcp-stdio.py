#!/usr/bin/env python3
"""Small stdio MCP server for the opt-in CTS loopback Local API."""

from __future__ import annotations

import base64
import hashlib
import json
import os
import stat
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any


SERVER_NAME = "cts-local-mcp"
SERVER_VERSION = "1.0.0"
PROTOCOL_VERSION = "2024-11-05"
MAX_RESPONSE_BYTES = 8 * 1024 * 1024
DEFAULT_ALLOWED_ROOTS = (
    "~/Desktop",
    "~/Downloads",
    "~/Documents",
    "~/Movies",
    "~/Music",
)
SUPPORTED_EXTENSIONS = frozenset(
    {".mp4", ".mov", ".mkv", ".m4v", ".avi", ".webm",
     ".wav", ".mp3", ".m4a", ".aac", ".flac", ".aiff", ".aif", ".ogg", ".opus"}
)
EXPORT_FORMATS = ("txt", "timestamp_txt", "srt", "vtt", "json", "csv")
MODEL_IDS = (
    "Qwen/Qwen3-ASR-1.7B",
    "Qwen/Qwen3-ASR-0.6B",
    "Qwen/Qwen3-ForcedAligner-0.6B",
    "sherpa-onnx-wenetspeech-yue-u2pp-conformer-ctc-zh-en-cantonese-"
    "int8-2025-09-10",
    "whisper.cpp/large-v3",
    "whisper.cpp/small",
    "sherpa-onnx-pyannote-segmentation-3-0",
    "3dspeaker_speech_campplus_sv_zh-cn_16k-common",
    "FluidInference/diar-streaming-sortformer-coreml",
)
WORKFLOW_PRESETS = {
    "fast": {
        "primary_model": "Qwen/Qwen3-ASR-0.6B",
        "accuracy_mode": False,
        "forced_alignment_enabled": False,
        "speaker_diarization_enabled": False,
        "local_arbiter_enabled": False,
    },
    "balanced": {
        "primary_model": "Qwen/Qwen3-ASR-1.7B",
        "accuracy_mode": False,
        "forced_alignment_enabled": True,
        "speaker_diarization_enabled": True,
        "local_arbiter_enabled": False,
    },
    "high_accuracy": {
        "primary_model": "Qwen/Qwen3-ASR-1.7B",
        "accuracy_mode": True,
        "forced_alignment_enabled": True,
        "speaker_diarization_enabled": True,
        "local_arbiter_enabled": False,
    },
}


class MCPError(Exception):
    def __init__(self, code: int, message: str, *, data: Any = None) -> None:
        super().__init__(message)
        self.code = code
        self.message = message
        self.data = data


def json_rpc_error(code: int, message: str, *, request_id: Any = None, data: Any = None) -> dict[str, Any]:
    error: dict[str, Any] = {"code": code, "message": message}
    if data is not None:
        error["data"] = data
    return {"jsonrpc": "2.0", "id": request_id, "error": error}


def json_rpc_result(result: Any, *, request_id: Any) -> dict[str, Any]:
    return {"jsonrpc": "2.0", "id": request_id, "result": result}


def input_schema(properties: dict[str, Any], required: list[str] | None = None) -> dict[str, Any]:
    return {
        "type": "object",
        "properties": properties,
        "additionalProperties": False,
        **({"required": required} if required else {}),
    }


TOOLS = [
    {
        "name": "cts_health",
        "description": "Check the running CTS Local API without exposing its token.",
        "inputSchema": input_schema({}),
    },
    {
        "name": "cts_capabilities",
        "description": "Read CTS workflow presets, installed model state and limits.",
        "inputSchema": input_schema({}),
    },
    {
        "name": "cts_create_job",
        "description": "Create an asynchronous local-media transcription job.",
        "inputSchema": input_schema(
            {
                "source_path": {"type": "string", "description": "Absolute local media path."},
                "workflow_preset": {
                    "type": "string",
                    "enum": ["fast", "balanced", "high_accuracy"],
                    "default": "balanced",
                },
                "primary_model": {
                    "type": "string",
                    "enum": ["Qwen/Qwen3-ASR-1.7B", "Qwen/Qwen3-ASR-0.6B"],
                },
                "vocabulary": {
                    "type": "array",
                    "items": {"type": "string", "maxLength": 100},
                    "maxItems": 100,
                },
                "speaker_num_speakers": {"type": "integer", "minimum": 1, "maximum": 20},
                "speaker_diarization_enabled": {"type": "boolean"},
                "forced_alignment_enabled": {"type": "boolean"},
                "local_arbiter_enabled": {"type": "boolean"},
                "auto_start": {"type": "boolean", "default": True},
            },
            ["source_path"],
        ),
    },
    {
        "name": "cts_get_job",
        "description": "Read one asynchronous CTS job by id.",
        "inputSchema": input_schema({"job_id": {"type": "string", "minLength": 1}}, ["job_id"]),
    },
    {
        "name": "cts_cancel_job",
        "description": "Request cancellation for one running or queued CTS job.",
        "inputSchema": input_schema({"job_id": {"type": "string", "minLength": 1}}, ["job_id"]),
    },
    {
        "name": "cts_export_transcript",
        "description": "Read one completed transcript export and its SHA-256.",
        "inputSchema": input_schema(
            {
                "job_id": {"type": "string", "minLength": 1},
                "format": {"type": "string", "enum": list(EXPORT_FORMATS)},
            },
            ["job_id", "format"],
        ),
    },
]


def status_path() -> Path:
    configured = os.environ.get("CTS_MCP_STATUS_PATH")
    if configured:
        return Path(configured).expanduser()
    return Path.home() / "Library/Application Support/Cantonese Transcript Studio/local-api.json"


def load_api_config() -> dict[str, Any]:
    path = status_path()
    try:
        mode = path.stat(follow_symlinks=False).st_mode
        if stat.S_ISLNK(mode):
            raise ValueError("Local API status file 不允許 symlink")
        if not stat.S_ISREG(mode):
            raise ValueError("Local API status file 必須係普通檔案")
        if stat.S_IMODE(mode) != 0o600:
            raise ValueError(f"Local API status file 權限必須係 0600，目前係 {stat.S_IMODE(mode):04o}")
        payload = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError as exc:
        raise MCPError(-32000, "CTS Local API 未啟用；請開啟 App 並在設定開啟 Local API") from exc
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        raise MCPError(-32000, f"CTS Local API status file 無效：{exc}") from exc
    if not isinstance(payload, dict) or payload.get("enabled") is not True:
        raise MCPError(-32000, "CTS Local API 已關閉；請開啟 App 並在設定啟用")
    token = payload.get("token")
    base_url = payload.get("base_url")
    if not isinstance(token, str) or not token:
        raise MCPError(-32000, "CTS Local API status file 缺少有效 token")
    if not isinstance(base_url, str) or not base_url.startswith("http://127.0.0.1:"):
        raise MCPError(-32000, "CTS Local API 只允許 loopback base URL")
    return {"token": token, "base_url": base_url.rstrip("/")}


def api_request(config: dict[str, Any], method: str, path: str, *, body: Any = None) -> tuple[int, bytes]:
    data = None if body is None else json.dumps(body, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    headers = {"Accept": "application/json", "X-CTS-Token": config["token"]}
    if data is not None:
        headers["Content-Type"] = "application/json"
        headers["Content-Length"] = str(len(data))
    request = urllib.request.Request(config["base_url"] + path, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            payload = response.read(MAX_RESPONSE_BYTES + 1)
            status = int(response.status)
    except urllib.error.HTTPError as exc:
        payload = exc.read(MAX_RESPONSE_BYTES + 1)
        status = int(exc.code)
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise MCPError(-32000, f"連接唔到 CTS Local API：{exc}") from exc
    if len(payload) > MAX_RESPONSE_BYTES:
        raise MCPError(-32000, "CTS Local API 回應超出 MCP 上限")
    return status, payload


def decode_json(status: int, payload: bytes) -> Any:
    try:
        value = json.loads(payload.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise MCPError(-32000, "CTS Local API 回應唔係有效 JSON") from exc
    if status >= 400:
        message = value.get("error", {}).get("message") if isinstance(value, dict) else None
        code = -32602 if status in {400, 404, 405} else -32000
        raise MCPError(code, message or f"CTS Local API HTTP {status}")
    return value


def allowed_roots() -> list[Path]:
    configured = os.environ.get("CTS_MCP_ALLOWED_ROOTS")
    raw_roots = configured.split(":") if configured else list(DEFAULT_ALLOWED_ROOTS)
    roots: list[Path] = []
    for raw in raw_roots:
        raw = raw.strip()
        if not raw:
            continue
        root = Path(raw).expanduser()
        try:
            resolved = root.resolve(strict=True)
        except OSError as exc:
            raise MCPError(-32000, f"MCP allowed root 無效：{root}") from exc
        if not resolved.is_dir():
            raise MCPError(-32000, f"MCP allowed root 唔係資料夾：{root}")
        roots.append(resolved)
    if not roots:
        raise MCPError(-32602, "MCP media allowlist 係空")
    return roots


def validate_media_source(raw_path: Any) -> str:
    if not isinstance(raw_path, str) or not raw_path or "\x00" in raw_path:
        raise MCPError(-32602, "source_path 必須係非空文字")
    candidate = Path(raw_path).expanduser()
    if not candidate.is_absolute():
        raise MCPError(-32602, "source_path 必須係 absolute path")
    if candidate.suffix.casefold() not in SUPPORTED_EXTENSIONS:
        raise MCPError(-32602, "source_path 副檔名唔係 CTS 支援嘅媒體")
    try:
        if candidate.is_symlink() or not candidate.is_file():
            raise ValueError("source_path 必須係普通媒體檔案")
        resolved = candidate.resolve(strict=True)
    except OSError as exc:
        raise MCPError(-32602, f"source_path 存取失敗：{exc}") from exc
    except ValueError as exc:
        raise MCPError(-32602, str(exc)) from exc
    for root in allowed_roots():
        try:
            resolved.relative_to(root)
        except ValueError:
            continue
        return str(resolved)
    raise MCPError(-32602, "source_path 喺 MCP allowlist 之外")


def valid_job_id(raw: Any) -> str:
    if not isinstance(raw, str) or not raw or Path(raw).name != raw or raw in {".", ".."}:
        raise MCPError(-32602, "job_id 無效")
    return raw


def bool_arg(arguments: dict[str, Any], name: str) -> bool | None:
    if name not in arguments:
        return None
    value = arguments[name]
    if not isinstance(value, bool):
        raise MCPError(-32602, f"{name} 必須係布林值")
    return value


def build_create_payload(arguments: dict[str, Any]) -> dict[str, Any]:
    unknown = set(arguments) - {
        "source_path", "workflow_preset", "primary_model", "vocabulary",
        "speaker_num_speakers", "speaker_diarization_enabled",
        "forced_alignment_enabled", "local_arbiter_enabled", "auto_start",
    }
    if unknown:
        raise MCPError(-32602, f"未知欄位：{', '.join(sorted(unknown))}")
    preset_name = arguments.get("workflow_preset", "balanced")
    if preset_name not in WORKFLOW_PRESETS:
        raise MCPError(-32602, "workflow_preset 必須係 fast、balanced 或 high_accuracy")
    payload: dict[str, Any] = {
        "source_path": validate_media_source(arguments.get("source_path")),
        **WORKFLOW_PRESETS[preset_name],
    }
    payload["wenet_timing_retime_enabled"] = (
        payload["accuracy_mode"] and payload["forced_alignment_enabled"]
    )
    if "primary_model" in arguments:
        value = arguments["primary_model"]
        if value not in {"Qwen/Qwen3-ASR-1.7B", "Qwen/Qwen3-ASR-0.6B"}:
            raise MCPError(-32602, "primary_model 只支援 Qwen3-ASR 1.7B 或 0.6B")
        payload["primary_model"] = value
    vocabulary = arguments.get("vocabulary", [])
    if not isinstance(vocabulary, list) or len(vocabulary) > 100:
        raise MCPError(-32602, "vocabulary 必須係最多 100 項嘅 array")
    if any(not isinstance(item, str) or len(item) > 100 for item in vocabulary):
        raise MCPError(-32602, "vocabulary 每項必須係最多 100 字嘅文字")
    payload["vocabulary"] = vocabulary
    speakers = arguments.get("speaker_num_speakers")
    if speakers is not None and (
        isinstance(speakers, bool) or not isinstance(speakers, int) or not 1 <= speakers <= 20
    ):
        raise MCPError(-32602, "speaker_num_speakers 必須係 1 至 20")
    if speakers is not None:
        payload["speaker_num_speakers"] = speakers
    for field in ("speaker_diarization_enabled", "forced_alignment_enabled", "local_arbiter_enabled"):
        value = bool_arg(arguments, field)
        if value is not None:
            payload[field] = value
    if payload["local_arbiter_enabled"] and preset_name != "high_accuracy":
        raise MCPError(-32602, "local_arbiter_enabled 只可以配合 high_accuracy")
    auto_start = arguments.get("auto_start", True)
    if not isinstance(auto_start, bool):
        raise MCPError(-32602, "auto_start 必須係布林值")
    payload["auto_start"] = auto_start
    return payload


def tool_result(value: Any) -> dict[str, Any]:
    return {
        "content": [{"type": "text", "text": json.dumps(value, ensure_ascii=False, sort_keys=True)}],
        "structuredContent": value,
        "isError": False,
    }


def call_tool(name: str, arguments: Any) -> dict[str, Any]:
    if not isinstance(arguments, dict):
        raise MCPError(-32602, "arguments 必須係 object")
    config = load_api_config()
    if name == "cts_health":
        status, payload = api_request(config, "GET", "/health")
        return tool_result(decode_json(status, payload))
    if name == "cts_capabilities":
        status, payload = api_request(config, "GET", "/capabilities")
        value = decode_json(status, payload)
        if value.get("schema") != "cts.local-api-capabilities/v1":
            raise MCPError(-32000, "CTS capabilities schema 不支援；請更新 CTS")
        return tool_result(value)
    if name == "cts_create_job":
        status, payload = api_request(config, "POST", "/jobs", body=build_create_payload(arguments))
        value = decode_json(status, payload)
        job = value.get("job") if isinstance(value, dict) else None
        if not isinstance(job, dict) or not isinstance(job.get("id"), str):
            raise MCPError(-32000, "CTS Local API create 回應缺少 job id")
        return tool_result({
            "job_id": job["id"],
            "status": job.get("status"),
            "auto_started": arguments.get("auto_start", True),
        })
    if name == "cts_get_job":
        job_id = valid_job_id(arguments.get("job_id"))
        status, payload = api_request(config, "GET", f"/jobs/{urllib.request.quote(job_id, safe='')}")
        return tool_result(decode_json(status, payload))
    if name == "cts_cancel_job":
        job_id = valid_job_id(arguments.get("job_id"))
        status, payload = api_request(config, "POST", f"/jobs/{urllib.request.quote(job_id, safe='')}/cancel", body={})
        return tool_result(decode_json(status, payload))
    if name == "cts_export_transcript":
        job_id = valid_job_id(arguments.get("job_id"))
        selected_format = arguments.get("format")
        if selected_format not in EXPORT_FORMATS:
            raise MCPError(-32602, "format 必須係 CTS 支援嘅文字字幕格式")
        job_status, job_payload = api_request(config, "GET", f"/jobs/{urllib.request.quote(job_id, safe='')}")
        job = decode_json(job_status, job_payload)
        export_path = (job.get("exports") or {}).get(selected_format)
        if not isinstance(export_path, str):
            raise MCPError(-32602, "呢份 export 未完成")
        status, payload = api_request(
            config, "GET", f"/jobs/{urllib.request.quote(job_id, safe='')}/export/{selected_format}"
        )
        if status >= 400:
            decode_json(status, payload)
        if not payload:
            raise MCPError(-32000, "CTS export 回應係空")
        try:
            text = payload.decode("utf-8")
        except UnicodeDecodeError as exc:
            raise MCPError(-32000, "export 唔係 UTF-8 文字") from exc
        return tool_result({
            "job_id": job_id,
            "format": selected_format,
            "text": text,
            "byte_count": len(payload),
            "sha256": hashlib.sha256(payload).hexdigest(),
        })
    raise MCPError(-32602, f"未知 tool：{name}")


def handle_message(message: Any) -> dict[str, Any] | None:
    if not isinstance(message, dict):
        return json_rpc_error(-32600, "Invalid Request")
    method = message.get("method")
    request_id = message.get("id")
    is_request = "id" in message
    if method == "initialize" and is_request:
        return json_rpc_result(
            {
                "protocolVersion": PROTOCOL_VERSION,
                "capabilities": {"tools": {"listChanged": False}},
                "serverInfo": {"name": SERVER_NAME, "version": SERVER_VERSION},
            },
            request_id=request_id,
        )
    if method == "notifications/initialized":
        return None
    if method == "ping" and is_request:
        return json_rpc_result({}, request_id=request_id)
    if method == "tools/list" and is_request:
        return json_rpc_result({"tools": TOOLS}, request_id=request_id)
    if method == "tools/call" and is_request:
        params = message.get("params") or {}
        name = params.get("name")
        arguments = params.get("arguments") or {}
        try:
            return json_rpc_result(call_tool(name, arguments), request_id=request_id)
        except MCPError as exc:
            return json_rpc_result(
                {
                    "content": [{"type": "text", "text": exc.message}],
                    "isError": True,
                    **({"structuredContent": exc.data} if exc.data is not None else {}),
                },
                request_id=request_id,
            )
    if is_request:
        return json_rpc_error(-32601, f"Method not found: {method}", request_id=request_id)
    return None


def main() -> int:
    for raw in sys.stdin:
        raw = raw.strip()
        if not raw:
            continue
        try:
            message = json.loads(raw)
        except json.JSONDecodeError as exc:
            response = json_rpc_error(-32700, "Parse error", data=str(exc))
        else:
            response = handle_message(message)
        if response is not None:
            sys.stdout.write(json.dumps(response, ensure_ascii=False, separators=(",", ":")) + "\n")
            sys.stdout.flush()
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        raise SystemExit(130)
