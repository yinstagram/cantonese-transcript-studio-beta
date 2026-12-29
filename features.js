// One public feature authority for the website. Derived from the private
// 2026-09-20 native app source audit plus the 2026-12-07 Twilight product brief;
// do not add marketing-only claims here. Every feature carries one honest
// `status`. When a build ships, update the status here and nowhere else.
// `evidence` says where the claim comes from: implemented / historical /
// limited = already in a published build; candidate = in the 0.9.0 (Build 75)
// candidate, tested on this Mac with synthetic or limited real material, and
// never promoted to Beta without a real field check; none = not built.
import { isNext, isNext092, isNext0100, firstCutText, release091 } from './content.js';

export const statuses = {
  beta: { label: '已可用 Beta', note: '已喺已發佈 Beta 入面，可以用；仍要自己覆核結果。' },
  experimental: { label: '實驗性', note: '已經做咗而且測試過，但未用你嘅真實素材或硬件完整驗收；可能改動或唔穩定。' },
  dev: { label: '開發中', note: '正在做；已發佈版本未提供，唔好當已經可用。' },
  roadmap: { label: '路線圖', note: '計劃之內，未開始或未有時間表。' }
};
export const statusOrder = ['beta', 'experimental', 'dev', 'roadmap'];

export const catalog = {
  eyebrow: '完整功能表',
  title: 'App 入面，全部做到啲乜。',
  intro: '每項功能都有清楚狀態：已可用、實驗性、開發中定路線圖。',
  boundary: '清單由現有 App 功能入口整理；有歷史實測紀錄嘅功能會標明。朋友 Beta 未逐項重新驗證，實際效果視乎你部機、模型同收音環境。標住「實驗性」嘅新功能，只喺開發機用合成素材或有限嘅真實素材測過，未做現場驗收；每項嘅「條件／限制」會寫明邊樣未試過。',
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
      id: 'camman', title: 'Lazy Camman', icon: 'Users', summary: '建立講者、逐位註冊、轉人提示、未能確認狀態，同實驗性嘅 OBS 自動轉鏡頭。',
      demo: { hook: '先認聲，再睇邊個接住講。', steps: ['建立講者', '逐位註冊', '顯示轉人'], output: '講者標籤 · 轉人提示' }
    },
    {
      id: 'firstcut', title: 'AI First Cut', icon: 'Scissors', summary: '揀目標長度，按意思揀內容（有本機模型就用模型評分），砌出可以再剪嘅粗剪。',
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
    { id: 'camman-switch-unknown', category: 'camman', status: 'experimental', title: '辨認、轉人提示與未能確認', situation: '現場留意邊位接住講', input: '已註冊講者與現場音訊', output: '名稱、顏色、講者／轉人提示及未能確認狀態', conditions: '示意動畫唔係辨認成績；收音與重疊講話需實測。相機仍由人控制。現場未有重疊講話偵測，後端冇把握嘅 1 秒窗口會標「未確定」；現場延遲同出錯率未量度。', evidence: 'implemented' },
    { id: 'local-api-shortcuts', category: 'settings', status: 'beta', title: 'Local API／Apple Shortcuts', situation: '用本機流程送檔轉錄', input: '本機檔案與已授權 API request', output: '工作狀態與完成後匯出文字', conditions: 'App 開住、設定 opt-in 並按指引重開；只監聽 loopback，token 唔可公開。Shortcut 需自行配置 helper，唔係手機背景 App。', evidence: 'implemented' },
    { id: 'mcp-native', category: 'settings', status: 'beta', title: 'MCP 原生連接', situation: '俾本機 agent 直接調用 CTS', input: 'MCP client、本機 absolute media path 同已啟用 Local API', output: 'job id、進度、模型資訊同 TXT/SRT/VTT/JSON/CSV exports', conditions: 'App 同 Local API 要開住；stdio 只連 127.0.0.1；v1 唔接受 URL，唔會跳過雙模型覆核。', evidence: 'implemented' },
    { id: 'models-hardware', category: 'settings', status: 'beta', title: '模型準備與硬件需求', situation: '首次安裝或調整本機模型', input: '模型下載、核對及記憶體選項', output: '模型可用狀態與資源提示', conditions: '需下載空間及相應記憶體；最低規格未做獨立安裝驗證，唔寫死未證實數字。', evidence: 'implemented' },
    { id: 'local-network-boundary', category: 'settings', status: 'beta', title: '本機處理與連線例外', situation: '了解資料處理位置', input: '本機媒體或主動網上匯入', output: '本機工作及結果', conditions: '模型下載及公開網址匯入需要連線；「本機轉錄」唔等於任何情況都完全無網絡。', evidence: 'implemented' },
    { id: 'natural-sentence-break', category: 'editing', status: 'beta', title: '自然斷句', situation: '字幕斷得唔自然，想按意思重新分段', input: '已完成嘅逐字稿', output: '文字不變、重新分段嘅字幕', conditions: '只改分段唔改字；斷句後仍要睇時間同意思。要有本機模型伺服器已經開住（LM Studio、Ollama 或 llama-server），App 唔會自己開。LM Studio 載入唔到嗰陣會試其他已開嘅本機伺服器（喺開發 Mac 用 llama-server 跑過 Gemma 4 E2B）；批次匯出未用自然斷句。', evidence: 'historical' },
    { id: 'text-based-cut', category: 'editing', status: 'roadmap', title: '用文字剪片', situation: '刪走逐字稿某幾句，影片跟住剪', input: '逐字稿同原片', output: '預覽後先剪，可以還原', conditions: '同字幕校對分開；未開始實作。', evidence: 'none' },
    { id: 'telegram-download', category: 'import', status: 'experimental', title: 'Telegram 媒體下載欄', situation: '由自己有權限嘅 Telegram 來源攞素材', input: 'Telegram 來源', output: '本機媒體檔', conditions: '獨立一欄，唔會同其他下載互相干擾；未做完整實地驗收。', evidence: 'none' },
    { id: 'whatsapp-voice', category: 'import', status: 'roadmap', title: 'WhatsApp 語音訊息轉文字', situation: '收到長語音，想睇文字', input: '你揀嘅語音訊息', output: '本機逐字稿', conditions: '按需要先轉；可選個別對話自動轉；永遠唔會自動回覆。', evidence: 'none' },
    { id: 'ai-first-cut', category: 'firstcut', status: 'experimental', title: 'AI 粗剪', situation: '長訪問要剪成指定長度', input: '已經轉錄完成嘅影片或音訊，同你揀嘅目標長度', output: '可以喺 App 入面再改嘅粗剪；匯出 FCP7 XML（DaVinci Resolve 用）、OTIO，同同一條時間線嘅 SRT', conditions: '預設意思完整優先，嚴格長度係選項；可揀「按主題重排」或「保留原順序」；每段被刪內容都可以還原；唔會自動揀 B-roll。冇本機模型嗰陣用離線評分揀內容；本機模型已經載入（或者你剔「需要時載入 Gemma 4 E2B」）先會按意思評分，載入唔到就自動轉返離線評分。喺真實訪談素材做過後端試剪，但未用真實本機模型評分驗證；匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 入面開過；介面未做實機點擊驗收。逐字稿分段太粗（每段約 23 秒）嘅時候，嚴格長度做唔到 ±2 秒，會顯示警告。', evidence: 'candidate' },
    { id: 'firstcut-locks', category: 'firstcut', status: 'experimental', title: '必留／排除同手動鎖定', situation: '某幾句一定要留，或者一定唔要', input: '你標記嘅片段或者字句', output: '跟住你規則嘅粗剪', conditions: '必留同嚴格長度有衝突時會提你，唔會靜靜雞刪走必留內容；你打嘅字句搵唔到對應段落都會提示。主要用合成素材測過，介面未做實機點擊驗收；鎖定同手動修改喺真實訪談重新生成後保留咗。', evidence: 'candidate' },
    { id: 'firstcut-versions', category: 'firstcut', status: 'experimental', title: '新素材同版本', situation: '後加素材，又唔想冚咗之前改好嘅嘢', input: '新加入嘅素材', output: '只分析新素材，保留現有剪接、字幕修改同鎖定；或者另開一個新版本', conditions: '舊版本可以重開比較。喺真實訪談素材試過「只分析新素材」同「用新素材再剪一版」各一次；呢次新素材冇選到任何段落，系統照實提示，冇出錯。只試過呢一次，介面未做實機點擊驗收。', evidence: 'candidate' },
    { id: 'timeline-sync', category: 'sync', status: 'experimental', title: '多機聲波同步', situation: '幾部機加外錄，要對齊再剪', input: '多個影片同錄音（最多 64 個來源）', output: '可編輯時間線：FCP7 XML（Resolve 用）同 OTIO；同主時間線對唔到嘅獨立錄音會自成一組，排喺後面', conditions: '用聲波相關對齊，並修正長錄音嘅時鐘漂移。合成測試（19 個來源、±50 ppm 漂移、一小時錄音）頭、中、尾誤差遠細過 1 格；真實 5 部 A 機、6 部 B 機同 8 支外錄嘅拍攝未經驗收。喺另一批真實素材試過，19 個來源只對到 12 個，其餘標「待處理」，冇標準答案可以核對。匯出嘅 XML 未喺 Resolve 入面開過；多機頁面未做實機點擊驗收。', evidence: 'candidate' },
    { id: 'sync-pending', category: 'sync', status: 'experimental', title: '待確認片段', situation: '有啲片段對唔到', input: '同步結果', output: '已確認嘅繼續；未確認嘅標示「待處理」，列出原因同引擎估計嘅候選位置（唔會自動套用）；每個待處理來源可以排除、手動打位置，或者用候選值', conditions: '永遠唔會靜靜雞丟棄或者當已同步；有待處理來源嗰陣，完整匯出前要你逐個處理或者明確排除。分開錄嘅場面會變成另一組排喺主時間線後面，組同組之間嘅位置冇量度過。待處理嘅介面未做實機點擊驗收。', evidence: 'candidate' },
    { id: 'sync-audio-pick', category: 'sync', status: 'dev', title: '自動揀最清楚嘅收音', situation: '同一段有幾支咪', input: '各支咪嘅獨立音軌', output: '匯出嘅 XML 有一條自動揀每秒最清楚收音嘅對白軌，每支咪嘅獨立音軌靜音保留，每個來源有音量基準', conditions: '只做咗揀咪同音量基準；降噪未做，亦未做逐段開關。喺真實素材試過音量平衡會將所有來源推到最大增益（+12 dB），未修。喺合成素材測過，未喺 Resolve 試過。', evidence: 'candidate' },
    { id: 'camman-obs-switch', category: 'camman', status: 'experimental', title: 'OBS 自動轉鏡頭', situation: '直播或錄影時想跟講者轉機位', input: '已註冊講者、OBS 場景對應', output: '按講者切換 OBS 場景；未確定講者嗰陣切去指定全景', conditions: '一定有浮動停止掣同全域快捷鍵（⌃⌥⌘Esc）即時停；預設穩定模式（最短鏡頭 3 秒、連續兩次確認先轉、10 秒冇人講切全景），可以手動鎖定。用模擬 OBS 同真實訪談錄音重播測過；未連過真正嘅 OBS、相機或直播。多人同時講嘅情況現場偵測唔到，除非後端標示為未確定。', evidence: 'candidate' },
    { id: 'camman-key-macro', category: 'camman', status: 'experimental', title: '按鍵輸出（按鍵精靈）', situation: '要驅動 OBS 以外嘅其他 App', input: '講者轉換事件', output: '向你揀嘅一個 App 送出你設定嘅快捷鍵；可以另設一個全景快捷鍵', conditions: '預設關閉，需要輔助使用權限；同樣受停止掣控制。只用單元測試測過，未喺真實 App 入面收過按鍵。', evidence: 'candidate' },
    { id: 'live-session-archive', category: 'live', status: 'experimental', title: '即時字幕紀錄', situation: '用完即時字幕想翻睇', input: '即時字幕 session', output: '本機可重開紀錄', conditions: '只保存字幕同 AI 提示嘅文字，唔保存原始錄音；可以喺「已保存即時字幕記錄」重開。', evidence: 'historical' },
    { id: 'color-log709', category: 'color', status: 'experimental', title: 'Log 一鍵轉 Rec.709', situation: 'Sony、Canon、Nikon、Panasonic Log 素材', input: 'Log 影片同相機 Log 類型（Sony S-Log3、Canon Log 2／3、Nikon N-Log、Panasonic V-Log）', output: 'Rec.709 預覽、.cube LUT，同套用到匯出嘅影片', conditions: '用相機廠公佈嘅公式，並同 colour-science 對過；用合成素材同 ffmpeg 試過預覽同燒入，輸入範圍可自動偵測或者手動揀。未試過真實相機素材，調色面板未喺螢幕上實測。預覽接近匯出結果，唔係逐像素一樣。唔係完整調色軟件，最終顏色要喺你嘅剪片軟件確認。', evidence: 'candidate' },
    { id: 'color-basic-grade', category: 'color', status: 'experimental', title: '基本調色', situation: '輕微修正顏色', input: '影片', output: '白平衡、曝光、對比調整；揀咗相機 Log 嗰陣，調整會一齊做入 LUT', conditions: '只做基本調整。為咗保留高光細節，冇調整嗰陣漫反射白大約喺 214／255。用合成素材測過，未用真實素材，面板滑桿未喺螢幕上實測。', evidence: 'candidate' },
    { id: 'color-xml-lut', category: 'color', status: 'experimental', title: 'FCP7 XML 加 LUT 註解', situation: '交剪前想將 Log 轉換帶入剪片軟件', input: '任何 FCP7 XML（例如 Timeline Sync 或 AI 粗剪匯出）同相機 Log 類型', output: '「檔名-color.xml」同一個 .cube，由你揀位置儲存', conditions: 'LUT 係以註解形式寫入 XML，唔會自動套用，要喺剪片軟件載入 .cube；唔會改你嘅原檔。用 Timeline Sync 同 AI 粗剪匯出嘅 XML 測過可以註解；未喺 Resolve 入面開過。', evidence: 'candidate' },
    { id: 'model-picker', category: 'settings', status: 'experimental', title: '按記憶體預設模型', situation: '第一次開 App', input: '你部 Mac 嘅統一記憶體', output: '16GB 或以下預設較細嘅轉錄模型（Qwen3-ASR 0.6B）；即時字幕用嘅 Whisper 模型要自己剔先下載', conditions: '喺開發 Mac 全新啟動試過設定頁，並真係下載咗 0.6B 同用佢轉錄一段。記憶體較大嘅 Mac 維持原本 1.7B 預設，未喺其他記憶體級別實測。新模型通知同一鍵切換未做；之前已經揀過模型嘅唔會被改。', evidence: 'candidate' },
    { id: 'agent-connect', category: 'settings', status: 'experimental', title: 'AI Agent 一鍵連接', situation: '想俾 Claude、Codex、Cursor 直接叫 Twilight', input: '放咗喺 Applications 嘅 Twilight.app', output: '自動備份你嘅 agent 設定，再加入 twilight server（用 App 內置 Python）；Claude Desktop 另有 .mcpb 擴充', conditions: '用暫存 HOME 喺真正嘅 App 包入面測過 Claude Desktop、Cursor、Codex 設定嘅寫入同移除；未撳過 App 入面個掣，亦未有真實 agent 載入過。搬咗 App 位置要再連接一次，喺 App Translocation 位置會拒絕。候選版另加 AI 粗剪、Timeline Sync、調色嘅 MCP 工具，只用合成素材測過。', evidence: 'candidate' },
    { id: 'portable-runtime', category: 'settings', status: 'experimental', title: '免 Homebrew 可攜式安裝', situation: '喺另一部 Mac 直接用', input: '下載嘅 App ZIP', output: '拖入 Applications 就可以開', conditions: '0.9.0 目標。候選包喺開發 Mac 用清空環境變數嘅方式跑過一次真實轉錄，可攜式檢查 19 項通過、0 項失敗。未喺第二部乾淨 Mac 試過；Gatekeeper「仍要打開」流程，同覆蓋舊版安裝後權限保留，都未測。', evidence: 'candidate' },
    { id: 'signed-notarized', category: 'settings', status: 'roadmap', title: 'Developer ID 簽署同 Apple 公證', situation: '唔想每次都撳 Open Anyway', input: '正式簽署版本', output: '正常開啟，唔使手動允許', conditions: '目前未做；而家版本係 ad-hoc 簽署。', evidence: 'none' },
    { id: 'background-mode', category: 'settings', status: 'roadmap', title: '背景按需運行', situation: '唔想 App 長開食記憶體', input: '你開始嘅工作', output: '做完釋放模型記憶體', conditions: '永遠唔會自動繼續你暫停咗嘅工作。', evidence: 'none' },
    { id: 'ipad-iphone', category: 'settings', status: 'roadmap', title: 'iPad／iPhone 版', situation: '喺流動裝置用', input: '-', output: '-', conditions: '第二階段（V2）；而家只有 Apple Silicon Mac 版。', evidence: 'none' }
  ],
  notProvided: {
    title: '呢啲仲未提供',
    intro: '網站唔會暗示以下功能已存在。',
    status: '未提供',
    items: [
      { id: 'gimbal-control', title: '相機／gimbal 自動追蹤控制', note: 'Twilight 唔會控制相機或 gimbal；LazyCamman 提供嘅係講者提示，同切換 OBS 場景（實驗性，未連過真正嘅 OBS）。' },
      { id: 'mobile-background', title: '電話／iPad 背景運行', note: '而家係 Mac App；未提供手機背景偵測或遙控 B 機。' },
      { id: 'multicam-sync', title: '經真實多機拍攝驗收嘅自動同步與剪輯 XML', note: 'Timeline Sync 已有實驗性版本（見功能表），但未用真實多機拍攝驗收，匯出嘅 XML 亦未喺 Resolve 入面開過；驗收前唔好當已經可靠。' }
    ]
  }
};

