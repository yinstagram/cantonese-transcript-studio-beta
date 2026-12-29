// One text authority for the website, storyboard and interactive demonstration.
// PLACEHOLDER marks a value the release coordinator must fill before setting
// `release.ready` to true. Tests refuse a ready release that still has one.
export const PLACEHOLDER = '待填（release coordinator）';

export const links = {
  repo: 'https://github.com/yinstagram/cantonese-transcript-studio-beta',
  issues: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/issues',
  newIssue: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/issues/new',
  releases: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases',
  site: 'https://yinstagram.github.io/cantonese-transcript-studio-beta/',
  appleOpenAnyway: 'https://support.apple.com/zh-hk/102445'
};

export const content = {
  brand: 'Twilight',
  formerName: 'Cantonese Transcript Studio',
  subtitle: '由廣東話，去到你嘅下一個作品。',
  intro: '整理錄音、編輯字幕，拍攝時知道邊個接住講。為 Mac 上嘅廣東話製作流程而設。',
  speakers: [
    { name: '講者 1', short: '01', color: '#147c64', position: '14%' },
    { name: '講者 2', short: '02', color: '#3166c5', position: '38%' },
    { name: '講者 3', short: '03', color: '#ac4d73', position: '61%' },
    { name: '講者 4', short: '04', color: '#927117', position: '85%' }
  ],
  ui: {
    app: 'Lazy Camman', setup: '設定今次拍攝', enroll: '講者聲音註冊',
    record: '請同一個講者對住麥克風自然講約 10 秒，唔好中途換人。',
    next: '註冊下一位講者', allEnrolled: '所有講者已完成註冊',
    start: '開始 Lazy Camman', enrolled: '已註冊', notEnrolled: '未註冊',
    listening: '正在聆聽', review: '核對中', reviewDetail: '偵測到另一把聲，核對中…',
    confirmed: '講者已轉換', uncertain: '未確定講者', now: '而家',
    simulated: '互動示範，非即時辨認', compressed: '短片已加快；實際每人約 10 秒',
    same: '同一位講者繼續講，唔會重複提示。',
    unknownDetail: '呢個示範顯示辨認未有把握時嘅狀態。實際效果會受收音環境影響。',
    ready: '四位講者已就緒', liveDetail: '畫面顯示已登錄講者嘅名稱、顏色同轉人提示。',
    play: '播放教學', pause: '暫停', replay: '重播', previous: '上一幕', nextScene: '下一幕'
  },
  scenes: [
    { start: 0, end: 2, title: '四個人，一場訪問。', detail: '拍攝時，你想知道邊位接住講。', label: '訪問現場' },
    { start: 2, end: 4, title: '先記低每一把聲。', detail: '建立 project，設定講者名稱同顏色。', label: '設定拍攝' },
    { start: 4, end: 10.4, title: '逐位講，逐位記。', detail: '完成一位，再開始下一位。', label: '逐位註冊' },
    { start: 10.4, end: 12.4, title: '人齊，就可以開始。', detail: '全部講者完成註冊，先可以開始辨認。', label: '開始拍攝' },
    { start: 12.4, end: 15, title: '邊個接住講，一眼睇到。', detail: '由核對到確認，留意名稱同顏色。', label: '講者提示' }
  ],
  examples: {
    label: '格式示例 · 非實測轉錄結果',
    lines: ['今次我哋想講吓，點樣準備一場訪問。', '先整理問題，再逐位確認收音。'],
    times: [['00:00:01,000', '00:00:04,000'], ['00:00:04,500', '00:00:07,000']]
  },
  beta: {
    title: '內部測試更新。', status: 'v0.8.36 Build 74 內部更新可下載',
    body: 'Build 74 加入 MCP v1，並已用真實 M4A 驗證 create → poll → export → 重啟讀回。呢個係內部升級包，假設你已經裝過 Build 55 或之後嘅 beta runtime；唔係 clean-Mac portable installer。',
    updates: [
      'MCP v1 上線：agent 可以直接 create job、查狀態、cancel 同讀 export。',
      '新增 /v1/capabilities，明確列出可用 workflow、模型狀態同 security boundary。',
      'Build 74 已用真實 M4A 完成轉錄、TXT/SRT export 同重啟 persistence read-back。',
      'MCP v1 保留雙模型覆核；fast/balanced/high accuracy 只係 workflow preset。',
      '公開 URL 匯入維持 best-effort 標示；Telegram 有獨立輸入欄。'
    ],
    download: {
      ready: true,
      url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.8.36-build74-internal-beta/CantoneseTranscriptStudio-v0.8.36-build74-internal-update-arm64.zip',
      preparingLabel: '下載準備中',
      readyLabel: '下載 Build 74 內部更新 ZIP',
      note: 'v0.8.36 · Build 74 · 更新 ZIP 約 8.3MB · 需要已有 beta runtime',
      requirementsQuick: ['已裝 Build 55+ runtime', 'Apple Silicon Mac', 'macOS 26.2 或以上', '建議 16GB RAM'],
      requirementsDetail: '呢個係 App-only 更新包，唔包含 local runtime 同模型。更新前退出 App；舊 Jobs、models、runtime 同 speaker project 保留原位。證書稍後處理，目前維持 ad-hoc 簽署。',
      steps: [
        {
          title: '下載 ZIP',
          action: '下載內部更新 ZIP',
          target: 'Downloads',
          result: '原始 ZIP 已保留喺 Downloads'
        },
        {
          title: '刪舊版並放入 Applications',
          action: '先將舊 CTS Beta 拖去 Trash；再解壓新版，拖入 Applications',
          target: 'Applications 舊版 → Trash；Downloads 新版 → Applications',
          targetFrom: 'Downloads',
          targetTo: 'Applications',
          result: 'Applications 只保留一個新 CTS Beta'
        },
        {
          title: '雙擊開一次',
          action: '雙擊 CTS Beta',
          target: 'CTS Beta',
          result: 'macOS 顯示被封鎖提示'
        },
        {
          title: '允許開啟',
          action: '系統設定 → 私隱與保安 → Open Anyway',
          target: 'Privacy & Security',
          result: '返回 CTS Beta 再開一次'
        }
      ],
      warning: '內部更新包，未經 Apple 公證；需要已有 beta runtime。',
      damagedWarning: '如果系統確認 App 已損壞或已偵測到惡意軟件，唔好繼續開啟，喺 GitHub Issues 報告。',
      supportUrl: 'https://support.apple.com/zh-hk/102445'
    },
    details: [
      ['測試狀態', '朋友 Beta 供安裝同基本使用測試；唔代表所有功能已完成測試。'],
      ['MCP v1', 'Build 74 已通過真實 M4A create/poll/export/restart read-back；只允許本機 allowlist 內嘅 absolute media path。'],
      ['Lazy Camman', '實驗功能，講者提示未做準確度認證；未提供相機、gimbal 自動追蹤或手機背景控制。'],
      ['AI 即時提示', '實驗功能，需要另行設定本機 runtime；唔保證延遲或答案準確度。']
    ]
  }
};

