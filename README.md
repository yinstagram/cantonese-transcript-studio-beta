# CTS official website

Static GitHub Pages site for Cantonese Transcript Studio. No build step or server-side processing.

## Preview and checks

Run `python3 -m http.server 8766 --bind 127.0.0.1` in this directory, then open `http://127.0.0.1:8766/`.
Run `npm test` for timeline, enrollment, speaker-switch and export-format checks.

## Content and assets

- `content.js` is the single authority for demo labels, storyboard captions, speaker names, example exports, and beta status. Native labels were checked against CTS `Strings.swift` and the enrollment flow.
- `index.html` contains the remaining static website copy. No duplicate caption plates are used.
- `demo-state.js` derives the deterministic 15-second public storyboard. `app.js` renders both timeline and interactive scenarios.
- `assets/cts-subtitle-editor.jpg` is an existing real CTS test-fixture screenshot, reviewed for private content. It is not a general accuracy benchmark.
- `assets/interview-guests.webp` is an original image generated with the built-in imagegen tool. Prompt: four adult East Asian interview guests on four stools, left-to-right teal-clad woman, blue-clad man, rose-clad woman, ochre-clad man with glasses; white background, restrained editorial ink illustration, no text or logos. The illustration is not footage of a real product test.
- `assets/vendor/icons.js` contains only the Lucide icons used by this site, extracted from the installed package. License accompanies the subset.
- Format downloads are expressly labeled illustrative examples, not actual transcription results.

## Release boundary

Build 44 remains historical and is not promoted as a portable download. The 2026-09-19 read-only distribution check returned 12 PASS / 4 FAIL: development bundle identifier, missing embedded Python, missing bundled FFmpeg/ffprobe, external runtime paths. The existing archive is retained unchanged in Git for historical continuity, but excluded from the Pages build through `_config.yml`.

The current internal prerelease is the v0.8.36 Build 74 update. Its published update ZIP is 8,679,580 bytes with SHA-256 `15632430fb740c3fd36d29b5a3e4c317f9fc01c738a26e16e4c84d8ee8c2cf74`. It is an App-only package that requires an existing local runtime from Build 55 or later; quit the old app, replace it in Applications, and preserve Jobs, models, runtime and speaker projects in place. The extracted app is v0.8.36 Build 74 and passes strict code-sign verification. It remains ad-hoc signed and is not Apple-notarized; clean-machine portability and notarization are deliberately deferred. The compatibility boundary remains Apple Silicon and macOS 26.2 or later because the existing MLX runtime's Mach-O minimum OS is 26.2 even though the app plist declares 14.0. Do not describe a scripted demo as live recognition or imply gimbal control.

Build 74 also publishes `cts-local-mcp-v0.8.36-build74.zip`, 9,367 bytes with SHA-256 `0f7aed2a4f6c9b9d21e402b20893ca485bdcc48800ef3b6312b12e07dc5d6642`. The stdio adapter is verified against the installed App with a real M4A journey: MCP create -> poll -> TXT/SRT export -> App restart -> same-job persistence read-back. It only connects to loopback, reads the local 0600 API token, accepts absolute media paths from the Desktop/Downloads/Documents/Movies/Music allowlist, and does not accept URLs or bypass dual-model review.

## Deployment

Existing repository: `yinstagram/cantonese-transcript-studio-beta`, branch `main`, Pages root `/`. Validate exact content before push and compare the deployed files and browser behavior afterwards. Private QA files remain in ignored `.qa/` and are never published.