// ---------------------------------------------------------------------------
// 0.9.1 (Build 76) wording. The catalog above describes the live 0.9.0 download.
// These patches are applied only when content.js says 0.9.1 is live (release091
// complete and ready), so the site never describes features the current
// download does not have. Source: round-2 lane reports 2026-12-07 (core2,
// syncaudio, firstcut2, overlap) and the round-2 integrator result. Nothing is
// promoted to Beta: every patched candidate feature stays experimental, with the
// untested parts written in 條件／限制.
// ---------------------------------------------------------------------------
function replaceOnce(text, from, to, id) {
  if (!text.includes(from)) throw new Error(`0.9.1 patch for ${id}: expected text not found: ${from.slice(0, 24)}`);
  return text.replace(from, to);
}

export const patch091 = {
  'ai-first-cut': (f, r) => ({
    ...f,
    conditions: `預設意思完整優先，嚴格長度係選項（目標 ±1 秒，句子唔會切開，做唔到會顯示警告）；可揀「按主題重排」或「保留原順序」；每段被刪內容都可以還原；唔會自動揀 B-roll。冇本機模型嗰陣用離線評分揀內容。${firstCutText('feature', r)} 逐字稿分段太粗（每段約 20 秒或以上）嗰陣，會先按標點同對齊時間切開，並修補切喺詞中間嘅邊界（喺真實訪談試過，切喺詞中間嘅位由 6 個減到 2 個，未去到零）。嚴格 ±1 秒用合成素材同 4 份分段正常嘅真實訪談試過；分段太粗嘅真實素材未重測。匯出嘅 XML 未喺 Resolve、Premiere 或 FCP 入面開過；介面未做實機點擊驗收。`
  }),
  'sync-audio-pick': f => ({
    ...f,
    status: 'experimental',
    title: '自動揀咪、音量平衡同降噪',
    situation: '同一段有幾支咪，想要清楚、音量接近嘅對白',
    input: '各支咪嘅獨立音軌（多聲道錄音機每個聲道都計）',
    output: 'FCP7 XML／OTIO 有一條自動揀每段最清楚收音嘅對白軌，另有一個處理過（音量平衡加輕度降噪）嘅對白 WAV 放喺 XML 旁邊；每支咪嘅獨立音軌靜音保留，可以逐段改揀邊支咪同開關降噪',
    conditions: '處理只喺匯出嘅對白 WAV，原始檔唔改：音量最多加 6 dB（唔會再推到 +12 dB），只降低過大聲嘅來源，太嘈嘅來源唔會硬推；輕度降噪喺合成素材令停頓嘅噪音減少約 5 dB。喺一個真實活動（6 個來源）試過：被揀收音之間嘅響度差由約 18 LU 減到約 9 LU，最安靜同最嘈嗰支主咪仍然偏低。未有人聽過成品，自然度未驗證；匯出嘅 XML 同每段音軌設定未喺 Resolve 試過，介面（開關同逐段揀咪）未喺螢幕上實測。匯出係同步渲染（約 16 分鐘時間線要 20 秒），一小時以上嘅多機未試；逐段音量開關暫時只可以經 API／MCP 用，介面未有。'
  }),
  'camman-switch-unknown': f => ({
    ...f,
    conditions: replaceOnce(f.conditions, '現場未有重疊講話偵測，後端冇把握嘅 1 秒窗口會標「未確定」', '現場重疊講話偵測係選用嘅實驗功能（預設關閉，見「兩人同時講偵測」）；後端冇把握嘅 1 秒窗口會標「未確定」', f.id)
  }),
  'camman-obs-switch': f => ({
    ...f,
    conditions: replaceOnce(f.conditions, '多人同時講嘅情況現場偵測唔到，除非後端標示為未確定。', '多人同時講：預設靠「未確定」切去全景；選用嘅兩人同時講偵測器預設關閉，準確度有限（見下面）。', f.id)
  }),
  'srt-vtt-exports': f => ({
    ...f,
    conditions: `${f.conditions} 0.9.1 起，SRT／VTT 會將 1 至 2 個字、慢到唔合理嘅碎片字幕合併，太短嘅字幕向後加長到最少約 0.5 秒（用一段真實 16 分鐘訪談重播，碎片字幕由 39 條減到 9 條）；JSON、CSV、時間碼 TXT 同編輯器唔變，所以 SRT 同 JSON 嘅字幕邊界可能唔同。`
  }),
  'agent-connect': f => ({
    ...f,
    input: '放咗喺 Applications 嘅 Twilight.app，同開住嘅 Twilight',
    conditions: '設定入面嘅「一鍵連接 AI Agent」掣一直顯示，撳落去會先開啟 Local API（唔使重開 App），再連接。用暫存 HOME 喺真正嘅 App 包入面測過 Claude Desktop、Cursor、Codex 設定嘅寫入同移除；開啟 Local API 嗰部分有單元測試，並用真實本機伺服器試過一次驗證連線；未喺運行中嘅 App 撳過個掣，亦未有真實 agent 載入過。Agent 叫工具要 Twilight 開住；Local API 未開，agent 會收到廣東話步驟。搬咗 App 位置要再連接一次，喺 App Translocation 位置會拒絕。另有 AI 粗剪、Timeline Sync、調色嘅 MCP 工具，只用合成素材測過。'
  })
};