// 0.9.0 (Build 75): the CURRENT live download. Its fields are final; do not
// edit them when 0.9.1 ships. `release` (below) picks this object until
// release091.ready is flipped.
// Everything release-dependent on the site (download panel, changelog entry,
// "fresh Mac" advice, MCP guide notes) is derived from the selected release.
export const release090 = {
  ready: true,
  since091: false,
  version: '0.9.0',
  build: 75,
  channel: 'Beta',
  date: '2026-12-07',
  url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.0-build75-beta/Twilight-0.9.0-build75-arm64.zip',
  fileName: 'Twilight-0.9.0-build75-arm64.zip',
  sizeLabel: '約 172MB（180,322,656 bytes，解壓後約 488MB）',
  sha256: 'e960fa749a196e55ca34096e5c05eb9483c0425961d79126f068bbc848c4ba4d',
  shaUrl: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.0-build75-beta/Twilight-0.9.0-build75-arm64.zip.sha256',
  // Changelog bullets for what Build 75 really ships (at least 2, plain facts).
  // Written from the 2026-12-07 lane reports and review verdicts. Every status
  // word here must match features.js; if a lane changes before release, edit
  // both. Nothing here may claim field validation that did not happen.
  notes: [
    'App 改名做 Twilight。可攜式版本：內置 Python 同工具，唔使 Homebrew、唔使 Terminal，需要 macOS 15.5 或以上嘅 Apple Silicon Mac（實驗性：未喺第二部乾淨 Mac 驗證）。',
    '一鍵連接 AI Agent（實驗性）：設定入面撳一下，自動備份你嘅 agent 設定，再加入 Twilight（用 App 內置 Python）；Claude Desktop 另有 .mcpb 擴充。搬咗 App 要再連接一次。',
    'AI 粗剪（實驗性）：揀目標長度，按意思揀內容，砌成一條可以再改嘅粗剪。可以「按主題重排」或者「保留原順序」，有必留／排除同鎖定，加新素材唔會冚走你改過嘅嘢。匯出 FCP7 XML、OTIO 同 SRT。冇本機模型就用離線評分；匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 開過。',
    'Timeline Sync 多機同步（實驗性）：用聲波對齊多部機同外錄，最多 64 個來源，修正長錄音嘅時鐘漂移。對唔到嘅來源標「待處理」，可以逐個排除、手動打位置或者用候選值，匯出 FCP7 XML 同 OTIO。合成測試過，真實素材只對到一部份，未用真實多機拍攝驗收，未喺 Resolve 開過。',
    'LazyCamman 加入 OBS 自動轉鏡頭（實驗性）：穩定模式（最短鏡頭、連續確認、防止來回跳、手動鎖定），未確定講者就切去全景，一定有浮動停止掣同 ⌃⌥⌘Esc 快捷鍵；按鍵精靈模式可以另設全景快捷鍵。只用模擬 OBS 同錄音重播測過，未連過真正嘅 OBS。多人同時講暫時偵測唔到。',
    '調色（實驗性）：Sony S-Log3、Canon Log 2／3、Nikon N-Log、Panasonic V-Log 一鍵轉 Rec.709，加白平衡、曝光、對比，亦可以將 LUT 註解加入 FCP7 XML。未用真實相機素材試過。',
    '第一次啟動按記憶體預設模型（實驗性）：16GB 或以下預設較細嘅 0.6B 轉錄模型；即時字幕用嘅 Whisper 模型要自己剔先下載。',
    '錯誤提示更清楚：搵唔到源檔、源檔改過、記憶體唔夠，都會講明點做。記憶體保護擋咗之後撳重試，會用你設定入面揀嘅模型；記憶體太少嘅 Mac 會喺開工時拒絕 1.7B 模型。',
    '字幕編輯器將 .mts、.m2ts、.mxf、.3gp、.mpg 當影片處理，WMA 音訊用抽出嘅音軌播放。只用單元測試驗證，MXF 同 WMA 未喺 App 入面開過。',
    '自然斷句：LM Studio 載入唔到嗰陣，會試其他已經開住嘅本機伺服器（Ollama、llama-server）；仍然要你自己先開模型伺服器。',
    '已知：舊開發版建立嘅加密 LazyCamman 講者 project，Twilight 讀唔到。',
    '實驗性功能只喺開發機用合成素材或有限嘅真實素材測過；每項限制見功能頁。'
  ],
  minMacOS: '15.5',
  arch: 'Apple Silicon（M1 或之後）',
  memory: '16GB 統一記憶體或以上（建議）',
  disk: '模型唔包喺 ZIP 入面，首次下載另需約 4 至 22GB 空間，視乎你揀嘅模型',
  signing: 'ad-hoc 簽署，未經 Apple 公證；第一次開要用「仍要打開（Open Anyway）」。',
  // Claude Desktop extension built by scripts/package_portable.sh. Set to null
  // (not PLACEHOLDER) only if no separate .mcpb is published.
  mcp: {
    url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.0-build75-beta/Twilight-0.9.0.mcpb',
    sha256: '164e31e1ad6229cbf60b5369920d968beb97ec4e59c0cf994245e782c5ebfca1',
    note: 'Claude Desktop 可以直接裝呢個擴充；其他 agent 用 App 入面「一鍵連接 AI Agent」。'
  }
};

// ---------------------------------------------------------------------------
// 0.9.1 (Build 76): PREPARED, NOT LIVE. Nothing below is shown to visitors
// while release091.ready is false: the site keeps offering 0.9.0.
//
// Release coordinator, "fields" step (the only edits needed):
//  1. Pick the First Cut variant: set release091.firstCutVariant to
//     'not-bundled' or 'bundled'. 'bundled' is allowed ONLY if the 0.9.1 ZIP
//     really contains Tools/llama-server and `audit_distribution.sh` passed.
//     When unsure, keep 'not-bundled'.
//  2. Fill every PLACEHOLDER in release091 (date, url, fileName, sizeLabel,
//     sha256, shaUrl, mcp.url, mcp.sha256) and set ready: true.
//  3. `node tools/shell.mjs`, then `npm test`. Flipping ready makes release091
//     the current release everywhere (download panel, changelog, "fresh Mac"
//     text, SHA command, MCP guide, features.js 0.9.1 wording, known issues,
//     roadmap). Tests run the whole suite against a synthetic live 0.9.1.
// ---------------------------------------------------------------------------

// The only text that depends on whether llama.cpp's llama-server is inside the
// 0.9.1 ZIP (the packager lane may or may not bundle it). Both variants are
// claim-checked by tests even though only one is ever shown.
export const firstCutVariants = {
  // DEFAULT. True when the ZIP has no Tools/llama-server (as of the round-2
  // lane reports: llama-server is not bundled).
  'not-bundled': {
    note: 'AI 粗剪模型評分（實驗性）：喺開發 Mac 用 llama.cpp（llama-server）跑過一段真實訪談，Gemma 4 E2B 同 Gemma 3 4B 都評完分，效果同離線評分相若，未證明更好。呢個 ZIP 未內置 llama-server：要用模型評分，要自己先裝好 LM Studio、Ollama 或者 llama.cpp 並開咗模型；冇就用離線評分。',
    feature: '本機模型評分：喺開發 Mac 用 llama.cpp（llama-server）喺一段真實訪談跑過（Gemma 4 E2B 同 Gemma 3 4B），效果同離線評分相若，未證明更好，亦只喺呢一段訪談調校過。呢個 ZIP 未內置 llama-server：要用模型評分，先自己裝好並開咗 LM Studio、Ollama 或者 llama.cpp；冇就用離線評分。',
    guide: '要用模型評分，要先喺你部 Mac 裝好並開咗 LM Studio、Ollama 或者 llama.cpp（llama-server）；呢個 ZIP 未內置 llama-server。冇嘅話用離線評分（睇字句同講者分佈，唔係按意思理解）。模型評分只喺一段真實訪談試過，效果同離線評分相若，未證明更好。',
    issue: { title: 'AI 粗剪要自己裝本機模型伺服器先會用模型評分', body: '呢個 ZIP 未內置 llama-server。要用模型評分，要自己先開好 LM Studio、Ollama 或者 llama.cpp；冇就用離線評分（只睇字句同講者分佈，唔係按意思理解）。模型評分喺一段真實訪談試過，效果同離線評分相若，未證明更好。匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 開過。' }
  },
  // ONLY if the packager put a pinned llama-server in Tools/ and the audit passed.
  'bundled': {
    note: 'AI 粗剪模型評分（實驗性）：呢個 ZIP 內置 llama-server（llama.cpp）。粗剪面板剔「需要時載入 Gemma 4 E2B」，就會用 App 自己嘅 llama-server 同已下載嘅 Gemma 模型評分，用完會關。喺開發 Mac 用一段真實訪談跑過，效果同離線評分相若，未證明更好；內置版本未喺第二部 Mac 驗證。記憶體唔夠就轉用細啲嘅模型或者離線評分。',
    feature: '本機模型評分：用一段真實訪談喺開發 Mac 跑過（Gemma 4 E2B 同 Gemma 3 4B），效果同離線評分相若，未證明更好，亦只喺呢一段訪談調校過。呢個 ZIP 內置 llama-server：剔「需要時載入 Gemma 4 E2B」同已經下載 Gemma 模型，就會用 App 自己嘅 llama-server 評分，用完會關；內置版本未喺第二部 Mac 驗證。記憶體唔夠就轉用細啲嘅模型或者離線評分。',
    guide: '要用模型評分，喺粗剪面板剔「需要時載入 Gemma 4 E2B」，並要已經下載 Gemma 模型；呢個 ZIP 內置 llama-server，用完會關。內置版本未喺第二部 Mac 驗證；記憶體唔夠就轉用細啲嘅模型或者離線評分。模型評分只喺一段真實訪談試過，效果同離線評分相若，未證明更好。',
    issue: { title: 'AI 粗剪模型評分要剔選項同要已下載 Gemma 模型', body: '要用模型評分，粗剪面板要剔「需要時載入 Gemma 4 E2B」，並要已經下載 Gemma 模型；唔剔就用離線評分（只睇字句同講者分佈，唔係按意思理解）。內置 llama-server 未喺第二部 Mac 驗證，模型評分只喺一段真實訪談試過。匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 開過。' }
  }
};
export function firstCutText(part, r = release091) {
  const variant = firstCutVariants[r.firstCutVariant];
  if (!variant) throw new Error(`unknown firstCutVariant: ${r.firstCutVariant}`);
  if (!(part in variant)) throw new Error(`unknown first cut text: ${part}`);
  return variant[part];
}

