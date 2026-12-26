# Twilight official website

Static GitHub Pages site for Twilight (formerly Cantonese Transcript Studio). No build step or server-side processing.

## Pages

`index.html` (home + LazyCamman interactive tutorial), `features.html`, `download.html`, `guides.html`, `roadmap.html`, `changelog.html`, `privacy.html`, `licenses.html`, `faq.html`.

## Preview and checks

Run `python3 -m http.server 8766 --bind 127.0.0.1` in this directory, then open `http://127.0.0.1:8766/`.
Run `npm test`: storyboard/demo checks, shared header/footer consistency, internal links and anchors, SEO/OG metadata, WCAG AA colour tokens (light and dark), a clause-level false-claim checker (a negation must bind to the risky term; positive assertions such as 已公證 / 控制相機 / 喺 App Store 下載 are banned; a dev/roadmap feature can never be called available), with the known false sentences as negative controls, the release gate, and the release-flip simulation.

Optional browser QA (needs Python Playwright with Chromium; not a site dependency). Serve the site on port 8791 (`python3 -m http.server 8791 --bind 127.0.0.1`), then from this directory:

- `python3 tools/qa/shoot.py <outdir>` full-page screenshots of every page at 1440 and 375 px, light and dark, plus console errors and horizontal overflow.
- `python3 tools/qa/contrast.py` measures rendered text against its real background on every page in both themes and lists anything under WCAG AA.
- `python3 tools/qa/interact.py` checks skip link focus, theme toggle cycle, `?status=` feature filter, MCP tab arrow keys and the mobile menu with Esc.

## Releasing a new build (coordinator)

Current state: 0.9.1 Build 76 (`release091`) is live; 0.9.0 Build 75 (`release090`) is kept as history. 0.9.2 (`release092`) is **prepared, not live**: its fields (including `build`) are `PLACEHOLDER` and `ready: false`, so the site still offers 0.9.1. Nothing about 0.9.2 (download, changelog entry, features.js wording, guides, privacy line, known issue) is shown until `release092` is complete and `ready: true`. The steps below were written for 0.9.1; for 0.9.2 do the same on `release092`, and also set `release092.build` (integer) and check `release092.firstCutVariant` (kept `'not-bundled'` until someone has run `unzip -l` on the 0.9.2 ZIP). The 0.9.2 release notes and wording come from the round-3 lane reports and stay `實驗性` / not field-tested.

1. `content.js` → `release091.firstCutVariant`: `'not-bundled'` (default, true while the ZIP has no `Tools/llama-server`) or `'bundled'` (only if the packager really put llama-server in the ZIP and `audit_distribution.sh` passed). This changes only the model-scoring sentences (release note, feature conditions, guide, known issue); both variants are claim-checked.
2. `content.js` → `release091`: fill every `PLACEHOLDER` (url, fileName, sizeLabel, sha256, shaUrl = url + `.sha256`, date `YYYY-MM-DD`, `mcp.url`/`mcp.sha256` for the `.mcpb`, or `mcp: null`) and set `ready: true`. Assets must be GitHub Releases assets of this repo. The notes (`release091Notes`) were written from the round-2 lane reports; re-read them against the final build before flipping.
3. `node tools/shell.mjs` (re-bakes every `data-bake` status/release text into the static pages), then `npm test`.

Flipping `ready` makes `release091` the current release everywhere: download panel (file, size, SHA-256, `.sha256` link, `.mcpb`), changelog (0.9.1 on top, 0.9.0 stays as history), "fresh Mac" advice, SHA command, system-requirements line, MCP guide (Local API step, `.mcpb` name, troubleshooting), features.js 0.9.1 wording (`patch091`, `added091`), known issues and roadmap. `tests/handoff.test.mjs` copies the site to a temp folder, performs this flip with synthetic values and runs the whole suite there, so a broken handoff fails `npm test` before release. For 0.9.2 the same flip applies to `release092` (`patch092`/`added092` in features.js, `since092` texts in content.js); `tests/handoff.test.mjs` simulates both flips. For the next build after 0.9.2, add a `release093`-style block the same way, keep the old objects as final history, and extend `release`'s selection.

## Where to edit (single authorities)