// Features that only exist from 0.9.1. Placed right after the feature they extend.
export const added091 = [
  {
    after: 'camman-obs-switch',
    feature: {
      id: 'camman-overlap', category: 'camman', status: 'experimental', title: '兩人同時講偵測（選用）',
      situation: '兩個人搶住講，想切去全景', input: '已註冊講者同現場音訊；要自己喺 LazyCamman 設定打開，並下載 PyAnnote 分段模型（約 7 MB）',
      output: '偵測到兩人同時講嘅窗口當作未確定，按穩定模式切去全景',
      conditions: '預設關閉。準確度有限：喺兩個合成混音（真實錄音人聲疊埋）測試入面，偵測器單獨偵測到 3／12 同 4／8 個重疊片段，開咗之後誤切全景嘅次數亦會增加（每個乾淨分鐘多約 1 至 5 次），所以唔係淨贏，亦未必每次有用。從未喺真正嘅現場、OBS 或真人同時講嘢試過，延遲同現場負載未量度。偵測器連續出錯或者太慢會自動停用。',
      evidence: 'candidate'
    }
  }
];

// The catalog exactly as the live 0.9.0 download needs it (never patched).
export const features090 = catalog.features;

// Pure: the catalog as the 0.9.1 site shows it. `r` picks the First Cut variant.
export function applyRelease091(features, r = release091) {
  const patched = features.map(f => (patch091[f.id] ? patch091[f.id](f, r) : f));
  for (const { after, feature } of added091) {
    const index = patched.findIndex(f => f.id === after);
    if (index < 0) throw new Error(`0.9.1 added feature ${feature.id}: no feature ${after}`);
    patched.splice(index + 1, 0, feature);
  }
  return patched;
}
if (isNext) catalog.features = applyRelease091(catalog.features);

