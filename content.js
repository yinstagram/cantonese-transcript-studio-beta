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
      damagedWarning: '如果系統提示「已損壞」或「惡意軟件」，唔好繼續開啟，喺 GitHub Issues 報告。',
      supportUrl: 'https://support.apple.com/zh-hk/102445'
    },
    details: [
      ['測試狀態', '朋友 Beta 供安裝同基本使用測試；唔代表所有功能已完成測試。'],
      ['MCP v1', 'Build 74 已通過真實 M4A create/poll/export/restart read-back；只允許本機 allowlist 內嘅 absolute media path。'],
      ['Lazy Camman', '實驗功能，講者提示未做準確度認證；未提供相機、gimbal 自動追蹤或手機背景控制。'],
      ['AI 即時提示', '實驗功能，需要另行設定本機 runtime；唔保證延遲或答案準確度。']
    ]
  },

  mcp: {
  title: 'Build 74 MCP 包',
  eyebrow: '舊版 · Build 74',
  body: '畀 Build 74 用：下載 MCP 包後執行一次 installer，就會裝到 ~/.cts-mcp/cts-mcp-stdio.py 並產生 MCP client config。Agent 用 stdio 連接本機 CTS，唔需要模擬 App UI。0.9.0 起改用 App 入面嘅「一鍵連接 AI Agent」，唔使呢個包。',
  status: 'Build 74 已驗證',
  url: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.8.36-build74-internal-beta/cts-local-mcp-v0.8.36-build74.zip',
  shaUrl: 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.8.36-build74-internal-beta/cts-local-mcp-v0.8.36-build74.zip.sha256',
  downloadLabel: '下載 MCP v1 包',
  note: 'cts-local-mcp · Build 74 · ZIP 約 9.1KB',
  steps: [
    { title: '開啟 App Local API', detail: 'App → 設定 → Local API 啟用，按提示重開 App。' },
    { title: '下載 MCP 包', detail: '解壓 cts-local-mcp-v0.8.36-build74。' },
    { title: '執行 installer', detail: 'zsh ./install-cts-mcp.sh 安裝到 ~/.cts-mcp。' },
    { title: '接上 agent', detail: '用 Claude Code command，或將 generated MCP config merge 入 Codex／Cursor。' }
  ],
  tools: [
    'cts_health · 檢查 App 同 Local API',
    'cts_capabilities · 查 workflow、模型狀態同限制',
    'cts_create_job · 提交本機媒體轉錄',
    'cts_get_job · 讀進度、模型、segments 同 exports',
    'cts_cancel_job · 取消進行中工作',
    'cts_export_transcript · 讀 TXT / SRT / VTT / JSON / CSV'
  ],
  boundary: '只連 127.0.0.1；token 讀自本機 0600 status file；v1 唔接受 URL，唔會跳過雙模型覆核。'
  }
};