// 0.9.1 changelog bullets. Statuses match features.js 0.9.1 wording.
export function release091Notes(variant = release091.firstCutVariant) {
  return [
    '0.9.1 係 0.9.0 嘅更新版。下面係今次改咗嘅嘢；其餘功能同限制同 0.9.0 一樣，見功能頁。實驗性功能只喺開發機用合成素材或有限嘅真實素材測過。',
    'AI 粗剪（實驗性）：嚴格長度而家控制喺目標 ±1 秒內（之前 ±2 秒），句子仍然唔會切開，做唔到會顯示警告。用合成素材同 4 份分段正常嘅真實訪談試過；分段太粗嘅真實素材未重測。',
    firstCutVariants[variant].note,
    'AI 粗剪嘅逐字稿切句（實驗性）：分段太粗（每段約 20 秒或以上）嘅逐字稿，會按標點同對齊時間切開，同埋修補切喺詞中間嘅字幕邊界（例如「唔單｜止」）。喺真實訪談試過，切喺詞中間嘅位由 6 個減到 2 個，未去到零。',
    'Timeline Sync 音頻處理（實驗性）：匯出嘅對白按每支咪（多聲道錄音機每個聲道都計）揀最清楚收音，加音量平衡（最多加 6 dB，唔會再推到 +12 dB）同輕度降噪，處理過嘅對白另存做 WAV，原始檔唔改；每支咪嘅獨立音軌靜音保留，可以逐段改揀邊支咪同開關降噪。合成素材同一個真實活動（6 個來源）試過，被揀收音之間嘅響度差由約 18 LU 減到約 9 LU。未有人聽過成品，未喺 Resolve 開過。',
    'LazyCamman 兩人同時講偵測（實驗性）：預設關閉，想用要喺設定自己打開，並下載 PyAnnote 分段模型（約 7 MB）。偵測到就當未確定，切去全景。準確度有限：兩個合成混音測試入面單獨偵測到 3／12 同 4／8 個重疊片段，開咗之後誤切全景會增加。從未喺真正嘅 OBS 或現場試過。',
    '一鍵連接 AI Agent（實驗性）：撳掣會同時開啟 Local API，唔使再去設定手動開、重開 App；agent 見到 Local API 未開，會收到廣東話步驟。未喺運行中嘅 App 撳過個掣。',
    'SRT／VTT 匯出：1 至 2 個字、慢到唔合理嘅碎片字幕會合併，太短嘅字幕向後加長到最少約 0.5 秒。用一段真實 16 分鐘訪談重播，碎片字幕由 39 條減到 9 條；JSON、CSV、時間碼 TXT 同編輯器唔變，所以 SRT 同 JSON 嘅字幕邊界可能唔同。',
    '細項：調色靜止畫面出錯會講明原因（例如影片讀唔到、時間超出片長）；字幕時間碼對齊嘅一個邊緣情況唔會再當機，極端情況會用清楚原因停低；agent 睇到嘅 MCP 伺服器名稱係 twilight（未喺打包後嘅 App 驗證）。'
  ];
}

export const release091 = {
  ready: true,
  since091: true,
  version: '0.9.1',
  build: 76,
  channel: 'Beta',
  firstCutVariant: 'bundled',
  date: '2026-12-07',
  url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.1-build76-beta/Twilight-0.9.1-build76-arm64.zip',
  fileName: 'Twilight-0.9.1-build76-arm64.zip',
  sizeLabel: '約 176MB（184,989,086 bytes，解壓後約 503MB）',
  sha256: '2fd1ab3bcb5a62a85cc61d17f5eee90e88ebb6e707e8e5f1a5d291a1be43abe8',
  shaUrl: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.1-build76-beta/Twilight-0.9.1-build76-arm64.zip.sha256',
  entryTitle: 'Twilight 0.9.1：多機音頻處理同 AI 粗剪改良',
  entrySummary: '0.9.0 嘅更新版：Timeline Sync 音頻處理、AI 粗剪精度同模型評分、LazyCamman 選用嘅兩人同時講偵測。每項功能嘅狀態以功能頁為準。',
  get notes() { return release091Notes(this.firstCutVariant); },
  minMacOS: '15.5',
  arch: 'Apple Silicon（M1 或之後）',
  memory: '16GB 統一記憶體或以上（建議）',
  disk: '模型唔包喺 ZIP 入面，首次下載另需約 4 至 22GB 空間，視乎你揀嘅模型',
  signing: 'ad-hoc 簽署，未經 Apple 公證；第一次開要用「仍要打開（Open Anyway）」。',
  mcp: {
    url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.1-build76-beta/Twilight-0.9.1.mcpb',
    sha256: 'f5c8f036d9fa5210d2339cc161f9cd9be7afaf488fd80a440017378150c94cb5',
    note: 'Claude Desktop 可以直接裝呢個擴充；其他 agent 用 App 入面「一鍵連接 AI Agent」。'
  }
};

// ---------------------------------------------------------------------------
// 0.9.2 (Build 77): released 2026-12-07, the download before 0.10.0. 0.9.1 (Build 76) is the one before it.
//
// Release coordinator, "fields" step (the only edits needed):
//  1. Set release092.build (integer) to the real Build number of the 0.9.2 ZIP.
//  2. Pick release092.firstCutVariant. It is 'not-bundled' on purpose: nobody
//     has checked the 0.9.2 ZIP yet. Use 'bundled' ONLY if the 0.9.2 ZIP
//     really contains Tools/llama-server (unzip -l) and audit_distribution.sh
//     passed.
//  3. Fill every PLACEHOLDER in release092 (date, url, fileName, sizeLabel,
//     sha256, shaUrl, mcp.url, mcp.sha256) and set ready: true.
//  4. `node tools/shell.mjs`, then `npm test`. Flipping ready makes release092
//     the current release everywhere (download panel, changelog, "fresh Mac"
//     text, SHA command, MCP guide, features.js 0.9.2 wording, known issues).
//     0.9.1 then stays below it as released history.
// The notes below come from the round-3 lane reports (live-rec, sync-tracks,
// firstcut-ui, hints incl. their review fixes). Every status word must match
// features.js; nothing here may claim a field test that did not happen.
// ---------------------------------------------------------------------------
export function release092Notes() {
  return [
    '0.9.2 係 0.9.1 嘅更新版。下面係今次改咗嘅嘢；其餘功能同限制同 0.9.1 一樣，見功能頁。實驗性功能只喺開發機用合成素材或有限嘅真實素材測過；今次嘅改動未喺打包後嘅 App、真實麥克風或真實機位檔案上試過。',
    '即時字幕保存錄音（實驗性）：普通即時字幕預設會將原始錄音（16 kHz 單聲道 WAV，約 115MB 一粒鐘）、字幕同問答一齊存喺本機。想淨係存文字，開始畫面剔「只存文字（唔存錄音）」；開始之前會寫明會儲存啲乜。撳取消會連錄音一齊刪走；場次出錯就保留錄音，並顯示錄音位置。LazyCamman 嘅即時模式唔會錄音。用合成聲音同模擬引擎測過，未用真實麥克風、真實 Whisper 模型或打包後嘅 App 試過。錄音冇自動清理，刪走歷史紀錄亦唔會刪錄音檔。',
    'Timeline Sync 機位分組（實驗性）：預設仍然以資料夾做一組。檔案有機身序號嘅話，同一部機分散喺幾個資料夾，會合埋做一組；一個資料夾入面有兩種機（例如 Sony 同 DJI），會按機種拆開。經 Local API 或 MCP 可以自己指定每個來源嘅組名，介面暫時未有呢個設定。匯出報告同待處理清單會寫明點分組。只用合成素材同模擬嘅 ffprobe 資料測過，未用真實 Sony、Canon、Panasonic、DJI、GoPro、Zoom、Tascam 檔案試過；冇序號又冇指定組名嘅同款機，唔會合併。',
    'AI 粗剪「打開舊粗剪」（實驗性）：粗剪頁可以列出之前存低嘅粗剪，撳「打開」就讀返已存結果（唔使重新計算），目標長度、模式、次序、節奏、必留、排除同講者畫面設定都照舊填返，之後「用目前設定重新生成」唔會用預設值蓋走。先睇大綱嗰個模式修好咗：確認大綱之後再改保留或者鎖定，唔會再彈返去大綱，要返大綱要自己撳「返回大綱」。只用合成資料測過狀態轉換，未喺螢幕上試過；大綱確認只記喺記憶體，重開 App 要再確認一次。',
    '提示字眼改啱（細項）：錯誤提示同 MCP 提示改成指向真正有嘅掣同位置，例如「再試一次」（之前寫「重試」同「繼續」）、「設定」→「管理模型」同「設定」→「Local API／Apple Shortcuts」；「一鍵連接 AI Agent」嘅掣名同提示一致。只係查過原始碼，未喺 App 入面逐個睇，可能仲有漏網嘅提示。'
  ];
}