// ---------------------------------------------------------------------------
// 0.9.2 wording. Applied on top of the 0.9.1 catalog, only when content.js says
// 0.9.2 is live (release092 complete and ready). Source: round-3 lane reports
// 2026-12-07 (live-rec, sync-tracks, firstcut-ui, hints, incl. review fixes).
// Nothing is promoted to Beta; each new record says what was NOT tested.
// ---------------------------------------------------------------------------
export const patch092 = {
  'live-captions': f => ({
    ...f,
    output: '現場字幕及可複製文字；預設連原始錄音一齊存喺本機（見「即時字幕預設保存原始錄音」）',
    conditions: `${f.conditions} 0.9.2 起預設會保存原始錄音，開始畫面可以剔「只存文字（唔存錄音）」。`
  }),
  'live-session-archive': f => ({
    ...f,
    conditions: replaceOnce(f.conditions, '只保存字幕同 AI 提示嘅文字，唔保存原始錄音；可以喺「已保存即時字幕記錄」重開。', '字幕同 AI 提示嘅文字紀錄會保存，可以喺「已保存即時字幕記錄」重開。0.9.1 或之前唔保存原始錄音；0.9.2 起預設另外保存原始錄音（見「即時字幕預設保存原始錄音」），剔「只存文字」就唔存。', f.id)
  }),
  'firstcut-versions': f => ({
    ...f,
    conditions: `${f.conditions} 0.9.2 起可以用「打開舊粗剪」重開之前存低嘅粗剪（見下面）。`
  })
};

// Features that only exist from 0.9.2. Placed right after the feature they extend.
export const added092 = [
  {
    after: 'live-captions',
    feature: {
      id: 'live-recording', category: 'live', status: 'experimental', title: '即時字幕預設保存原始錄音',
      situation: '現場收音，事後想重聽或者重做字幕', input: '麥克風音訊；開始畫面可以剔「只存文字（唔存錄音）」',
      output: '本機原始錄音（16 kHz 單聲道 WAV，約 115MB 一粒鐘）、字幕同問答；開始之前畫面會寫明會儲存啲乜，錄音中同已儲存都會顯示位置',
      conditions: '預設保存；剔「只存文字」就唔存錄音。取消場次會連錄音一齊刪走；場次出錯就保留錄音。LazyCamman 嘅即時模式唔錄音。錄音冇自動清理，刪走歷史紀錄唔會刪錄音檔；如果另外開咗選用嘅時間紀錄，會有兩份本機音訊。用合成聲音同模擬引擎測過，未用真實麥克風、真實 Whisper 模型或打包後嘅 App 試過，介面未喺螢幕上睇過。',
      evidence: 'candidate'
    }
  },
  {
    after: 'sync-pending',
    feature: {
      id: 'sync-camera-grouping', category: 'sync', status: 'experimental', title: '按機位分組',
      situation: '同一部機分散喺幾個資料夾，或者一個資料夾有兩種機', input: '來源檔案嘅資料夾、機身序號同機種資訊，或者你經 Local API／MCP 指定嘅組名',
      output: '每個來源屬邊一組，同分組原因（匯出報告同待處理清單都會寫）；匯出嘅軌名跟組名',
      conditions: '預設以資料夾做一組；有機身序號嘅同一部機，分散喺幾個資料夾會合埋做一組；一個資料夾有兩種機會按機種拆開。冇序號又冇指定組名嘅同款機，唔會合併。指定組名暫時只可以經 Local API／MCP，介面未有。只用合成素材同模擬嘅 ffprobe 資料測過，機種同檔名規則係按公開命名習慣寫，未用真實 Sony、Canon、Panasonic、DJI、GoPro、Zoom、Tascam 檔案試過；匯出嘅 XML 未喺 Resolve 試過，介面未喺螢幕上睇過。',
      evidence: 'candidate'
    }
  },
  {
    after: 'firstcut-versions',
    feature: {
      id: 'firstcut-reopen', category: 'firstcut', status: 'experimental', title: '打開舊粗剪',
      situation: '之前剪過嘅粗剪，想再開返嚟睇或者繼續改', input: '之前存低嘅粗剪 project',
      output: '粗剪頁列出舊粗剪，撳「打開」就讀返已存結果同當時嘅設定（目標長度、模式、次序、節奏、必留、排除、講者畫面）；先睇大綱確認之後改保留或鎖定，唔會彈返去大綱，要返就撳「返回大綱」',
      conditions: '打開係讀返已存結果，唔會重新計算；未完成嘅版本會出「繼續」掣，而家嘅後端只會寫完成狀態，所以呢條路只做咗防護，未真正行過，亦唔係接返之前做到嗰度，而係重新生成一個新版本。大綱確認只記喺記憶體，重開 App 要再確認一次。只用合成資料測過狀態轉換同設定還原，未喺螢幕上試過，亦未同真實後端完整行過一次。',
      evidence: 'candidate'
    }
  }
];

