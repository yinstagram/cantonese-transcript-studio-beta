// Site map authority: header navigation, footer groups and page metadata.
// `node tools/shell.mjs` writes the header/footer into every page; tests check
// that every page matches what this file says.
export const pages = [
  { file: 'index.html', title: 'Twilight · Mac 上嘅廣東話影音工作室', description: 'Twilight（前稱 Cantonese Transcript Studio）：喺你部 Apple Silicon Mac 本機轉錄廣東話、編輯字幕、LazyCamman 講者提示，同 AI First Cut、Timeline Sync 等交剪功能。每項功能都標明狀態。' },
  { file: 'features.html', title: '功能 · Twilight', description: 'Twilight 全部功能同誠實狀態：已可用 Beta、實驗性、開發中、路線圖。' },
  { file: 'download.html', title: '下載 · Twilight', description: '下載 Twilight Beta：系統要求、SHA-256、安裝同「仍要打開」步驟、更新、解除安裝同 MCP 包。' },
  { file: 'install.html', title: '喺 Mac 安裝 Twilight · 動畫教學', description: '由下載 ZIP、核對檔案、拖入「應用程式」，到喺「私隱與保安」只批准 Twilight 同下載語音模型，逐步跟住動畫做。' },
  { file: 'guides.html', title: '使用指南 · Twilight', description: 'Twilight 使用指南：第一次轉錄、字幕同匯出、Timeline Sync、AI First Cut、LazyCamman、調色、即時字幕、下載器、MCP 同疑難排解。' },
  { file: 'roadmap.html', title: '路線圖同已知問題 · Twilight', description: 'Twilight 路線圖、已知問題同真實項目驗收紀錄。' },
  { file: 'changelog.html', title: '更新紀錄 · Twilight', description: 'Twilight 每個 Build 改咗乜：Build 44、55、74 同 0.9.0。' },
  { file: 'privacy.html', title: '私隱 · Twilight', description: 'Twilight 點樣處理你嘅素材：本機處理，邊啲情況會連網。' },
  { file: 'licenses.html', title: '模型授權同鳴謝 · Twilight', description: 'Twilight 用到嘅模型、runtime 同開源項目授權。' },
  { file: 'faq.html', title: '常見問題 · Twilight', description: 'Twilight 常見問題：系統要求、私隱、安裝、準確度、回報問題。' }
];

export const nav = [
  { href: 'features.html', label: '功能' },
  { href: 'guides.html', label: '指南' },
  { href: 'roadmap.html', label: '路線圖' },
  { href: 'changelog.html', label: '更新紀錄' },
  { href: 'faq.html', label: 'FAQ' }
];
export const navCta = { href: 'download.html', label: '下載' };

export const footerGroups = [
  { title: '產品', links: [['features.html', '功能'], ['download.html', '下載'], ['changelog.html', '更新紀錄'], ['roadmap.html', '路線圖同已知問題']] },
  { title: '支援', links: [['guides.html', '使用指南'], ['faq.html', '常見問題'], ['https://github.com/yinstagram/cantonese-transcript-studio-beta/issues', '回報問題（GitHub Issues）']] },
  { title: '關於', links: [['privacy.html', '私隱'], ['licenses.html', '模型授權同鳴謝'], ['https://github.com/yinstagram/cantonese-transcript-studio-beta', 'GitHub']] }
];
