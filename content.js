// One text authority for the website, storyboard and interactive demonstration.
export const content = {
  brand: 'Cantonese Transcript Studio',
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
      damagedWarning: '如果系統提示「已損壞」或「惡意軟件」，唔好繼續開啟，直接聯絡 Yin。',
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
  title: 'MCP 原生連接',
  eyebrow: 'Agent Ready',
  body: '下載 MCP 包後執行一次 installer，就會裝到 ~/.cts-mcp/cts-mcp-stdio.py 並產生 MCP client config。Agent 用 stdio 連接本機 CTS，唔需要模擬 App UI。',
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

export function releaseDownload(download = content.beta.download) {
  return {
    ready: download.ready === true,
    href: download.ready === true ? download.url : null,
    label: download.ready === true ? download.readyLabel : download.preparingLabel
  };
}