// Pure: the catalog as the 0.9.2 site shows it (applied on the 0.9.1 catalog).
export function applyRelease092(features) {
  const patched = features.map(f => (patch092[f.id] ? patch092[f.id](f) : f));
  for (const { after, feature } of added092) {
    const index = patched.findIndex(f => f.id === after);
    if (index < 0) throw new Error(`0.9.2 added feature ${feature.id}: no feature ${after}`);
    patched.splice(index + 1, 0, feature);
  }
  return patched;
}
if (isNext092) catalog.features = applyRelease092(catalog.features);

// ---------------------------------------------------------------------------
// 0.10.0 wording. Applied on top of the 0.9.2 catalog, only when content.js says
// 0.10.0 is live. Names are the ones on the app's own screens. "Tried" means on
// one development Mac, with home-made clips, test recordings or a few real ones,
// by testers who had no part in building it. Nothing is promoted to Beta, and
// each record says what was NOT tried.
// ---------------------------------------------------------------------------
export const patch0100 = {
  'media-import': { title: '轉文字：錄音同影片，可以一次過幾個', conditions: '第一次要先下載模型。拖檔案入去就自動開始。完成唔代表文字準確，仍要覆核；聽得唔清嘅字會標黃。' },
  'public-url': { title: '貼連結下載', input: '支援嘅平台，而且條片容許匿名讀取', output: '影片、聲音或者字幕；落唔到會講原因同替代做法', conditions: '盡力而為：可用性受平台匿名政策、地區限制同頁面改動影響；唔會借用瀏覽器登入 cookies，落唔到請直接用原片。下載之前會問你有冇權用條片。' },
  'model-consensus': { title: '模型對比同「聽寫三次再比較」', input: '已下載嘅模型同一段錄音', conditions: '需要額外模型同多啲時間；幾個模型意見一致，亦唔代表一定正確。' },
  'speaker-labels': { input: '多人對話嘅錄音', conditions: '要喺設定開「自動標示邊個講嘢」。呢個係逐份稿分人，同「自動轉 Cam」認咗聲嘅講者係兩樣嘢。' },
  'natural-sentence-break': { conditions: '只改分段唔改字；斷句後仍要睇時間同意思。用 App 內置嘅 llama-server 同你下載咗嘅 AI 模型，唔使另外裝 LM Studio。' },
  'text-based-cut': {
    title: '用文字剪片（「文字剪輯」）', status: 'experimental', evidence: 'candidate', situation: '想刪走逐字稿某幾句，影片跟住剪',
    input: '「剪短」完成之後嘅對白清單', output: '先預覽移除效果，確認後出一個新版本，舊版本留返',
    conditions: '一次刪成句，唔可以刪半句；字幕文字唔會改。用測試素材喺畫面試過，未用真實項目驗收。'
  },
  'telegram-download': { title: 'Telegram 連結下載', input: 'Telegram 公開連結', conditions: '喺「貼連結下載」有自己一頁，唔會同其他下載互相干擾；未做完整實地驗收。' },
  'whatsapp-voice': {
    status: 'experimental', evidence: 'candidate', title: 'WhatsApp 語音自動轉文字',
    input: '你由 WhatsApp 匯出、放入指定資料夾嘅語音檔', output: '本機逐字稿',
    conditions: '喺「設定」嘅「進階」揀個資料夾，每次開 App 要再揀一次。淨係處理揀完之後新放入去、50MB 以下嘅檔。唔會讀你嘅 WhatsApp 對話，亦唔會幫你回覆。轉完嗰份稿個名會變咗一串英文數字，要睇內容認返邊段打邊段。好短嘅語音可能冇標點。用少量自製語音檔試過，未長期開住驗收。'
  },
  'queue-retry-history': { title: '排隊、取消、重試、歷史記錄', conditions: '喺「歷史記錄」見到唔等於已經完成，要睇每份嘅狀態。' },
  'dictionary-memory': { title: '學習你改過嘅字、匯入同匯出詞庫', input: '你改過嘅字幕，或者詞庫檔案', output: '本機詞庫，可以匯出備份', conditions: '可以自己開關學習。普通詞語同淨係改咗一個字嘅，要自己加入。' },
  'subtitle-style': { output: '預覽同印落影片嘅樣式', conditions: '要用你部 Mac 已經裝咗嘅字體。位置可以調離畫面底部幾遠，唔可以喺畫面上面隨意拖。SRT 同 TXT 唔會帶呢啲樣式。' },
  'srt-vtt-exports': { conditions: '唔同剪片軟件讀字幕檔會有少少出入；字體同樣式唔會帶過去。得 1、2 個字、停得太耐嘅碎片字幕會合併，太短嘅會加長到最少約 0.5 秒。JSON、CSV 同有時間嘅 TXT 唔會咁樣執，所以分段可能同 SRT 唔同。' },
  'json-csv-exports': { conditions: '俾程式或者試算表讀嘅文字資料，唔係剪片時間線。' },
  'ass-export': { conditions: '平時撳「匯出」嗰六種格式冇 ASS；匯出翻譯咗嘅字幕先有。' },
  'brand-safe-zone': { title: '品牌樣式同社交平台安全框', input: '儲存咗嘅樣式，同 9:16、1:1 或者 16:9 安全框' },
  'burned-mp4': { title: '印字幕上片（MP4）', conditions: '用 App 內置嘅 FFmpeg／libass；字幕已經印落畫面，唔可以再熄。出完請由頭到尾睇一次。' },
  'ai-insights': {
    title: '搵精華：總結、決定、跟進事項、YouTube 章節', output: '整理結果同原文依據；章節可以一撳複製',
    conditions: '要另外下載 AI 模型（按記憶體約 2.7GB、5.7GB 或者 16.6GB），喺本機行。AI 寫嘅唔等於原話，要返去原文核對，特別係負責人、日期同決定。'
  },
  'live-captions': {
    output: '現場字幕同可複製文字；預設連原始錄音一齊存喺本機（見「即時字幕預設保存原始錄音」）',
    conditions: '要咪高峰權限同即時字幕模型；延遲、收音同口音會影響結果。開始之前可以剔「只存文字（唔存錄音）」。App 中途閂咗，重開會攞返段錄音轉文字。未喺現場用真咪高峰驗收。'
  },
  'live-recording': {
    output: '本機原始錄音（16 kHz 單聲道 WAV，約 115MB 一粒鐘）、字幕同問答',
    conditions: '預設保存；剔「只存文字（唔存錄音）」就唔存。喺「之前嘅即時字幕」刪走一次記錄，字幕、問答同錄音會一齊搬去垃圾桶，清空垃圾桶先會真正刪除；另外轉咗文字嘅記錄要喺「歷史記錄」刪。自動轉 Cam 唔會錄音。未喺現場用真咪高峰驗收。'
  },
  'live-session-archive': { title: '之前嘅即時字幕', conditions: '可以搜尋、重播同匯出；刪走會搬去垃圾桶。0.9.1 或之前嘅記錄冇原始錄音。' },
  'live-light-qa': { title: '即場問 AI', conditions: '唔係無限制聊天；要先下載 AI 模型。記憶體唔夠會停用提示，字幕照行。答案唔會寫入字幕，唔保證準確或低延遲。' },
  'interview-coach': { title: '訪問教練', conditions: '要你自己撳「開始記錄答案」、「完成呢題」同轉題；AI 唔會自動跳題。「跟住可以問」只係建議。用測試錄音試過，未喺真訪問現場驗收。' },
  'camman-project-enroll': { title: '新增拍攝同逐位認聲', output: '本機講者名單同認聲狀態', conditions: '逐位認聲，中途唔好換人；聲音特徵加密存喺本機，唔會靠把聲推斷真人身份。' },
  'camman-switch-unknown': { title: '顯示邊個講緊同換人提示', input: '認咗聲嘅講者同現場聲音', output: '名稱、顏色、換人提示同「未確定」狀態', conditions: '示意動畫唔係辨認成績；收音同重疊講話要現場試。App 冇把握就會標「未確定」。現場延遲同出錯率未量度。' },
  'camman-obs-switch': {
    input: '認咗聲嘅講者，同每位對應嘅 OBS 畫面',
    conditions: '一定有緊急停止掣同全域快捷鍵（⌃⌥⌘Esc）即時停；預設「穩定」：切咗鏡最少留 3 秒，認唔到邊個講嘢要連續兩次先切去全景；可以鎖住鏡頭。OBS 錄緊影或者直播緊，預設唔會連接同切鏡，要自己剔「錄影或直播期間都容許自動轉 Cam（只限今次）」。用模擬 OBS 同錄音試過，未連過真正嘅 OBS、相機或者直播。多人同時講：預設靠「未確定」切去全景；選用嘅兩人同時講偵測器預設關閉，準確度有限（見下面）。'
  },
  'camman-overlap': { input: '認咗聲嘅講者同現場聲音；要自己喺「自動轉 Cam」嘅「進階」打開，並下載約 7 MB 嘅細工具' },
  'camman-key-macro': { title: '用快捷鍵控制其他切鏡軟件', input: '邊位講者接住講', output: '喺你揀嘅 App 撳嗰位講者嘅快捷鍵；可以另設全景快捷鍵', conditions: '預設關閉，需要輔助使用權限。App 會話你知撳咗，但睇唔到有冇真係切到；你轉去第二個 App 就會停。未用真實切鏡軟件驗收。' },
  'ai-first-cut': {
    title: '剪短', input: '影片或者錄音（會先轉文字），同目標片長',
    output: '可以喺 App 入面再改嘅短版；匯出影片（MP4）、FCP7 XML、OTIO，同同一條時間線嘅 SRT',
    conditions: '預設意思完整優先，句子唔會切開；節奏可以揀自然、緊湊或者「照我剪法」；剪走嘅每一句都可以加返；唔會自動揀 B-roll。開「叫 AI 幫手揀」要先下載 AI 模型，冇就用簡單方法（睇字句同講者分佈，唔係按意思理解），兩樣邊樣剪得好啲未有證明。XML 同 OTIO 用測試素材喺 DaVinci Resolve 21 開到，Premiere 同 Final Cut 未試；畫面裁切唔會自動套用。未用真實交片項目驗收。'
  },
  'firstcut-locks': { output: '跟住你規則嘅短版', conditions: '必留同目標長度有衝突時會提你，唔會靜靜雞刪走必留內容；你打嘅字句搵唔到對應段落都會提示。用測試素材喺畫面試過，未用真實項目驗收。' },
  'firstcut-versions': { conditions: '「只分析新素材」會保留你改過嘅剪接同鎖定；「用新素材再剪一版」會另開一版，舊版本可以切返去。用測試素材試過，未用真實項目驗收。' },
  'firstcut-reopen': { title: '打開之前剪過嘅', situation: '之前剪過嘅片，想再開返嚟睇或者繼續改', input: '之前剪過嘅項目', output: '「一鍵剪片」頁列出「之前剪過嘅」，撳「打開」就讀返已存結果同當時嘅設定', conditions: '打開係讀返已存結果，唔會重新計算。用測試素材喺畫面試過，未用真實項目驗收。' },
  'timeline-sync': {
    title: '多機同步', input: '多條影片同錄音（最多 64 個來源）',
    output: '可以再剪嘅時間線：FCP7 XML 同 OTIO；對唔到聲嘅會跟時間碼放或者自成一組，逐個標明',
    conditions: '用聲波對齊，並修正長錄音嘅時鐘漂移。合成測試（19 個來源、±50 ppm 漂移、一小時錄音）頭、中、尾誤差遠細過 1 格。XML 同 OTIO 用自製片喺 DaVinci Resolve 21 試過：25、29.97 同 23.976 格時間線都開到，位置同 App 一樣，冇片離線。Premiere 同 Final Cut 未試，真實多機拍攝未做完整驗收。'
  },
  'sync-pending': { title: '對唔到嘅片段', output: '對好聲嘅繼續；其餘標「請核對」或者「只係大概位置」，逐個可以試聽、打秒數或者排除', conditions: '永遠唔會靜靜雞丟棄或者當已同步；有未同步嘅檔，匯出掣會灰，要逐個處理，或者剔「今次略過未同步嘅來源」。分開錄嘅場面會變成另一組排喺主時間線後面，組同組之間嘅位置冇量度過。未用真實多機拍攝驗收。' },
  'sync-audio-pick': {
    output: 'FCP7 XML／OTIO 有一條自動揀每段最清楚收音嘅對白軌；可以另外匯出處理好嘅聲音（WAV）；每支咪嘅獨立音軌靜音保留',
    conditions: '處理只喺匯出嘅 WAV，原始檔唔改：音量最多加 6 dB，只降低過大聲嘅來源；降噪係輕度。每段可以自己揀邊支咪、開關降噪同平衡音量。喺一個真實活動（6 個來源）試過：被揀收音之間嘅響度差由約 18 LU 減到約 9 LU，最安靜同最嘈嗰支主咪仍然偏低。未有人由頭到尾聽過成品，自然度未驗證；一小時以上嘅多機未試。'
  },
  'sync-camera-grouping': { title: '自動分返每部機', input: '拖入去嘅檔案或者成個資料夾；亦可以自己改每條片係邊部機', output: '每部機一條軌，匯出嘅軌名跟機位名', conditions: '有機身序號嘅同一部機，分散喺幾個資料夾會合埋；一個資料夾有兩種機會按機種拆開；分錯可以喺畫面自己改。用自製嘅拍攝日同模擬機身資料試過，未用齊真實 Sony、Canon、Panasonic、DJI、GoPro、Zoom、Tascam 檔案試。' },
  'color-log709': { conditions: '用相機廠公佈嘅公式，並同 colour-science 對過；用自製片喺畫面試過預覽同匯出 LUT。未試過真實相機素材，LUT 亦未帶入 DaVinci 對過色。預覽接近匯出結果，唔係逐像素一樣。唔係完整調色軟件，最終顏色要喺你嘅剪片軟件確認。' },
  'color-basic-grade': { title: '基本調色，逐部機校', input: '每部機一條片', conditions: '只做基本調整；每部機分開記低，各自匯出 LUT。用自製片喺畫面試過，未用真實相機素材驗收。' },
  'color-xml-lut': { input: '任何 FCP7 XML（例如「多機同步」或者「剪短」匯出嘅）同相機類型', conditions: 'LUT 只包括相機轉換，唔包括你調嘅顏色；喺 XML 係註解，唔會自動套用，要喺剪片軟件載入 .cube；唔會改你嘅原檔。未喺 Resolve 入面開過。' },
  'local-api-shortcuts': { title: '接其他 app（Local API／捷徑）', input: '本機檔案同已授權嘅 app', conditions: 'App 要開住，並喺「設定」→「進階」→「接其他 app」自己開；只聽本機，token 唔可公開。捷徑要自己設定，唔係手機背景 App。' },
  'mcp-native': { title: 'MCP 工具，俾 AI 助手直接叫', situation: '俾本機 AI 助手直接叫 Twilight', input: 'AI 助手、本機檔案嘅完整位置，同開咗嘅「接其他 app」', output: '19 個工具：轉文字、讀匯出（TXT／SRT／VTT／JSON／CSV）、多機同步、剪短同調色', conditions: 'App 要開住；只連 127.0.0.1；唔接受網址；唔會跳過雙模型覆核。每個工具都用下載包入面嘅程式叫過一次，未用真正嘅 Claude、Codex App 由頭接到尾試過。多機同步、剪短同調色仲係實驗性。' },
  'models-hardware': { conditions: '第一次轉文字：16GB 記憶體或以下約 4GB，大過 16GB 約 9.8GB；AI 模型另外約 2.7 至 16.6GB。最低規格未喺第二部 Mac 驗證。' },
  'local-network-boundary': { input: '本機檔案，或者你自己貼嘅連結', conditions: '下載模型、貼連結下載，同你喺即時字幕自己撳「去 Google 搵」要連線；「本機轉文字」唔等於任何情況都完全無網絡。' },
  'model-picker': { output: '16GB 或以下建議較細嘅模型（Qwen3-ASR 0.6B）；大過 16GB 建議香港粵語模型（1.7B）。即時字幕用嘅 Whisper 模型，16GB 或以下要自己剔先下載', conditions: '喺開發 Mac 用全新資料夾試過：放檔案入去會先問「而家下載？」同寫明大細，撳「遲啲」檔案會等住。未喺細記憶體嘅 Mac 實測。之前已經揀過模型嘅唔會被改。' },
  'agent-connect': {
    title: '一撳接駁 AI 助手', input: '放咗喺「應用程式」而且開住嘅 Twilight', output: '先備份你嘅 AI 助手設定，再加入 twilight；Claude Desktop 另有 .mcpb 擴充',
    conditions: '喺「設定」→「進階」→「接其他 app」；撳落去會一齊開埋 Local API。AI 助手淨係讀到佢自己叫 Twilight 轉嘅字，同你剔咗俾佢讀嘅稿。用下載包入面嘅接駁程式喺假帳戶試過寫入 Claude Desktop、Claude Code 同 Codex 設定；設定檔讀唔到就唔會郁，會報錯。未用真正嘅 Claude、Codex App 由頭接到尾驗收。搬咗 App 位置要再連接一次。'
  },
  'portable-runtime': { conditions: '喺開發 Mac 用全新資料夾、淨係 App 建議嗰批模型，試過開 App、轉文字、六種匯出、多機同步同剪短。未喺第二部乾淨 Mac 試過，「仍要打開」流程亦未測。' }
};