export const release092 = {
  ready: true,
  since091: true,
  since092: true,
  version: '0.9.2',
  build: 77,
  channel: 'Beta',
  // 'bundled': unzip -l shows Tools/llama-server in the 0.9.2 ZIP, audit_distribution passed, load smoke ok.
  firstCutVariant: 'bundled',
  date: '2026-12-07',
  url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.2-build77-beta/Twilight-0.9.2-build77-arm64.zip',
  fileName: 'Twilight-0.9.2-build77-arm64.zip',
  sizeLabel: '約 176MB（185,040,783 bytes，解壓後約 503MB）',
  sha256: '7e5cc391167e73f0a4275c6ecf8ecca29e0ea6b3b21590eacce9d5a712f91354',
  shaUrl: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.2-build77-beta/Twilight-0.9.2-build77-arm64.zip.sha256',
  entryTitle: 'Twilight 0.9.2：即時字幕保存錄音、機位分組同舊粗剪',
  entrySummary: '0.9.1 嘅更新版：即時字幕預設保存原始錄音、Timeline Sync 機位分組、AI 粗剪打開舊粗剪，同提示字眼修正。每項功能嘅狀態以功能頁為準。',
  get notes() { return release092Notes(); },
  minMacOS: '15.5',
  arch: 'Apple Silicon（M1 或之後）',
  memory: '16GB 統一記憶體或以上（建議）',
  disk: '模型唔包喺 ZIP 入面，首次下載另需約 4 至 22GB 空間，視乎你揀嘅模型',
  signing: 'ad-hoc 簽署，未經 Apple 公證；第一次開要用「仍要打開（Open Anyway）」。',
  mcp: {
    url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.2-build77-beta/Twilight-0.9.2.mcpb',
    sha256: 'e73e9cac0397531e8a951f164c22c62aaede012df30b6b28d94c1c84d1abc225',
    note: 'Claude Desktop 可以直接裝呢個擴充；其他 agent 用 App 入面「一鍵連接 AI Agent」。'
  }
};

// ---------------------------------------------------------------------------
// 0.10.0 (Build 104): LIVE, the current download. 0.9.2 (Build 77) is the
// previous one; it stays on GitHub Releases, and download.html says how to go
// back to it.
//
// To take 0.10.0 off the site: `git revert` the commit that put it here. The
// static pages name the screens of 0.10.0 too, so switching `ready` alone would
// leave them behind. The 0.9.2 release itself is untouched.
//
// What was tried, and what was not, comes from the release checks of 2026-12-29
// and the test reports before them. Nothing here may claim more than that.
// ---------------------------------------------------------------------------
export function release0100Notes() {
  return [
    '0.10.0 係 0.9.2 之後嘅大更新，介面換新，有幾樣嘢改咗名：「AI 粗剪」而家叫「剪短」，「Timeline Sync」叫「多機同步」，「LazyCamman」叫「自動轉 Cam」，「一鍵連接 AI Agent」叫「一撳接駁 AI 助手」。今次嘅新功能只喺一部開發 Mac 用自製片、測試錄音同有限嘅真實錄音試過，未做現場驗收。',
    '新首頁：轉文字、貼連結下載、一鍵剪片、直播四格，拖檔案落去就開始。搵唔到功能，撳畫面頂嘅「點用？」打字搵。',
    '轉文字：記憶體大過 16GB 嘅 Mac，第一次會建議下載香港粵語模型（連即時字幕用嘅模型約 9.8GB）；16GB 或以下建議較細嗰套（約 4GB）。聽得唔清嘅字會標黃，等你自己睇。',
    '有歌詞或者稿就唔使聽寫（實驗性）：撳「我有歌詞／稿」貼原文，逐句對返把聲再出字幕。音樂大聲或者唱得快嘅位，時間會唔準，要自己核對。',
    '一鍵剪片（實驗性）：拖入每部機嘅片同錄音，揀「轉 Cam」就邊個講嘢影邊個。每一刀都可以改，仲可以變 9:16 直片、追蹤人臉、減環境聲同上字幕。',
    '多機同步（實驗性）：冇聲或者對唔到聲嘅片，會跟機身時間碼放位，標黃「請核對」或者標紅「只係大概位置」；錄音停咗可以撳「搵建議位置」，你確認咗先會入時間線。XML 同 OTIO 用自製片喺 DaVinci Resolve 21 開到，25、29.97 同 23.976 格時間線都冇片離線。Premiere 同 Final Cut 未試；真機拍嘅冇聲片未試。',
    '修正：多機同步匯出嗰條自動揀咪嘅聲軌，喺一部機停低嗰一秒，同埋最尾唔夠一秒嗰截會冇聲（0.9.2 一樣有），而家補返。',
    '修正：轉 Cam 同「搵精華」啱啱開始或者做完嗰刻，有時會誤報停咗，而家唔會。',
    '剪短（實驗性）：可以逐句剔走唔要嘅對白，出一個新版本，舊版本留返。節奏可以揀「照我剪法」，跟你之前剪好嗰啲時間線，句頭句尾留返差唔多嘅位。',
    '搵精華（實驗性）：整理總結、決定、跟進事項同 YouTube 章節；剔幾段可以「剪埋一齊」做一條片。要另外下載 AI 模型，按記憶體約 2.7GB、5.7GB 或者 16.6GB。',
    '轉格式同「我嘅寫法」（實驗性）：字幕、文字稿同劇本可以變做 Word、PDF、TXT、SRT 或者 Excel 表；加幾份舊稿，匯出嘅字就跟你平時嘅寫法，原話照留。',
    'WhatsApp 語音（實驗性）：喺「設定」嘅「進階」揀個資料夾，之後放語音檔入去就自動轉文字；每次開 App 要再揀一次。唔會讀你嘅 WhatsApp 對話。',
    '即時字幕（實驗性）：App 中途閂咗，重開會攞返段錄音轉文字；刪走一次記錄，錄音會一齊搬去垃圾桶。「訪問教練」會提你邊條問題未答。未喺現場用真咪高峰驗收。',
    '一撳接駁 AI 助手（實驗性）：AI 助手淨係讀到佢自己叫 Twilight 轉嘅字，同你剔咗俾佢讀嘅稿。由 0.9.2 帶過嚟嘅舊稿，要逐份剔先讀到。',
    '由 0.9.2 更新：第一次開，資料夾會由「Cantonese Transcript Studio」自動改名做「Twilight」，舊稿、模型同設定照用。之後想退返 0.9.2，要用更新之前抄低嘅資料夾，所以更新前請先抄一份，做法喺下載頁。App 唔會自己更新，要自己落新版。'
  ];
}

