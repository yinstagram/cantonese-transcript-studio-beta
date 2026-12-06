// One public feature authority for the website. Derived from the private
// 2026-09-20 native app source audit plus the 2026-12-07 Twilight product brief;
// do not add marketing-only claims here. Every feature carries one honest
// `status`. When a build ships, update the status here and nowhere else.
export const statuses = {
  beta: { label: '已可用 Beta', note: '已喺已發佈 Beta 入面，可以用；仍要自己覆核結果。' },
  experimental: { label: '實驗性', note: '已有入口，但未做完整實地驗收；可能改動或唔穩定。' },
  dev: { label: '開發中', note: '正在做；已發佈版本未提供，唔好當已經可用。' },
  roadmap: { label: '路線圖', note: '計劃之內，未開始或未有時間表。' }
};
export const statusOrder = ['beta', 'experimental', 'dev', 'roadmap'];

export const catalog = {
  eyebrow: '完整功能表',
  title: 'App 入面，全部做到啲乜。',
  intro: '每項功能都有清楚狀態：已可用、實驗性、開發中定路線圖。',
  boundary: '清單由現有 App 功能入口整理；有歷史實測紀錄嘅功能會標明。朋友 Beta 未逐項重新驗證，實際效果視乎你部機、模型同收音環境。',
  labels: {
    situation: '適合咩情況',
    input: '輸入乜',
    output: '輸出乜',
    conditions: '條件／限制'
  },
  categories: [
    {
      id: 'import', title: '匯入與轉錄', icon: 'FileAudio', summary: '本機檔案、公開網址、批次排隊同歷史紀錄。',
      demo: {
        hook: '貼一條容許匿名讀取嘅公開連結，再揀影片、音訊或字幕。',
        steps: ['貼公開 URL', '揀下載內容', '入隊同睇狀態'],
        output: '成功時：可處理媒體 · 音訊 · 字幕',
        platforms: ['YouTube', 'Instagram', 'Threads', 'X', 'TikTok', 'Facebook', 'Reddit', 'Bilibili'],
        platformStates: {
          YouTube: 'verified',
          X: 'metadata'
        },
        platformNote: 'YouTube 三種輸出已實測 · X 可讀 metadata · 其他來源屬 best-effort',
        modes: ['影片', '音訊', '字幕'],
        modeOutputs: {
          '影片': 'MP4 · 可處理影片',
          '音訊': 'M4A · 分離音訊',
          '字幕': 'SRT / VTT · 字幕檔'
        },
        replay: '重播匯入示意'
      }
    },
    {
      id: 'review', title: '轉錄覆核', icon: 'Search', summary: '搜尋、時間碼、低信心提示、模型比對同講者標示。',
      demo: { hook: '邊句可疑，先睇邊句。', steps: ['搜尋關鍵字', '睇時間碼', '覆核低信心'], output: '已覆核逐字稿' }
    },
    {
      id: 'dictionary', title: '個人詞庫', icon: 'BookUser', summary: '人名、專有詞、修正記憶同匯入匯出。',
      demo: { hook: '你嘅名，唔使次次手改。', steps: ['加入正確寫法', '保留修正記憶', '匯出備份'], output: '個人詞庫檔' }
    },
    {
      id: 'editing', title: '字幕後製', icon: 'Captions', summary: '改字、調時間、重新斷句、講者分配同自動儲存。',
      demo: { hook: '逐字稿變成可交片字幕。', steps: ['改字', '調時間', '重新斷句'], output: '字幕 project' }
    },
    {
      id: 'style', title: '字幕外觀與翻譯', icon: 'Palette', summary: '字體顏色位置、Brand Kit、安全範圍、雙語同純譯文。',
      demo: { hook: '字幕樣式保持喺安全範圍。', steps: ['揀樣式', '對安全範圍', '出雙語／譯文'], output: '樣式預覽 · 字幕檔' }
    },
    {
      id: 'outputs', title: '實際輸出', icon: 'FileOutput', summary: 'TXT、SRT、VTT、JSON、CSV、ASS 同燒字幕 MP4。',
      demo: { hook: '同一個 project，交畀下一個流程。', steps: ['揀格式', '核對內容', '匯出檔案'], output: 'TXT · SRT · VTT · JSON · CSV · ASS · MP4' }
    },
    {
      id: 'insights', title: 'AI 整理', icon: 'Sparkles', summary: '摘要、重點、行動清單、概念解釋同原文依據。',
      demo: { hook: '長對話先變做可跟進清單。', steps: ['讀逐字稿', '摘重點', '連返原文'], output: '摘要 · 行動清單' }
    },
    {
      id: 'live', title: '現場輔助', icon: 'Mic', summary: '即時字幕、AI 問答輕量提示同訪問提示。',
      demo: { hook: '現場聽唔切，畫面幫你跟。', steps: ['開麥克風', '睇即時字幕', '用短提示'], output: '現場字幕 · 提示卡' }
    },
    {
      id: 'camman', title: 'Lazy Camman', icon: 'Users', summary: '建立講者、逐位註冊、轉人提示同未能確認狀態。',
      demo: { hook: '先認聲，再睇邊個接住講。', steps: ['建立講者', '逐位註冊', '顯示轉人'], output: '講者標籤 · 轉人提示' }
    },
    {
      id: 'firstcut', title: 'AI First Cut', icon: 'Scissors', summary: '揀目標長度，本機模型按意思揀內容，砌出可以再剪嘅粗剪。',
      demo: { hook: '由幾粒鐘素材，到一條可以改嘅粗剪。', steps: ['放入影音', '揀長度同次序', '覆核再匯出'], output: 'XML 時間線 · SRT' }
    },
    {
      id: 'sync', title: 'Timeline Sync', icon: 'AudioWaveform', summary: '用聲波對齊多部機同外錄，未確認嘅片段清楚標示待處理。',
      demo: { hook: '多機多咪，用聲音對返齊。', steps: ['放入所有機位', '聲波對齊', '處理待確認片段'], output: 'FCP7 XML 時間線' }
    },
    {
      id: 'color', title: '調色', icon: 'Palette', summary: 'Log 一鍵轉 Rec.709，同白平衡、曝光、對比基本調整。',
      demo: { hook: 'Log 片，一鍵睇返正常顏色。', steps: ['揀相機 Log', '轉 Rec.709', '微調白平衡曝光'], output: '預覽 · 套用到匯出' }
    },
    {
      id: 'settings', title: '自動化與設定', icon: 'Settings', summary: 'Local API、Apple Shortcuts、模型準備同連線邊界。',
      demo: { hook: '本機流程可以接去 Shortcuts。', steps: ['開 Local API', '配置 Shortcut', '準備模型'], output: '本機工作 · 匯出文字' }
    }
  ],
  features: [
    { id: 'media-import', category: 'import', status: 'beta', title: '音訊／影片與批次轉錄', situation: '整理錄音或影片對話', input: '本機影音檔案', output: '排隊處理後嘅逐字稿', conditions: '需準備模型；批次完成唔代表文字準確，仍要覆核。', evidence: 'implemented' },
    { id: 'public-url', category: 'import', status: 'beta', title: '公開網址匯入', situation: '整理網上公開影音', input: '支援 adapter、而且平台容許匿名讀取嘅公開網址', output: '成功匯入嘅媒體、音訊或字幕；失敗時顯示原因同替代做法', conditions: 'Best-effort 功能：可用性受平台匿名政策、地區限制同頁面改動影響；唔會借用瀏覽器登入 cookies，受限時請直接匯入原片。', evidence: 'limited' },
    { id: 'queue-retry-history', category: 'import', status: 'beta', title: '排隊、取消、重試、歷史紀錄', situation: '多份檔案或中途失敗', input: '已建立嘅工作', output: '工作狀態、重試入口及歷史結果', conditions: '歷史紀錄唔等於已完成；要睇每份工作狀態。', evidence: 'implemented' },
    { id: 'search-time-confidence', category: 'review', status: 'beta', title: '搜尋、時間碼、低信心提示', situation: '快速搵句子及優先覆核可疑段落', input: '已產生嘅逐字稿', output: '搜尋結果、段落時間碼、覆核提示', conditions: '提示唔係準確率保證；冇提示亦可能有錯。', evidence: 'implemented' },
    { id: 'model-consensus', category: 'review', status: 'beta', title: '模型比對與共識覆核', situation: '比較唔同辨認結果', input: '已準備模型與錄音／工作結果', output: '比較畫面及候選覆核結果', conditions: '需要額外模型同資源；多模型同意亦唔代表一定正確。', evidence: 'implemented' },
    { id: 'speaker-labels', category: 'review', status: 'beta', title: '講者標示', situation: '整理多人對話', input: '錄音及預計講者設定', output: '段落講者標籤', conditions: '要開啟相關設定；唔好同 Lazy Camman 已註冊聲紋身份混為一談。', evidence: 'implemented' },
    { id: 'dictionary-terms', category: 'dictionary', status: 'beta', title: '人名、專有詞與別名', situation: '同一批名詞經常聽錯', input: '正確寫法與別名', output: '個人修正詞條', conditions: '修正映射唔係任意改寫句子，唔保證每次辨認都正確。', evidence: 'implemented' },
    { id: 'dictionary-memory', category: 'dictionary', status: 'beta', title: '修正記憶、學習開關、匯入／匯出', situation: '重用或備份自己嘅詞庫', input: '修正記憶或詞庫檔案', output: '本機詞庫與匯出檔案', conditions: '歷史 RPC 測試唔代表新版 UI 已重新實測；可控制學習及刪除詞條。', evidence: 'historical' },
    { id: 'subtitle-text-time', category: 'editing', status: 'beta', title: '改字、調時間與重新斷句', situation: '將逐字稿執成字幕', input: '字幕段落與影音', output: '修改後字幕 project', conditions: '重新斷句後仍要核對時間與意思；未承諾零漂移。', evidence: 'implemented' },
    { id: 'subtitle-speakers', category: 'editing', status: 'beta', title: '講者名稱與段落分配', situation: '整理多人字幕', input: '講者資料與字幕段落', output: '分配咗講者嘅字幕', conditions: '人工分配同自動辨認係唔同操作。', evidence: 'implemented' },
    { id: 'subtitle-autosave', category: 'editing', status: 'beta', title: '自動儲存與衝突提示', situation: '持續修改字幕', input: '編輯動作', output: '儲存狀態與 project 版本', conditions: '留意未儲存／失敗／衝突狀態，唔好只見到編輯畫面就當已保存。', evidence: 'implemented' },
    { id: 'subtitle-style', category: 'style', status: 'beta', title: '字體、顏色、陰影、底色與位置', situation: '配合影片字幕外觀', input: '字幕與樣式設定', output: '預覽及燒字幕樣式', conditions: '字體要喺本機可用；位置入口係底部間距，唔宣稱任意拖放排版。純 SRT／TXT 唔承載呢啲外觀。', evidence: 'implemented' },
    { id: 'brand-safe-zone', category: 'style', status: 'beta', title: 'Brand Kit 與安全範圍', situation: '重用品牌字幕外觀', input: '儲存樣式與安全範圍選項', output: '可套用樣式及預覽參考', conditions: '仍要睇最終影片有冇遮擋或出界。', evidence: 'implemented' },
    { id: 'subtitle-translation', category: 'style', status: 'experimental', title: '雙語、純譯文與譯文修改', situation: '交付另一種語言字幕', input: '已儲存字幕、目標語言', output: '譯文、雙語／純譯文字幕及預覽', conditions: '本機模型結果要覆核；project 改咗可令翻譯過期，唔可當新版本。', evidence: 'historical' },
    { id: 'txt-exports', category: 'outputs', status: 'beta', title: '普通／時間碼 TXT', situation: '閱讀、交稿或跟時間搵內容', input: '逐字稿／字幕 project', output: '純文字或帶時間碼文字', conditions: '文字檔唔保留字幕外觀；時間碼要覆核。', evidence: 'implemented' },
    { id: 'srt-vtt-exports', category: 'outputs', status: 'beta', title: 'SRT／VTT', situation: '交畀支援字幕檔嘅播放器或剪輯流程', input: '字幕 project', output: '帶時間碼字幕檔', conditions: '匯入兼容度以目標軟件為準；唔承諾完整樣式保留或 NLE 專用 XML。', evidence: 'implemented' },
    { id: 'json-csv-exports', category: 'outputs', status: 'beta', title: 'JSON／CSV', situation: '後續資料處理或表格覆核', input: '字幕 project', output: '結構化 JSON 或 CSV', conditions: '唔係自動剪片時間線；私人內容唔可直接用作公開下載樣本。', evidence: 'implemented' },
    { id: 'ass-export', category: 'outputs', status: 'beta', title: 'ASS 樣式字幕', situation: '需要有樣式嘅翻譯字幕或燒字幕流程', input: '翻譯結果及樣式', output: 'ASS 字幕檔', conditions: '普通六格式匯出清單冇 ASS；翻譯匯出及 renderer 另有 ASS，唔好話所有位置都有。', evidence: 'historical' },
    { id: 'burned-mp4', category: 'outputs', status: 'beta', title: '燒字幕 MP4', situation: '交付已經嵌入字幕嘅影片', input: '影片、字幕與樣式', output: 'H264 MP4；可原文、雙語或純譯文', conditions: '需 FFmpeg／libass；字幕已燒入畫面，唔係可獨立關閉字幕軌。要檢查完成檔案，唔只睇進度。', evidence: 'historical' },
    { id: 'ai-insights', category: 'insights', status: 'experimental', title: '摘要、重點與行動清單', situation: '長對話整理成可跟進內容', input: '完成嘅逐字稿', output: 'AI 整理結果及原文依據', conditions: '衍生內容唔等於原話，應按依據返回逐字稿覆核。', evidence: 'implemented' },
    { id: 'concept-explanation', category: 'insights', status: 'experimental', title: '概念解釋與核對建議', situation: '遇到唔熟悉嘅概念', input: '逐字稿概念', output: '解釋、建議及需核對提示', conditions: '唔係已查證網上資料；模型可以出錯。', evidence: 'implemented' },
    { id: 'live-captions', category: 'live', status: 'experimental', title: '即時字幕', situation: '現場跟住對話', input: '麥克風音訊', output: '現場字幕及可複製文字', conditions: '需麥克風權限與模型；延遲、收音、口音會影響結果，未重新實測。', evidence: 'implemented' },
    { id: 'live-light-qa', category: 'live', status: 'experimental', title: 'AI 問答／輕量短提示', situation: '聽到問題或指定題材時輔助理解', input: '已確認字幕、題材、背景資料', output: '短提示卡或資料不足狀態', conditions: '唔係無限制聊天；本機資源不足可停用提示而保留字幕，答案唔會寫入字幕，唔保證準確或低延遲。', evidence: 'implemented' },
    { id: 'interview-coach', category: 'live', status: 'experimental', title: '訪問提示', situation: '按問題表拍訪問', input: '問題、預期意思、必講概念及現場字幕', output: '可能已講／未講內容與追問提示', conditions: '人工開始收答案、完成題目同轉題；未校準字幕唔代表受訪者實際意思，AI 唔自動跳題。', evidence: 'implemented' },
    { id: 'camman-project-enroll', category: 'camman', status: 'experimental', title: '建立 project 與逐位註冊', situation: '拍固定一班人嘅訪問', input: '2 至 15 位講者資料，每人約 10 秒聲音', output: '本機講者 project 與註冊狀態', conditions: '逐位註冊，唔中途換人；加密特徵依賴本機安全儲存，唔由聲紋推斷真人身份。', evidence: 'implemented' },
    { id: 'camman-switch-unknown', category: 'camman', status: 'experimental', title: '辨認、轉人提示與未能確認', situation: '現場留意邊位接住講', input: '已註冊講者與現場音訊', output: '名稱、顏色、講者／轉人提示及未能確認狀態', conditions: '示意動畫唔係辨認成績；收音與重疊講話需實測。相機仍由人控制。', evidence: 'implemented' },
    { id: 'local-api-shortcuts', category: 'settings', status: 'beta', title: 'Local API／Apple Shortcuts', situation: '用本機流程送檔轉錄', input: '本機檔案與已授權 API request', output: '工作狀態與完成後匯出文字', conditions: 'App 開住、設定 opt-in 並按指引重開；只監聽 loopback，token 唔可公開。Shortcut 需自行配置 helper，唔係手機背景 App。', evidence: 'implemented' },
    { id: 'mcp-native', category: 'settings', status: 'beta', title: 'MCP 原生連接', situation: '俾本機 agent 直接調用 CTS', input: 'MCP client、本機 absolute media path 同已啟用 Local API', output: 'job id、進度、模型資訊同 TXT/SRT/VTT/JSON/CSV exports', conditions: 'App 同 Local API 要開住；stdio 只連 127.0.0.1；v1 唔接受 URL，唔會跳過雙模型覆核。', evidence: 'implemented' },
    { id: 'models-hardware', category: 'settings', status: 'beta', title: '模型準備與硬件需求', situation: '首次安裝或調整本機模型', input: '模型下載、核對及記憶體選項', output: '模型可用狀態與資源提示', conditions: '需下載空間及相應記憶體；最低規格未做獨立安裝驗證，唔寫死未證實數字。', evidence: 'implemented' },
    { id: 'local-network-boundary', category: 'settings', status: 'beta', title: '本機處理與連線例外', situation: '了解資料處理位置', input: '本機媒體或主動網上匯入', output: '本機工作及結果', conditions: '模型下載及公開網址匯入需要連線；唔可將「本機轉錄」宣傳為任何情況都完全無網絡。', evidence: 'implemented' },
    { id: 'natural-sentence-break', category: 'editing', status: 'beta', title: '自然斷句', situation: '字幕斷得唔自然，想按意思重新分段', input: '已完成嘅逐字稿', output: '文字不變、重新分段嘅字幕', conditions: '只改分段唔改字；斷句後仍要睇時間同意思。', evidence: 'historical' },
    { id: 'text-based-cut', category: 'editing', status: 'roadmap', title: '用文字剪片', situation: '刪走逐字稿某幾句，影片跟住剪', input: '逐字稿同原片', output: '預覽後先剪，可以還原', conditions: '同字幕校對分開；未開始實作。', evidence: 'none' },
    { id: 'telegram-download', category: 'import', status: 'experimental', title: 'Telegram 媒體下載欄', situation: '由自己有權限嘅 Telegram 來源攞素材', input: 'Telegram 來源', output: '本機媒體檔', conditions: '獨立一欄，唔會同其他下載互相干擾；未做完整實地驗收。', evidence: 'none' },
    { id: 'whatsapp-voice', category: 'import', status: 'roadmap', title: 'WhatsApp 語音訊息轉文字', situation: '收到長語音，想睇文字', input: '你揀嘅語音訊息', output: '本機逐字稿', conditions: '按需要先轉；可選個別對話自動轉；永遠唔會自動回覆。', evidence: 'none' },
    { id: 'ai-first-cut', category: 'firstcut', status: 'dev', title: 'AI 粗剪', situation: '長訪問要剪成指定長度', input: '影片、音訊同目標長度', output: '可喺 App 入面再改嘅粗剪，同一條時間線匯出 XML（Resolve／Premiere／FCP）同 SRT', conditions: '預設意思完整優先，嚴格長度係選項；可揀「按主題重排」或「保留原順序」；每段被刪內容都可以還原；唔會自動揀 B-roll。', evidence: 'none' },
    { id: 'firstcut-locks', category: 'firstcut', status: 'dev', title: '必留／排除同手動鎖定', situation: '某幾句一定要留，或者一定唔要', input: '你標記嘅片段', output: '跟住你規則嘅粗剪', conditions: '必留同嚴格長度有衝突時會提你，唔會靜靜雞刪走必留內容。', evidence: 'none' },
    { id: 'firstcut-versions', category: 'firstcut', status: 'dev', title: '新素材同版本', situation: '後加素材，又唔想冚咗之前改好嘅嘢', input: '新加入嘅素材', output: '只分析新素材，保留現有剪接、字幕修改同鎖定；或者另開一個新版本', conditions: '舊版本可以重開比較。', evidence: 'none' },
    { id: 'timeline-sync', category: 'sync', status: 'dev', title: '多機聲波同步', situation: '幾部機加外錄，要對齊再剪', input: '多個影片同錄音（目標接受 19 個或以上來源）', output: '可編輯時間線，先出 FCP7 XML 俾 Resolve', conditions: '目標頭、中、尾誤差唔超過 1 格，包括長錄音嘅時鐘漂移修正；未經真實多機素材驗收前唔當已完成。', evidence: 'none' },
    { id: 'sync-pending', category: 'sync', status: 'dev', title: '待確認片段', situation: '有啲片段對唔到', input: '同步結果', output: '已確認嘅繼續；未確認嘅標示「待處理」', conditions: '永遠唔會靜靜雞丟棄或者當已同步；完整匯出前要你處理或明確排除。', evidence: 'none' },
    { id: 'sync-audio-pick', category: 'sync', status: 'roadmap', title: '自動揀最清楚嘅收音', situation: '同一段有幾支咪', input: '各支咪嘅獨立音軌', output: '每段揀最清楚嘅聲，輕度降噪同響度平衡', conditions: '保留原聲質感；可以逐段關閉或者自己揀咪。', evidence: 'none' },
    { id: 'camman-obs-switch', category: 'camman', status: 'dev', title: 'OBS 自動轉鏡頭', situation: '直播或錄影時想跟講者轉機位', input: '已註冊講者、OBS 場景對應', output: '按講者切換 OBS 場景；未確定或多人同時講就切去指定全景', conditions: '一定有浮動停止掣同全域快捷鍵即時停；預設穩定模式，可手動鎖定。未經真實直播驗收。', evidence: 'none' },
    { id: 'camman-key-macro', category: 'camman', status: 'roadmap', title: '按鍵輸出（按鍵精靈）', situation: '要驅動 OBS 以外嘅其他 App', input: '講者轉換事件', output: '你設定嘅快捷鍵輸出', conditions: '需要時先開；同樣受停止掣控制。', evidence: 'none' },
    { id: 'live-session-archive', category: 'live', status: 'experimental', title: '即時字幕紀錄', situation: '用完即時字幕想翻睇', input: '即時字幕 session', output: '本機可重開紀錄', conditions: '預設保存喺本機；開始前會顯示錄音／保存狀態。', evidence: 'historical' },
    { id: 'color-log709', category: 'color', status: 'dev', title: 'Log 一鍵轉 Rec.709', situation: 'Sony、Canon、Nikon、Panasonic Log 素材', input: 'Log 影片同相機 Log 類型', output: 'Rec.709 預覽同套用', conditions: '用公開轉換公式；唔係完整調色軟件，最終顏色要喺你嘅剪片軟件確認。', evidence: 'none' },
    { id: 'color-basic-grade', category: 'color', status: 'dev', title: '基本調色', situation: '輕微修正顏色', input: '影片', output: '白平衡、曝光、對比調整', conditions: '只做基本調整。', evidence: 'none' },
    { id: 'model-picker', category: 'settings', status: 'dev', title: '按記憶體揀模型', situation: '第一次開 App', input: '你部 Mac 嘅統一記憶體', output: '建議模型大小（16GB 用細模型；36GB 或以上可揀較大模型）', conditions: '之後可以喺設定改；有新模型只會通知，一鍵下載切換；舊 project 保留原本模型版本，唔會自動重跑。', evidence: 'none' },
    { id: 'portable-runtime', category: 'settings', status: 'dev', title: '免 Homebrew 可攜式安裝', situation: '喺另一部 Mac 直接用', input: '下載嘅 App ZIP', output: '拖入 Applications 就可以開', conditions: '0.9.0 目標；要喺第二部乾淨 Mac 驗證先算完成。', evidence: 'none' },
    { id: 'signed-notarized', category: 'settings', status: 'roadmap', title: 'Developer ID 簽署同 Apple 公證', situation: '唔想每次都撳 Open Anyway', input: '正式簽署版本', output: '正常開啟，唔使手動允許', conditions: '目前未做；而家版本係 ad-hoc 簽署。', evidence: 'none' },
    { id: 'background-mode', category: 'settings', status: 'roadmap', title: '背景按需運行', situation: '唔想 App 長開食記憶體', input: '你開始嘅工作', output: '做完釋放模型記憶體', conditions: '永遠唔會自動繼續你暫停咗嘅工作。', evidence: 'none' },
    { id: 'ipad-iphone', category: 'settings', status: 'roadmap', title: 'iPad／iPhone 版', situation: '喺流動裝置用', input: '-', output: '-', conditions: '第二階段（V2）；而家只有 Apple Silicon Mac 版。', evidence: 'none' }
  ],
  notProvided: {
    title: '呢啲仲未提供',
    intro: '網站唔會暗示以下功能已存在。',
    status: '未提供',
    items: [
      { id: 'gimbal-control', title: '相機／gimbal 自動追蹤控制', note: 'Twilight 唔會控制相機或 gimbal；LazyCamman 提供嘅係講者提示，OBS 自動轉鏡頭開發中。' },
      { id: 'mobile-background', title: '電話／iPad 背景運行', note: '而家係 Mac App；未提供手機背景偵測或遙控 B 機。' },
      { id: 'multicam-sync', title: '自動多機音訊同步與剪輯 XML', note: '已發佈版本未提供；正喺 Timeline Sync 開發中，未驗收前唔當已有。' }
    ]
  }
};