const tried = feature => ({ status: 'experimental', evidence: 'candidate', ...feature });
export const added0100 = [
  { after: 'natural-sentence-break', feature: tried({
    id: 'script-align', category: 'editing', title: '有歌詞或者稿：逐句對時間', situation: '首歌或者讀稿已經有原文，唔使再聽寫',
    input: '影片或者錄音，加你貼嘅歌詞／稿', output: '用你原文嘅字幕，時間逐句對返把聲',
    conditions: '用幾首測試歌同讀稿試過。音樂大聲、和音或者唱得快嘅位，時間會唔準，要自己逐句核對。原文同首歌要你自己有權用。未用大量歌曲驗收。' }) },
  { after: 'json-csv-exports', feature: tried({
    id: 'document-convert', category: 'outputs', title: '變 Word、PDF 同劇本格式', situation: '字幕要變返文件，或者份稿要跟指定格式',
    input: '字幕檔、文字檔或者劇本', output: 'Word、PDF、TXT、SRT 或者 Excel 表',
    conditions: '喺「轉格式」頁。App 會估每句係場景、對白定旁白，估唔到會標「未能分類」等你自己揀。用測試稿試過，未用大量真實劇本驗收。' }) },
  { after: 'document-convert', feature: tried({
    id: 'my-style', category: 'outputs', title: '我嘅寫法', situation: '想字幕跟返你平時嘅用字同標點',
    input: '兩三份你寫過嘅劇本或者字幕檔', output: '匯出嘅字幕同文字檔用你平時嘅寫法，原話照留',
    conditions: 'JSON 同 CSV 一定照留原話。用測試稿試過，未用真實項目長期驗收。' }) },
  { after: 'ai-insights', feature: tried({
    id: 'highlight-reel', category: 'insights', title: '剪埋一齊：幾段精華變一條片', situation: '想由長訪問抽幾段做短片',
    input: '「搵精華」之後剔咗嘅片段', output: '一條有字幕嘅橫片或者直片；每段亦可以獨立出',
    conditions: '句子唔完整會提你，一撳就補完整句；駁位窿可以用底聲補。用測試素材喺畫面試過；補咗嘅底聲未有人用耳仔驗收，出街前請自己聽一次。' }) },
  { after: 'ai-first-cut', feature: tried({
    id: 'auto-cut', category: 'firstcut', title: '轉 Cam：邊個講嘢影邊個', situation: '幾部機影訪問或者 podcast，想快啲有初版',
    input: '每部機嘅片同錄音', output: '一條轉好鏡嘅片，每一刀都可以改；匯出影片、FCP7 XML 同字幕',
    conditions: '開始剪之前，會叫你核對邊個坐邊部機。XML 用測試素材喺 DaVinci Resolve 21 開到，Premiere 同 Final Cut 未試。未用真實交片項目驗收，交片前請由頭到尾睇一次。' }) },
  { after: 'auto-cut', feature: tried({
    id: 'vertical-face', category: 'firstcut', title: '橫片變直片，追蹤人臉', situation: '剪好嘅橫片想出 9:16', input: '剪好嘅片',
    output: '9:16 直片，畫面跟住你揀嗰塊面', conditions: '幾個人同框，要自己撳想跟嗰位。行得快或者塊面俾嘢遮住，可能會跟甩。用測試片試過，未用真實項目驗收。' }) },
  { after: 'vertical-face', feature: tried({
    id: 'cut-denoise', category: 'firstcut', title: '降噪：減環境聲', situation: '有冷氣聲或者街聲', input: '剪好嘅片', output: '「正常」收細冷氣聲同街聲；「勁」淨係留人聲',
    conditions: '揀「勁」連音樂都會冇。未有人用耳仔由頭到尾驗收，出街前請自己聽一次。' }) },
  { after: 'sync-pending', feature: tried({
    id: 'sync-timecode', category: 'sync', title: '冇聲片靠時間碼放', situation: '慢鏡、航拍或者冇收音嘅片，聲波對唔到', input: '條片入面嘅機身時間碼',
    output: '一律標黃「請核對」或者標紅「只係大概位置」；匯出嘅 XML 同 OTIO 都有記號',
    conditions: '好多相機出廠設定淨係錄影嗰陣先行時間碼（例如 Sony A7S III 嘅 Rec Run），咁拍嘅冇聲片只會有大概位置。想準啲，拍之前改用 Free Run，同其他機校好時間。用自製片試過，真機拍嘅冇聲片同慢鏡未試。' }) },
  { after: 'sync-timecode', feature: tried({
    id: 'sync-bridge', category: 'sync', title: '搵建議位置', situation: '錄音機中途停咗，或者條片同主機對唔到聲', input: '其他機嘅聲同時間碼',
    output: '推算出嚟嘅「建議位置」，可以試聽；你逐條或者成組確認先會入時間線',
    conditions: '淨係建議，一定要自己確認。當日有播歌或者循環音樂就唔會出建議，因為好易夾錯。用自製素材試過，真實拍攝未試。' }) }
];

