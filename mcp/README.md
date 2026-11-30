# CTS Local MCP v0.8.36 Build 74

呢個包俾 MCP client 喺本機直接連接 CTS Local API，唔使 GUI automation。

## 條件

1. 已安裝 CTS / Twilight v0.8.36 Build 74。
2. App 已開啟。
3. 設定 → Local API 已啟用，並且已按提示重開 App。
4. macOS 內置 `/usr/bin/python3` 可用。

## 安裝

解壓後執行：

```zsh
zsh ./install-cts-mcp.sh
```

會安裝到 `~/.cts-mcp/cts-mcp-stdio.py`，並產生 `~/.cts-mcp/mcp-client-config.json`。

## Claude Code

```zsh
claude mcp add --scope user cts-local -- /usr/bin/python3 "$HOME/.cts-mcp/cts-mcp-stdio.py"
```

## Codex / Cursor / generic MCP

將 `~/.cts-mcp/mcp-client-config.json` 內嘅 `mcpServers.cts-local` merge 入你嘅 MCP config。

## Tools

- `cts_health`
- `cts_capabilities`
- `cts_create_job`
- `cts_get_job`
- `cts_cancel_job`
- `cts_export_transcript`

## Security boundary

- stdio MCP 只連接 `127.0.0.1` Local API。
- token 讀自本機 0600 status file，唔會上傳或寫入 log。
- v1 只接受 Desktop、Downloads、Documents、Movies、Music 內嘅 absolute media path。
- 唔接受 URL；URL 下載請先用 App downloader。
- `workflow_preset` 只係 fast/balanced/high_accuracy；唔會跳過雙模型覆核。