// Upcoming portable build: THE ONLY BLOCK THE RELEASE COORDINATOR EDITS.
// 1. Fill every PLACEHOLDER below (url, fileName, sizeLabel, sha256, shaUrl,
//    date, notes, mcp.*) and set ready: true.
// 2. Update feature statuses in features.js to what Build 75 really ships.
// 3. Run `node tools/shell.mjs` (re-bakes status/release text into the static
//    pages), then `npm test`. Tests refuse an incomplete or malformed release
//    and re-run the whole suite against a synthetic ready release.
// Everything release-dependent on the site (download panel, changelog entry,
// "fresh Mac" advice, MCP guide notes) is derived from this object.
export const release = {
  ready: true,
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

const releaseAssetBase = `${links.releases}/download/`;
const hex64 = /^[0-9a-f]{64}$/;
const filled = value => typeof value === 'string' && value.trim().length > 0 && !value.includes(PLACEHOLDER);

// Every field the public page would show must be real, from this repo's own
// GitHub Releases, and internally consistent.
export function releaseProblems(r = release) {
  const problems = [];
  for (const key of ['date', 'url', 'fileName', 'sizeLabel', 'sha256', 'shaUrl']) if (!filled(r[key])) problems.push(`${key} not filled`);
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

// Visitor text that changes when 0.9.0 goes live. tools/shell.mjs bakes these
// into the static pages; site.js re-renders them at runtime.
export function releaseText(key, r = release) {
  const live = releaseIsLive(r);
  const texts = {
    'fresh-mac': live
      ? `全新 Mac 請直接下載 ${r.version} 可攜式版。`
      : `全新 Mac 請等 ${r.version} 可攜式版。`,
    'mcp-090-note': live
      ? `${r.version} 已發佈：用 App 入面嘅一鍵連接就得。`
      : `${r.version} 發佈之後先適用；而家用緊 Build 74 嘅話，睇下面「Build 74 舊版設定」。`,
    'sha-command': `shasum -a 256 ~/Downloads/${live ? r.fileName : '檔案名.zip'}`,
    'model-first-run': live
      ? '第一次用要下載轉錄模型，App 會按你部 Mac 嘅記憶體建議大小（需要網絡，之後轉錄喺本機做）。'
      : '第一次用要先準備好轉錄模型（需要網絡，之後轉錄喺本機做）。'
  };
  if (!(key in texts)) throw new Error(`unknown release text: ${key}`);
  return texts[key];
}

// Newest first. The 0.9.0 entry is derived from `release`, so flipping
// release.ready is the only change needed.
export function upcomingEntry(r = release) {
  return releaseIsLive(r)
  ? {
    version: r.version, build: r.build, date: r.date, upcoming: false, title: `Twilight ${r.version}：改名同可攜式 Beta`,
    summary: '改名 Twilight；免 Homebrew、免 Terminal 嘅可攜式 Beta。每項功能嘅狀態以功能頁為準。',
    items: r.notes, sha256: r.sha256
  }
  : {
    version: r.version, build: r.build, date: r.date, upcoming: true, title: `Twilight ${r.version}（準備中）`,
    summary: '未發佈。以下係 Build 75 候選版預計包含嘅內容，三大核心功能（AI 粗剪、Timeline Sync、LazyCamman 自動轉鏡頭）都係實驗性第一版；實際以發佈時嘅下載頁同功能頁為準。',
    items: r.notes
  };
}

export const changelog = [
  upcomingEntry(release),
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

export const roadmap = [
  { phase: '本機創作者 Beta', state: 'now', body: '長素材壓力測試、清楚嘅錯誤提示、歷史搜尋同重試、記憶體保護。' },
  { phase: '可攜式 Beta', state: 'now', body: '內置 runtime，免 Homebrew、免 Terminal；macOS 15.5 或以上。Developer ID 同公證未做，稍後處理。' },
  { phase: '交剪核心', state: 'now', body: 'AI 粗剪、Timeline Sync、FCP7 XML 已有實驗性第一版（合成素材同有限真實素材測過）；下一步係用真實多機拍攝驗收，同埋喺 Resolve 實測匯入。Resolve 通過先做 FCP／Premiere。' },
  { phase: 'LazyCamman 現場驗收', state: 'next', body: 'OBS 自動轉鏡頭用真正嘅 OBS 同現場拍攝驗收；加多人同時講嘅現場偵測。' },
  { phase: '公開 Beta', state: 'later', body: '更多廣東話創作者試用；網站只寫已驗證嘅功能。' },
  { phase: 'iPad／iPhone', state: 'later', body: 'V2；先做好 Mac 本機核心。' }
];

export const knownIssues = [
  { title: '未經 Apple 公證', body: '第一次開要喺「系統設定 → 私隱與保安」撳「仍要打開」。如果見到「已損壞」或「惡意軟件」，唔好繼續，喺 GitHub Issues 報告。' },
  { title: 'Build 74 唔係可攜式安裝', body: `Build 74 係 App-only 更新包，需要已裝 Build 55 或之後嘅 runtime；${releaseText('fresh-mac')}` },
  { title: '0.9.0 讀唔到舊開發版嘅加密講者 project', body: '0.9.0 起 App 身份改為 Twilight。舊版 Jobs、模型同設定會原位沿用，但舊開發版建立嘅加密 LazyCamman／即時講者 project，金鑰屬於舊 App，Twilight 讀唔到；仲要用就保留舊 App。' },
  { title: '移動 App 之後要重新連接 agent', body: '0.9.0 嘅 agent 設定指向 App 所在位置；將 Twilight.app 搬去第二度之後，再撳一次「一鍵連接 AI Agent」。' },
  { title: 'AI 粗剪冇本機模型就用離線評分', body: '離線評分只睇字句同講者分佈，唔係按意思理解。要用模型評分，要先開好本機模型，或者喺粗剪面板剔「需要時載入 Gemma 4 E2B」。匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 開過。' },
  { title: 'Timeline Sync 只喺合成素材同有限真實素材測過', body: '真實素材入面，有啲來源會標「待處理」；未有標準答案核對，亦未用真實多機拍攝驗收。匯出前請喺剪片軟件逐個機位睇返。' },
  { title: 'LazyCamman 未連過真正嘅 OBS', body: '轉鏡頭規則只用模擬 OBS 同錄音重播測過。第一次現場用，請預先彩排，並留意浮動停止掣同 ⌃⌥⌘Esc 快捷鍵。' },
  { title: '多人同時講嘢', body: '重疊說話、相近聲線同嘈雜環境，講者提示可能保持「未確定」或者漏報。' },
  { title: '時間碼仍要覆核', body: '個別素材嘅字幕時間可能有偏差；交片前請睇一次。' },
  { title: '公開網址匯入', body: '受平台匿名政策、地區限制同頁面改動影響；需要登入或會員專屬嘅來源會跳過，唔會繞過。' },
  { title: 'Intel Mac 唔支援', body: '只支援 Apple Silicon。' }
];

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

// Build 74 MCP pack (legacy, needs macOS /usr/bin/python3 and a manual merge).
export const mcpClientsLegacy = [
  { id: 'legacy-claude-code', name: 'Claude Code', kind: 'command', where: 'Terminal', snippet: 'claude mcp add --scope user cts-local -- /usr/bin/python3 "$HOME/.cts-mcp/cts-mcp-stdio.py"' },
  { id: 'legacy-claude-desktop', name: 'Claude Desktop', kind: 'json', where: '~/Library/Application Support/Claude/claude_desktop_config.json', snippet: '{\n  "mcpServers": {\n    "cts-local": {\n      "command": "/usr/bin/python3",\n      "args": ["/Users/你的用戶名/.cts-mcp/cts-mcp-stdio.py"]\n    }\n  }\n}' },
  { id: 'legacy-codex', name: 'Codex', kind: 'toml', where: '~/.codex/config.toml', snippet: '[mcp_servers.cts-local]\ncommand = "/usr/bin/python3"\nargs = ["/Users/你的用戶名/.cts-mcp/cts-mcp-stdio.py"]' },
  { id: 'legacy-cursor', name: 'Cursor', kind: 'json', where: '~/.cursor/mcp.json', snippet: '{\n  "mcpServers": {\n    "cts-local": {\n      "command": "/usr/bin/python3",\n      "args": ["/Users/你的用戶名/.cts-mcp/cts-mcp-stdio.py"]\n    }\n  }\n}' }
];


export function releaseDownload(download = content.beta.download) {
  return {
    ready: download.ready === true,
    href: download.ready === true ? download.url : null,
    label: download.ready === true ? download.readyLabel : download.preparingLabel
  };
}