const categories0100 = {
  import: { title: '轉文字同下載', summary: '本機檔案、貼連結下載、WhatsApp 語音、排隊同歷史記錄。' },
  editing: { summary: '改字、調時間、斷句、分講者、有稿對時間同用文字剪片。' },
  style: { summary: '字體顏色位置、品牌樣式、社交平台安全框、雙語同純譯文。', demo: { hook: '字幕樣式保持喺安全框入面。', steps: ['揀樣式', '對安全框', '出雙語／譯文'], output: '樣式預覽 · 字幕檔' } },
  outputs: { summary: 'TXT、SRT、VTT、JSON、CSV、ASS、印字幕上片，同變 Word、PDF。' },
  insights: { title: '搵精華', summary: '總結、決定、跟進事項、YouTube 章節，同將幾段精華剪埋一齊。' },
  live: { summary: '即時字幕、即場問 AI 同訪問教練。' },
  camman: { title: '自動轉 Cam', summary: '新增拍攝、逐位認聲、換人提示，同實驗性嘅 OBS 自動轉鏡頭。', demo: { hook: '先認聲，再睇邊個接住講。', steps: ['新增拍攝', '逐位認聲', '顯示換人'], output: '講者名 · 換人提示' } },
  firstcut: { title: '一鍵剪片', summary: '剪短、轉 Cam、直片同減環境聲；全部可以再改，再匯出影片或者時間線。', demo: { hook: '由幾部機嘅素材，到一條可以改嘅初版。', steps: ['拖入影片同錄音', '揀剪短或者轉 Cam', '覆核再匯出'], output: '影片 · XML 時間線 · SRT' } },
  sync: { title: '多機同步', summary: '用聲波對齊多部機同外錄；冇聲嘅片靠時間碼放，未確定嘅清楚標示。', demo: { hook: '多機多咪，用聲音對返齊。', steps: ['拖入所有機位', '聲波對齊', '核對標咗色嘅片'], output: 'FCP7 XML · OTIO 時間線' } },
  settings: { summary: '接其他 app、接 AI 助手、模型準備同連線邊界。', demo: { hook: '本機流程可以接去捷徑或者 AI 助手。', steps: ['開「接其他 app」', '接駁', '準備模型'], output: '本機工作 · 匯出文字' } }
};
const notProvided0100 = {
  'gimbal-control': { note: 'Twilight 唔會控制相機或 gimbal；「自動轉 Cam」提供嘅係講者提示，同切換 OBS 畫面（實驗性，未連過真正嘅 OBS）。' },
  'multicam-sync': { title: '經真實多機拍攝驗收嘅自動同步', note: '「多機同步」係實驗性：時間線用自製片喺 DaVinci Resolve 開到，但未用真實多機拍攝做完整驗收，Premiere 同 Final Cut 亦未試；驗收前唔好當已經可靠。' }
};