export const release0100 = {
  ready: true,
  since091: true,
  since092: true,
  since0100: true,
  version: '0.10.0',
  build: 104,
  channel: 'Beta',
  // 'bundled': Tools/llama-server is in the ZIP, audit_distribution passed, and it answered from inside the app.
  firstCutVariant: 'bundled',
  date: '2026-12-29',
  url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.10.0-build104-beta/Twilight-0.10.0-build104-arm64.zip',
  fileName: 'Twilight-0.10.0-build104-arm64.zip',
  sizeLabel: '約 180MB（188,726,425 bytes，解壓後約 523MB）',
  sha256: '703dcf8ade46cd3ae5fcb3d9046f47effe105ab09367657732be8cad0126c3f1',
  shaUrl: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.10.0-build104-beta/Twilight-0.10.0-build104-arm64.zip.sha256',
  entryTitle: 'Twilight 0.10.0：介面換新，多咗一鍵剪片',
  entrySummary: '0.9.2 之後嘅大更新：新首頁、一鍵剪片、冇聲片靠時間碼放位、搵精華、轉格式同香港粵語模型。每項功能試過啲乜、未試啲乜，以功能頁同已知問題為準。',
  get notes() { return release0100Notes(); },
  minMacOS: '15.5',
  arch: 'Apple Silicon（M1 或之後）',
  memory: '建議 16GB 統一記憶體或以上（未喺 16GB Mac 試過）',
  disk: '模型唔包喺 ZIP 入面：第一次轉文字另需約 4GB（16GB 記憶體或以下）至 10GB；「搵精華」等 AI 功能要再加約 3 至 17GB',
  signing: 'ad-hoc 簽署，未經 Apple 公證；第一次開要用「仍要打開（Open Anyway）」。',
  mcp: {
    url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.10.0-build104-beta/Twilight-0.10.0.mcpb',
    sha256: '55658c5d32ddccc5a9ce1dcaf1f5afd725188988a938ead1e2cdea8eecc0c6ec',
    note: 'Claude Desktop 可以裝呢個擴充（未用真正嘅 Claude Desktop 由頭試過）；其他 AI 助手用 App 入面「一撳接駁 AI 助手」。'
  }
};

const releaseAssetBase = `${links.releases}/download/`;
const hex64 = /^[0-9a-f]{64}$/;
const filled = value => typeof value === 'string' && value.trim().length > 0 && !value.includes(PLACEHOLDER);

// Every field the public page would show must be real, from this repo's own
// GitHub Releases, and internally consistent.
export function releaseProblems(r = release) {
  const problems = [];
  for (const key of ['date', 'url', 'fileName', 'sizeLabel', 'sha256', 'shaUrl']) if (!filled(r[key])) problems.push(`${key} not filled`);
  if (!Number.isInteger(r.build)) problems.push('build not filled (integer)');
  if (filled(r.date) && !/^20\d\d-\d\d-\d\d$/.test(r.date)) problems.push('date must be YYYY-MM-DD');
  if (filled(r.url) && !r.url.startsWith(releaseAssetBase)) problems.push('url must be a GitHub Releases asset of this repo');
  if (filled(r.url) && filled(r.fileName) && !r.url.endsWith(`/${r.fileName}`)) problems.push('fileName must match url');
  if (filled(r.sha256) && !hex64.test(r.sha256)) problems.push('sha256 must be 64 lowercase hex');
  if (filled(r.shaUrl) && r.shaUrl !== `${r.url}.sha256`) problems.push('shaUrl must be url + .sha256');
  if (!Array.isArray(r.notes) || r.notes.length < 2 || !r.notes.every(filled)) problems.push('notes need at least 2 real bullets');
  if (r.mcp !== null) {
    const m = r.mcp || {};
    if (!filled(m.url) || !filled(m.sha256)) problems.push('mcp.url / mcp.sha256 not filled (or set mcp: null)');
    else {
      if (!m.url.startsWith(releaseAssetBase) || !m.url.endsWith('.mcpb')) problems.push('mcp.url must be a .mcpb asset of this repo');
      if (!hex64.test(m.sha256)) problems.push('mcp.sha256 must be 64 lowercase hex');
    }
  }
  return problems;
}
export function releaseIsComplete(r = release) {
  return releaseProblems(r).length === 0;
}
// The single switch the whole site keys on.
export function releaseIsLive(r = release) {
  return r.ready === true && releaseIsComplete(r);
}

// The release the whole site keys on: the newest one that is complete and
// ready (0.10.0, else 0.9.2, else 0.9.1, else the live 0.9.0). `isNext` gates
// every 0.9.1-and-later wording, `isNext092` the wording from 0.9.2 on, and
// `isNext0100` the 0.10.0 wording.
export const release = releaseIsLive(release0100) ? release0100 : releaseIsLive(release092) ? release092 : releaseIsLive(release091) ? release091 : release090;
export const isNext = release !== release090;
export const isNext0100 = release === release0100;
export const isNext092 = isNext0100 || release === release092;

// What 0.10.0 says instead: the app's own names for its screens and buttons, and
// what was tried since. Everything not named here reads as it did in 0.9.2.
function texts0100(r) {
  return {
    'mcp-090-note': `${r.version} 可以用 App 入面嘅「一撳接駁 AI 助手」（實驗性：喺假帳戶試過寫入設定，未用真正嘅 Claude、Codex App 由頭接到尾）。`,
    'model-first-run': '第一次放檔案入去，App 會問你「而家下載？」同寫明大細：16GB 記憶體或以下約 4GB，大過 16GB 約 9.8GB。撳「下載」先會開始；下載要網絡，之後轉文字喺本機做。',
    'mcp-step-localapi': '打開 Twilight，去「設定」→「進階」→「接其他 app」。',
    'mcp-trouble': '確認 Twilight 開住。AI 助手話連唔到，就去「設定」→「進階」→「接其他 app」，開啟「容許其他 app 喺呢部 Mac 用 Twilight」，或者撳「一撳接駁 AI 助手」，會自動開。再用 cts_health 測試。搬過 App 位置，就再撳一次「一撳接駁 AI 助手」。',
    'sync-guide-sources': '開「一鍵剪片」，將每部機嘅片同外錄拖入去，最多 64 個來源（例如 5 部 A 機、6 部 B 機、8 支外錄）。拖成個資料夾都得，App 會自己分邊條屬於邊部機；分錯可以自己改。分機用自製嘅拍攝日同模擬機身資料試過，未用齊各款真機檔案試。',
    'sync-guide-export': '匯出 FCP7 XML 同 OTIO。黃色同紅色嘅片喺時間線都有記號。有一條自動揀每段最清楚收音嘅對白軌；想要平衡音量同輕度降噪，可以另外匯出處理好嘅聲音（WAV），原片唔會改。每支咪嘅獨立音軌靜音保留；想自己揀咪，喺 DaVinci 將第一條聲軌靜音，再揀下面嘅原聲，撳 D 開返；用 OTIO 開嘅，嗰條軌本身都係靜音，要撳埋個 M。',
    'sync-guide-note': 'XML 同 OTIO 用自製片喺 DaVinci Resolve 21 試過：25、29.97 同 23.976 格時間線都開到，位置同 App 一樣，冇片離線。Premiere 同 Final Cut 未試。合成測試（19 個來源、±50 ppm 漂移、一小時錄音）嘅頭、中、尾誤差遠細過 1 格；真實多機拍攝未做完整驗收，交片前請逐個機位睇返。處理好嘅聲音未有人由頭到尾聽過，出街前請自己聽一次；一小時以上嘅多機未試。',
    'firstcut-guide-strict': '入目標片長，再揀節奏：自然、緊湊，或者「照我剪法」（俾佢睇幾條你剪好嘅時間線，句頭句尾就留返差唔多嘅位）。預設意思完整優先，句子唔會切開，所以長度會有少少出入。',
    'firstcut-guide-llm': '想 AI 按意思揀，喺「設定」下載 AI 模型，再開「叫 AI 幫手揀」。模型喺本機行，用完會關。冇就用簡單方法（睇字句同講者分佈，唔係按意思理解）。兩樣邊樣剪得好啲，未有證明。',
    'firstcut-guide-reopen': '剪走嘅每一句都可以加返；想刪多幾句，用「文字剪輯」剔走，會出一個新版本，舊版本留返。之前剪過嘅喺「一鍵剪片」頁撳「打開」，會讀返已存結果，唔會重新計算。',
    'camman-guide-overlap': '連咗 OBS，揀每位講者用邊個畫面，再撳「啟動自動轉 Cam」。唔肯定邊個講嘢，就切去全景。「進階」入面有個選用嘅兩人同時講偵測（實驗性），預設關閉，要下載約 7 MB 嘅細工具；準確度有限，開咗會多啲誤切全景，從未喺現場試過。',
    'live-guide-save': '撳「開始收音」就開始。預設連錄音（約 115MB 一粒鐘）、字幕同問答一齊存喺本機；想淨係存文字，開始之前剔「只存文字（唔存錄音）」。之後喺「之前嘅即時字幕」搵返、重播同匯出。刪走一次記錄，字幕、問答同錄音會一齊搬去垃圾桶。App 中途閂咗，重開會攞返段錄音轉文字。',
    'privacy-live-record': '即時字幕：字幕、問答，加上預設保存嘅原始錄音，全部喺本機，唔會上傳。開始之前剔「只存文字（唔存錄音）」就唔存錄音。'
  };
}