- `features.js`: every feature and its one honest `status` (the live 0.9.0 catalog; 0.9.1-only wording lives in `patch091`/`added091` and applies when 0.9.1 is live) (`beta` 已可用 Beta / `experimental` 實驗性 / `dev` 開發中 / `roadmap` 路線圖) plus the three core features. When a build ships a feature, change its status here only; `tests/catalog.test.mjs` keeps unshipped features at dev/roadmap until the shipped list is updated deliberately.
- `content.js`: `release090` (live), `release091` (prepared; fields marked `PLACEHOLDER` must be filled and `ready: true` set by the release coordinator; tests refuse a ready release without a real https URL and 64-hex SHA-256), `release` (whichever is current), `firstCutVariants`, `changelog`, `roadmap`, `knownIssues`, `mcpClients`, `links`, and the legacy Build 74 `beta`/`mcp` blocks.
- `nav.js`: page titles, descriptions, header nav and footer. After editing it run `node tools/shell.mjs` to rewrite the shared header/footer in every page.
- `render.js`: pure HTML renderers (unit tested); `site.js`: shared behaviour (icons, theme toggle, mobile menu, mounting); `app.js`: legacy interactive blocks (tutorial, export example, Build 74 install theater, evidence queue).
- `site.css`: Twilight shell, tokens, dark mode. `styles.css`: legacy tutorial/install/queue components, loaded only on index, download and roadmap.
- `assets/twilight-share.png`: 1200x630 social card rendered from the real editor screenshot.
- `demo-state.js` derives the deterministic 15-second public storyboard. `app.js` renders both timeline and interactive scenarios.
- `assets/cts-subtitle-editor.jpg` is an existing real CTS test-fixture screenshot, reviewed for private content. It is not a general accuracy benchmark.
- `assets/interview-guests.webp` is an original image generated with the built-in imagegen tool. Prompt: four adult East Asian interview guests on four stools, left-to-right teal-clad woman, blue-clad man, rose-clad woman, ochre-clad man with glasses; white background, restrained editorial ink illustration, no text or logos. The illustration is not footage of a real product test.
- `assets/vendor/icons.js` contains only the Lucide icons used by this site, extracted from the installed package. License accompanies the subset.
- Format downloads are expressly labeled illustrative examples, not actual transcription results.

## Release boundary

Build 44 remains historical and is not promoted as a portable download. The 2026-09-19 read-only distribution check returned 12 PASS / 4 FAIL: development bundle identifier, missing embedded Python, missing bundled FFmpeg/ffprobe, external runtime paths. The existing archive is retained unchanged in Git for historical continuity, but excluded from the Pages build through `_config.yml`.

The current internal prerelease is the v0.8.36 Build 74 update. Its published update ZIP is 8,679,580 bytes with SHA-256 `15632430fb740c3fd36d29b5a3e4c317f9fc01c738a26e16e4c84d8ee8c2cf74`. It is an App-only package that requires an existing local runtime from Build 55 or later; quit the old app, replace it in Applications, and preserve Jobs, models, runtime and speaker projects in place. The extracted app is v0.8.36 Build 74 and passes strict code-sign verification. It remains ad-hoc signed and is not Apple-notarized; clean-machine portability and notarization are deliberately deferred. The compatibility boundary remains Apple Silicon and macOS 26.2 or later because the existing MLX runtime's Mach-O minimum OS is 26.2 even though the app plist declares 14.0. Do not describe a scripted demo as live recognition or imply gimbal control.

The website no longer offers the Build 74 MCP pack (2026-12-26): it honoured proxy settings and redirects on its way to the local API, and is not updated; Twilight carries its own connector. Build 74 published `cts-local-mcp-v0.8.36-build74.zip`, 9,367 bytes with SHA-256 `0f7aed2a4f6c9b9d21e402b20893ca485bdcc48800ef3b6312b12e07dc5d6642`. The stdio adapter is verified against the installed App with a real M4A journey: MCP create -> poll -> TXT/SRT export -> App restart -> same-job persistence read-back. It only connects to loopback, reads the local 0600 API token, accepts absolute media paths from the Desktop/Downloads/Documents/Movies/Music allowlist, and does not accept URLs or bypass dual-model review.

## Deployment

Existing repository: `yinstagram/cantonese-transcript-studio-beta`, branch `main`, Pages root `/`. Validate exact content before push and compare the deployed files and browser behavior afterwards. Private QA files remain in ignored `.qa/` and are never published.