// Pure: the catalog as the 0.10.0 site shows it (applied on the 0.9.2 catalog).
export function applyRelease0100(features) {
  for (const id of Object.keys(patch0100)) if (!features.some(f => f.id === id)) throw new Error(`0.10.0 patch: no feature ${id}`);
  const patched = features.map(f => ({ ...f, ...patch0100[f.id] }));
  for (const { after, feature } of added0100) {
    const index = patched.findIndex(f => f.id === after);
    if (index < 0) throw new Error(`0.10.0 added feature ${feature.id}: no feature ${after}`);
    patched.splice(index + 1, 0, feature);
  }
  return patched;
}
if (isNext0100) {
  catalog.features = applyRelease0100(catalog.features);
  catalog.categories = catalog.categories.map(category => ({ ...category, ...categories0100[category.id] }));
  catalog.notProvided.intro = '下面呢幾樣，Twilight 而家做唔到。';
  catalog.notProvided.items = catalog.notProvided.items.map(item => ({ ...item, ...notProvided0100[item.id] }));
}

// The three features Yin insists on. Order matters: shown first everywhere.
export const core = [
  { id: 'camman', name: '自動轉 Cam', title: '邊個講，鏡頭就跟邊個。', body: '先逐位認聲，再按講者提示。直播可以接 OBS 自動轉鏡頭（實驗性），一定有緊急停止掣同全域快捷鍵；未連過真正嘅 OBS，現場未驗收。', features: ['camman-switch-unknown', 'camman-obs-switch'], guide: 'guides.html#lazycamman' },
  { id: 'firstcut', name: '剪短', title: '長訪問，變一條可以改嘅短片。', body: '講低目標長度就砌一版，剪走嘅每一句都可以加返。匯出影片、時間線同 SRT。實驗性：時間線用測試素材喺 DaVinci Resolve 開到，Premiere 同 Final Cut 未試。', features: ['ai-first-cut', 'firstcut-locks'], guide: 'guides.html#first-cut' },
  { id: 'sync', name: '多機同步', title: '多機多咪，用聲波對返齊。', body: '聲波對齊、修正漂移；冇聲嘅片靠時間碼放位。未確定嘅清楚標示，唔會扮已同步。實驗性：時間線用自製片喺 DaVinci Resolve 開到，Premiere 同 Final Cut 未試，真實多機拍攝未做完整驗收。', features: ['timeline-sync', 'sync-pending'], guide: 'guides.html#timeline-sync' }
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