// Visitor text that changes when 0.9.0 goes live. tools/shell.mjs bakes these
// into the static pages; site.js re-renders them at runtime.
export function releaseTexts(r = release) {
  const live = releaseIsLive(r);
  const texts = {
    'fresh-mac': live
      ? `全新 Mac 請直接下載 ${r.version} 可攜式版。`
      : `全新 Mac 請等 ${r.version} 可攜式版。`,
    'mcp-090-note': live
      ? `${r.version} 已發佈：用 App 入面嘅一鍵連接就得。`
      : `${r.version} 發佈之後先適用；而家用緊 Build 74 嘅話，睇下面「Build 74 舊版設定」。`,
    'install-file': live ? r.fileName : '等待發佈',
    'install-digest': live ? r.sha256 : '等待發佈',
    'install-spec': `Apple Silicon Mac（M1 或之後） · macOS ${r.minMacOS} 或以上`,
    'install-disk': r.disk,
    'sha-command': `shasum -a 256 ~/Downloads/${live ? r.fileName : '檔案名.zip'}`,
    'model-first-run': live
      ? '第一次用要下載轉錄模型，App 會按你部 Mac 嘅記憶體建議大小（需要網絡，之後轉錄喺本機做）。'
      : '第一次用要先準備好轉錄模型（需要網絡，之後轉錄喺本機做）。',
    'requirements-line': `${live ? r.version : '0.9.0'} 可攜式版：macOS ${live ? r.minMacOS : '15.5'} 或以上。`,
    'mcpb-name': `Twilight-${live ? r.version : '0.9.0'}.mcpb`,
    // MCP guide, step 1. Build 75 needs the Local API switched on by hand; from
    // 0.9.1 the one-click button turns it on.
    'mcp-step-localapi': live && r.since092
      ? '打開 Twilight，去 設定 →「Local API／Apple Shortcuts」區塊。唔使自己先開 Local API：下一步撳掣會自動開，唔使重開 App。'
      : live && r.since091
      ? '打開 Twilight，去 設定 → Local API。唔使自己先開 Local API：下一步撳掣會自動開，唔使重開 App。'
      : 'App → 設定 → Local API 啟用，按提示重開 App。',
    'mcp-trouble': live && r.since092
      ? '確認 Twilight 開住。見到「CTS Local API 未啟用」，就打開 Twilight → 設定 →「Local API／Apple Shortcuts」區塊，開啟「容許本機自動化」，或者撳「一鍵連接 AI Agent」，會自動開。再用 cts_health 測試。搬過 App 位置，就再撳一次「一鍵連接 AI Agent」。'
      : live && r.since091
      ? '確認 Twilight 開住。見到「CTS Local API 未啟用」，就打開 Twilight → 設定 → 本機 API，開啟「容許本機自動化」，或者撳「一鍵連接 AI Agent」，會自動開。再用 cts_health 測試。搬過 App 位置，就再撳一次「一鍵連接 AI Agent」。'
      : '確認 App 開住、Local API 已啟用並重開過 App；再用 cts_health 測試。0.9.0 搬過 App 位置，就再撳一次「一鍵連接 AI Agent」。',
    'sync-guide-export': live && r.since091
      ? '匯出 FCP7 XML（DaVinci Resolve 用）同 OTIO。XML 入面有一條自動揀每段最清楚收音嘅對白軌（多聲道錄音機每個聲道都計）；音量平衡加輕度降噪嘅對白另存做 WAV，放喺 XML 旁邊，原始檔唔改。每支咪嘅獨立音軌靜音保留，匯出後可以逐段改揀邊支咪同開關降噪。'
      : '匯出 FCP7 XML（DaVinci Resolve 用）同 OTIO。XML 入面有一條自動揀每秒最清楚收音嘅對白軌，每支咪嘅獨立音軌靜音保留。',
    'sync-guide-note': live && r.since091
      ? '合成測試（19 個來源、±50 ppm 漂移、一小時錄音）嘅頭、中、尾誤差遠細過 1 格。真實素材試過只對到一部份來源，其餘標「待處理」，冇標準答案核對；真實多機拍攝同 Resolve 匯入都未驗收，所以亦唔當已經做到。音頻處理喺合成素材同一個真實活動（6 個來源）試過：音量平衡令被揀收音之間嘅響度差由約 18 LU 減到約 9 LU，最安靜同最嘈嗰支主咪仍然偏低；未有人聽過成品，自然度未驗證。匯出係同步渲染（約 16 分鐘時間線要 20 秒），一小時以上嘅多機未試。'
      : '合成測試（19 個來源、±50 ppm 漂移、一小時錄音）嘅頭、中、尾誤差遠細過 1 格。真實素材試過只對到一部份來源，其餘標「待處理」，冇標準答案核對；真實多機拍攝同 Resolve 匯入都未驗收，所以亦唔當已經做到。降噪未做，音量平衡喺真實素材試過偏大，未修。',
    'firstcut-guide-strict': live && r.since091
      ? '預設意思完整優先；要嚴格對準長度可以另外開，目標 ±1 秒內，句子唔會切開，做唔到會顯示警告。逐字稿分段太粗嗰陣，會先按標點同對齊時間切開。預設節奏自然，想緊湊啲可以揀緊湊模式。'
      : '預設意思完整優先；要嚴格對準長度可以另外開，但逐字稿分段太粗（每段約 23 秒）嗰陣做唔到 ±2 秒，會顯示警告。預設節奏自然，想緊湊啲可以揀緊湊模式。',
    'camman-guide-overlap': live && r.since091
      ? '按講者切換 OBS 場景；未確定講者嗰陣，切去你指定嘅全景鏡頭。多人同時講：預設靠「未確定」；選用嘅兩人同時講偵測器（實驗性）預設關閉，要喺設定打開並下載 PyAnnote 分段模型（約 7 MB），準確度有限，開咗會多啲誤切全景，從未喺現場試過。'
      : '按講者切換 OBS 場景；未確定講者嗰陣，切去你指定嘅全景鏡頭。多人同時講暫時偵測唔到，除非後端標示為未確定。',
    'firstcut-guide-llm': live && r.since091
      ? firstCutText('guide', r)
      : '冇本機模型已載入嗰陣，用離線評分揀內容（睇字句同講者分佈，唔係按意思理解）。要用模型評分，先開好本機模型，或者剔「需要時載入 Gemma 4 E2B」；載入唔到會自動轉返離線評分。',
    // 0.9.2-only guide wording (live recording, camera grouping, reopen).
    'live-guide-save': live && r.since092
      ? '開始之前，畫面會寫明會儲存啲乜。預設係原始錄音（約 115MB 一粒鐘）、字幕同問答一齊存喺本機；想淨係存文字，剔「只存文字（唔存錄音）」。字幕同 AI 提示嘅文字紀錄可以喺「已保存即時字幕記錄」重開。撳取消會連錄音一齊刪走；場次出錯就保留錄音。錄音冇自動清理，刪走紀錄唔會刪錄音檔；未用真實麥克風同打包後嘅 App 試過。'
      : '開始之後，字幕同 AI 提示嘅文字紀錄會保存喺本機，可以喺「已保存即時字幕記錄」重開。目前版本唔會另外保存原始錄音。',
    'privacy-live-record': live && r.since092
      ? '即時字幕紀錄：字幕同 AI 提示嘅文字，加上預設保存嘅原始錄音（全部喺本機，唔會上傳）；開始畫面剔「只存文字（唔存錄音）」就唔存錄音。'
      : '即時字幕紀錄：字幕同 AI 提示嘅文字。目前版本唔會另外保存原始錄音。',
    'sync-guide-sources': live && r.since092
      ? '喺「多機同步」頁將所有機位同錄音機檔案放入同一個 project，最多 64 個來源（例如 5 部 A 機、6 部 B 機、8 支外錄）。揀一個做參考，佢只係時間線嘅起點。預設以資料夾做一組；檔案有機身序號，同一部機分咗喺幾個資料夾會合埋做一組；一個資料夾有兩種機會按機種拆開。想自己指定組名，要經 Local API 或 MCP，介面暫時未有。分組只用合成素材測過，未用真實機位檔案試過。'
      : '喺「多機同步」頁將所有機位同錄音機檔案放入同一個 project，最多 64 個來源（例如 5 部 A 機、6 部 B 機、8 支外錄）。揀一個做參考，佢只係時間線嘅起點。',
    'firstcut-guide-reopen': live && r.since092
      ? '每段被刪嘅內容都可以還原；每個剪接點都可以改同鎖定。之前存低嘅粗剪，喺粗剪頁撳「打開舊粗剪」揀返，會讀返已存結果同當時嘅設定，唔會重新計算。先睇大綱嗰個模式，確認大綱後再改，唔會彈返去大綱，要返就撳「返回大綱」。呢部分未喺螢幕上試過。'
      : '每段被刪嘅內容都可以還原；每個剪接點都可以改同鎖定。'
  };
  return live && r.since0100 ? { ...texts, ...texts0100(r) } : texts;
}
export function releaseText(key, r = release) {
  const texts = releaseTexts(r);
  if (!(key in texts)) throw new Error(`unknown release text: ${key}`);
  return texts[key];
}