// The three features Yin insists on. Order matters: shown first everywhere.
export const core = [
  { id: 'camman', name: 'LazyCamman', title: '邊個講，鏡頭就跟邊個。', body: '先逐位註冊聲音，再按講者提示；下一步係自動轉 OBS 鏡頭，一定有即時停止掣。', features: ['camman-switch-unknown', 'camman-obs-switch'], guide: 'guides.html#lazycamman' },
  { id: 'firstcut', name: 'AI First Cut', title: '幾粒鐘素材，變一條可以改嘅粗剪。', body: '講低目標長度，本機模型按意思揀內容，砌成可以再剪嘅時間線，匯出 XML 同 SRT。', features: ['ai-first-cut', 'firstcut-locks'], guide: 'guides.html#first-cut' },
  { id: 'sync', name: 'Timeline Sync', title: '多機多咪，用聲波對返齊。', body: '開源版嘅 PluralEyes 思路：聲波對齊、修正漂移；對唔到嘅片段清楚標示待處理，唔會扮已同步。', features: ['timeline-sync', 'sync-pending'], guide: 'guides.html#timeline-sync' }
];

export function featureById(id, features = catalog.features) {
  return features.find(feature => feature.id === id);
}

export function featuresByStatus(status, features = catalog.features) {
  return features.filter(feature => feature.status === status);
}

export function featuresByCategory(categoryId, features = catalog.features) {
  return features.filter(feature => feature.category === categoryId);
}