const roadmap0100 = [
  { phase: '真實拍攝驗收', state: 'now', body: '用真實多機拍攝驗收多機同步、轉 Cam 同剪短；用真機拍嘅冇聲片同慢鏡試時間碼放位；將時間線帶入 Premiere 試。' },
  { phase: '安裝', state: 'now', body: '喺第二部乾淨 Mac 由下載做到匯出。Developer ID 同公證未做，稍後處理。' },
  { phase: '現場驗收', state: 'next', body: '用真咪高峰試即時字幕，用真正嘅 OBS 試自動轉 Cam，再決定兩人同時講偵測預設開唔開。' },
  { phase: '公開 Beta', state: 'later', body: '更多廣東話創作者試用；網站只寫已驗證嘅功能。' },
  { phase: 'iPad／iPhone', state: 'later', body: 'V2；先做好 Mac 本機核心。' }
];

// Newest first. The 0.9.0 entry is derived from `release`, so flipping
// release.ready is the only change needed.
export function upcomingEntry(r = release) {
  return releaseIsLive(r)
  ? {
    version: r.version, build: r.build, date: r.date, upcoming: false, title: r.entryTitle || `Twilight ${r.version}：改名同可攜式 Beta`,
    summary: r.entrySummary || '改名 Twilight；免 Homebrew、免 Terminal 嘅可攜式 Beta。每項功能嘅狀態以功能頁為準。',
    items: r.notes, sha256: r.sha256
  }
  : {
    version: r.version, build: r.build, date: r.date, upcoming: true, title: `Twilight ${r.version}（準備中）`,
    summary: '未發佈。以下係 Build 75 候選版預計包含嘅內容，三大核心功能（AI 粗剪、Timeline Sync、LazyCamman 自動轉鏡頭）都係實驗性第一版；實際以發佈時嘅下載頁同功能頁為準。',
    items: r.notes
  };
}

// Entries older than the current release never change. When a newer release is
// live the older entries stay below it as history (derived from their release
// objects).
export const changelog = [
  ...(isNext0100 ? [upcomingEntry(release0100)] : []),
  ...(isNext092 ? [upcomingEntry(release092)] : []),
  ...(isNext ? [upcomingEntry(release091)] : []),
  upcomingEntry(isNext ? release090 : release),
  {
    version: '0.8.36', build: 74, date: '2026-11-30', title: 'MCP v1 內部更新',
    summary: '本機 agent 可以直接叫 CTS 轉錄；App-only 更新包，需要已裝 Build 55 或之後嘅 runtime。',
    items: [
      'MCP v1：create job、查狀態、取消同讀取 TXT／SRT／VTT／JSON／CSV。',
      '新增 /v1/capabilities，列明 workflow、模型狀態同安全邊界。',
      '已用真實 M4A 驗收 create → poll → export → 重啟讀回。',
      '公開網址匯入維持 best-effort；Telegram 有獨立輸入欄。'
    ],
    sha256: '15632430fb740c3fd36d29b5a3e4c317f9fc01c738a26e16e4c84d8ee8c2cf74'
  },
  {
    version: '0.8.24', build: 55, date: '2026-09-22', title: '朋友測試版',
    summary: '三重覆核修復、自然斷句、剪片式字幕 timeline。',
    items: [
      'Accuracy Mode 用真實 60 秒純音訊離線跑完，產生六種輸出。',
      '自然斷句：文字不變，按意思重新分段。',
      'SRT／VTT／TXT 預設唔再強制加 Speaker 1。',
      '字幕編輯加入剪片式 timeline 同一鍵套用修正建議；即時字幕可留低紀錄。'
    ],
    sha256: '07617a96d219146f0f486b51f64febb35fe8f0041bb8bf4acada74ec5de544e5'
  },
  {
    version: '0.8.20', build: 44, date: '2026-09-18', title: '第一個網站 Beta',
    summary: '第一次經網站提供嘅 Beta；屬歷史版本，唔係可攜式安裝。',
    items: [
      '本機廣東話轉錄、字幕編輯同多種匯出。',
      'Lazy Camman 講者提示（實驗性）。',
      '後來嘅 portable 檢查顯示要依賴本機 runtime，所以唔再推薦下載。'
    ]
  }
];

export const roadmapFor = (next, next0100 = false) => next0100 ? roadmap0100 : [
  { phase: '本機創作者 Beta', state: 'now', body: '長素材壓力測試、清楚嘅錯誤提示、歷史搜尋同重試、記憶體保護。' },
  { phase: '可攜式 Beta', state: 'now', body: '內置 runtime，免 Homebrew、免 Terminal；macOS 15.5 或以上。Developer ID 同公證未做，稍後處理。' },
  { phase: '交剪核心', state: 'now', body: 'AI 粗剪、Timeline Sync、FCP7 XML 已有實驗性第一版（合成素材同有限真實素材測過）；下一步係用真實多機拍攝驗收，同埋喺 Resolve 實測匯入。Resolve 通過先做 FCP／Premiere。' },
  { phase: 'LazyCamman 現場驗收', state: 'next', body: next
    ? 'OBS 自動轉鏡頭用真正嘅 OBS 同現場拍攝驗收；選用嘅兩人同時講偵測器用真人同時講嘢驗收同調校，再決定預設開唔開。'
    : 'OBS 自動轉鏡頭用真正嘅 OBS 同現場拍攝驗收；加多人同時講嘅現場偵測。' },
  { phase: '公開 Beta', state: 'later', body: '更多廣東話創作者試用；網站只寫已驗證嘅功能。' },
  { phase: 'iPad／iPhone', state: 'later', body: 'V2；先做好 Mac 本機核心。' }
];
export const roadmap = roadmapFor(isNext, isNext0100);

// 0.10.0: what a visitor should know before relying on it. Names are the app's own.
const knownIssues0100 = () => [
  { title: '未經 Apple 公證', body: '第一次開要喺「系統設定 → 私隱與保安」撳「仍要打開」。如果系統確認 App 已損壞或已偵測到惡意軟件，唔好繼續，喺 GitHub Issues 報告。' },
  { title: '未喺第二部乾淨 Mac 試過', body: '全新資料夾由開 App 到匯出，淨係喺開發 Mac 試過；「仍要打開」流程同細記憶體嘅 Mac 未試。第一次用請先攞一段短片試。' },
  { title: '更新之後想退返 0.9.2，要有更新前嘅副本', body: '0.10.0 第一次開會將資料夾改名做「Twilight」。0.9.2 讀唔到改咗名嘅舊稿，所以唔好將個名改返轉頭。更新之前先抄一份資料夾，做法喺下載頁「想退返 0.9.2」。' },
  { title: '唔會自己更新', body: '要自己嚟呢個網站落新版。' },
  { title: 'Premiere 同 Final Cut 未試', body: '多機同步、轉 Cam 同剪短嘅時間線（XML／OTIO），淨係用自製片或者測試素材喺 DaVinci Resolve 21 開過。剪短嘅畫面裁切唔會自動帶過去。' },
  { title: '真機拍嘅冇聲片同慢鏡未試', body: '靠時間碼放位淨係用自製片試過。好多相機出廠設定淨係錄影嗰陣先行時間碼，咁拍嘅冇聲片只會有大概位置，請逐條核對。' },
  { title: '多機同步：有片未對好，匯出掣會灰', body: '先處理標咗色或者未同步嘅片，或者剔「今次略過未同步嘅來源」。真實多機拍攝未做完整驗收，匯出前請逐個機位睇返。' },
  { title: '即時字幕未喺現場驗收', body: '未用真咪高峰喺現場由頭行到尾。重要場合請另外錄低聲音。預設會保存錄音，約 115MB 一粒鐘；唔想存就剔「只存文字（唔存錄音）」。' },
  { title: '自動轉 Cam 未連過真正嘅 OBS', body: '轉鏡頭規則只用模擬 OBS 同錄音試過。第一次現場用請先彩排，並留意緊急停止掣同 ⌃⌥⌘Esc 快捷鍵。' },
  { title: '多人同時講嘢', body: '重疊說話、相近聲線同嘈雜環境，講者提示可能保持「未確定」或者漏報。選用嘅兩人同時講偵測預設關閉，準確度有限，亦從未喺現場試過。' },
  { title: '冇 AI 模型嘅「剪短」唔識睇意思', body: '未下載 AI 模型就用簡單方法，睇字句同講者分佈嚟揀，可能會剪走緊要嘅位。出街前請自己睇一次；剪走嘅每一句都可以加返。' },
  { title: '短片嘅 YouTube 章節可能少過三個', body: 'YouTube 要最少三個章節先會顯示。條片太短，「搵精華」未必搵到咁多，要自己補。' },
  { title: '補咗嘅底聲同降噪未有人用耳仔驗收', body: '剪埋一齊嘅「用底聲補」、減環境聲同平衡音量，出街前請自己由頭聽一次。' },
  { title: '時間碼仍要覆核', body: '個別素材嘅字幕時間可能有偏差；交片前請睇一次。' },
  { title: 'WhatsApp 語音轉完，個名會變咗', body: '喺 App 入面會見到一串英文數字，唔係原本個檔名，要睇內容認返。原檔冇改過。' },
  { title: '好短嘅錄音，轉出嚟可能冇標點', body: '用香港粵語模型試過 6 至 13 秒嘅錄音，字啱但係冇標點；40 秒嗰段就有。WhatsApp 短語音一樣會咁。要標點就自己喺字幕編輯器加返。' },
  { title: '貼連結下載', body: '受平台匿名政策、地區限制同頁面改動影響；需要登入或會員專屬嘅來源會跳過，唔會繞過。' },
  { title: '移動 App 之後要重新接駁 AI 助手', body: 'AI 助手嘅設定指向 App 所在位置；將 Twilight.app 搬去第二度之後，再撳一次「一撳接駁 AI 助手」。' },
  { title: '讀唔到舊開發版嘅加密講者記錄', body: '0.9.0 之前嘅開發版整嘅加密講者記錄，金鑰屬於舊 App，Twilight 讀唔到；仲要用就保留舊 App。' },
  { title: 'Build 74 唔係可攜式安裝', body: `Build 74 係 App-only 更新包，需要已裝 Build 55 或之後嘅 runtime；${releaseText('fresh-mac')}` },
  { title: 'Intel Mac 唔支援', body: '只支援 Apple Silicon。' }
];
export const knownIssuesFor = (next, r = release091, next092 = false, next0100 = false) => next0100 ? knownIssues0100() : [
  { title: '未經 Apple 公證', body: '第一次開要喺「系統設定 → 私隱與保安」撳「仍要打開」。如果系統確認 App 已損壞或已偵測到惡意軟件，唔好繼續，喺 GitHub Issues 報告。' },
  { title: 'Build 74 唔係可攜式安裝', body: `Build 74 係 App-only 更新包，需要已裝 Build 55 或之後嘅 runtime；${releaseText('fresh-mac')}` },
  { title: '0.9.0 讀唔到舊開發版嘅加密講者 project', body: '0.9.0 起 App 身份改為 Twilight。舊版 Jobs、模型同設定會原位沿用，但舊開發版建立嘅加密 LazyCamman／即時講者 project，金鑰屬於舊 App，Twilight 讀唔到；仲要用就保留舊 App。' },
  { title: '移動 App 之後要重新連接 agent', body: '0.9.0 嘅 agent 設定指向 App 所在位置；將 Twilight.app 搬去第二度之後，再撳一次「一鍵連接 AI Agent」。' },
  next
    ? firstCutVariants[r.firstCutVariant].issue
    : { title: 'AI 粗剪冇本機模型就用離線評分', body: '離線評分只睇字句同講者分佈，唔係按意思理解。要用模型評分，要先開好本機模型，或者喺粗剪面板剔「需要時載入 Gemma 4 E2B」。匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 開過。' },
  { title: 'Timeline Sync 只喺合成素材同有限真實素材測過', body: '真實素材入面，有啲來源會標「待處理」；未有標準答案核對，亦未用真實多機拍攝驗收。匯出前請喺剪片軟件逐個機位睇返。' },
  { title: 'LazyCamman 未連過真正嘅 OBS', body: '轉鏡頭規則只用模擬 OBS 同錄音重播測過。第一次現場用，請預先彩排，並留意浮動停止掣同 ⌃⌥⌘Esc 快捷鍵。' },
  ...(next092 ? [{ title: '即時字幕預設保存錄音，冇自動清理', body: '普通即時字幕預設會將原始錄音存喺本機，約 115MB 一粒鐘；唔想存就喺開始畫面剔「只存文字（唔存錄音）」。錄音冇自動清理，刪走歷史紀錄唔會刪錄音檔，要自己喺 Finder 清。呢個功能未用真實麥克風同打包後嘅 App 試過。' }] : []),
  { title: '多人同時講嘢', body: next
    ? '重疊說話、相近聲線同嘈雜環境，講者提示可能保持「未確定」或者漏報。LazyCamman 選用嘅兩人同時講偵測器預設關閉，準確度有限，開咗會多啲誤切全景，亦從未喺現場試過。'
    : '重疊說話、相近聲線同嘈雜環境，講者提示可能保持「未確定」或者漏報。' },
  { title: '時間碼仍要覆核', body: '個別素材嘅字幕時間可能有偏差；交片前請睇一次。' },
  { title: '公開網址匯入', body: '受平台匿名政策、地區限制同頁面改動影響；需要登入或會員專屬嘅來源會跳過，唔會繞過。' },
  { title: 'Intel Mac 唔支援', body: '只支援 Apple Silicon。' }
];
export const knownIssues = knownIssuesFor(isNext, isNext ? release : release091, isNext092, isNext0100);

// 0.9.0: manual fallback when the one-click connector cannot write a config.
// Paths point inside Twilight.app (bundled Python), matching what
// scripts/portable/connect_agents.py writes in the app repo.
const twPy = '/Applications/Twilight.app/Contents/Resources/Runtime/bin/python3';
const twBridge = '/Applications/Twilight.app/Contents/Resources/MCP/twilight_mcp.py';
const twJson = `{\n  "mcpServers": {\n    "twilight": {\n      "command": "${twPy}",\n      "args": ["-I", "${twBridge}"]\n    }\n  }\n}`;
export const mcpClients = [
  { id: 'claude-code', name: 'Claude Code', kind: 'command', where: 'Terminal', snippet: `claude mcp add --scope user twilight -- ${twPy} -I ${twBridge}` },
  { id: 'claude-desktop', name: 'Claude Desktop', kind: 'json', where: '~/Library/Application Support/Claude/claude_desktop_config.json', snippet: twJson },
  { id: 'codex', name: 'Codex', kind: 'toml', where: '~/.codex/config.toml', snippet: `[mcp_servers.twilight]\ncommand = "${twPy}"\nargs = ["-I", "${twBridge}"]` },
  { id: 'cursor', name: 'Cursor', kind: 'json', where: '~/.cursor/mcp.json', snippet: twJson }
];

export function releaseDownload(download = content.beta.download) {
  return {
    ready: download.ready === true,
    href: download.ready === true ? download.url : null,
    label: download.ready === true ? download.readyLabel : download.preparingLabel
  };
}
