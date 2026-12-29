// Pure HTML-string renderers. No DOM access, so node tests can check the exact
// output that site.js puts on the page. Every value is escaped.
import { statuses, statusOrder, featuresByCategory, featureById } from './features.js';
import { PLACEHOLDER, releaseIsLive, releaseText } from './content.js';

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

export function badge(status) {
  const info = statuses[status];
  if (!info) throw new Error(`unknown status: ${status}`);
  return `<span class="tw-badge" data-status="${status}">${esc(info.label)}</span>`;
}

const fieldLabels = { situation: '適合咩情況', input: '輸入', output: '輸出', conditions: '條件／限制' };

export function featureCard(feature, coreIds = new Set()) {
  const fields = Object.entries(fieldLabels)
    .filter(([key]) => feature[key] && feature[key] !== '-')
    .map(([key, label]) => `<div><dt>${label}</dt><dd>${esc(feature[key])}</dd></div>`).join('');
  return `<article class="tw-feature" id="f-${esc(feature.id)}" data-status="${feature.status}" data-core="${coreIds.has(feature.id)}">
  <header><h4>${esc(feature.title)}</h4>${badge(feature.status)}</header>
  <dl>${fields}</dl>
</article>`;
}

export function statusFilter(features) {
  const counts = Object.fromEntries(statusOrder.map(s => [s, features.filter(f => f.status === s).length]));
  const buttons = [`<button type="button" data-filter="all" aria-pressed="true">全部 <span>${features.length}</span></button>`]
    .concat(statusOrder.map(s => `<button type="button" data-filter="${s}" aria-pressed="false">${esc(statuses[s].label)} <span>${counts[s]}</span></button>`));
  return `<div class="tw-filter" role="group" aria-label="按狀態篩選">${buttons.join('')}</div>`;
}

export function statusLegend() {
  return `<div class="tw-legend">${statusOrder.map(s => `<div>${badge(s)}<span>${esc(statuses[s].note)}</span></div>`).join('')}</div>`;
}

export function categorySections(catalog, core) {
  const coreIds = new Set(core.flatMap(item => item.features));
  return catalog.categories.map(category => {
    const items = featuresByCategory(category.id, catalog.features);
    return `<section class="tw-cat" id="cat-${esc(category.id)}" aria-labelledby="cat-${esc(category.id)}-title">
  <div class="tw-cat-head"><h3 class="tw-h3" id="cat-${esc(category.id)}-title">${esc(category.title)}</h3><span class="tw-muted">${items.length} 項</span><p>${esc(category.summary)}</p></div>
  <div class="tw-feature-grid">${items.map(f => featureCard(f, coreIds)).join('')}</div>
</section>`;
  }).join('');
}

export function notProvided(catalog) {
  const np = catalog.notProvided;
  return `<aside class="tw-notprovided" aria-labelledby="np-title"><h3 class="tw-h3" id="np-title">${esc(np.title)}</h3><p class="tw-muted">${esc(np.intro)}</p><ul>${np.items.map(item => `<li><strong>${esc(item.title)}</strong><p>${esc(item.note)}</p></li>`).join('')}</ul></aside>`;
}

// Home: LazyCamman large tile with the real tutorial poster, the other two with
// a small schematic (labelled as a schematic, not a product screenshot).
export function coreCards(core, catalog) {
  return core.map((item, index) => {
    const badges = [...new Set(item.features.map(id => featureById(id, catalog.features).status))].map(badge).join('');
    let media = '';
    if (item.id === 'camman') media = `<figure class="tw-core-media"><img src="assets/lazycamman-tutorial-short-poster.jpg" width="1920" height="1080" loading="lazy" alt="自動轉 Cam（舊名 LazyCamman）教學動畫截圖：四位講者對應四個顏色格位"></figure>`;
    if (item.id === 'firstcut') media = `<div class="tw-diagram" role="img" aria-label="示意圖：原片入面揀出要留嘅段落"><div class="tw-diagram-row"><span>原片</span><span class="tw-diagram-track"><i style="left:0;width:18%"></i><i class="cut" style="left:20%;width:14%"></i><i style="left:36%;width:22%"></i><i class="cut" style="left:60%;width:12%"></i><i style="left:74%;width:26%"></i></span></div><div class="tw-diagram-row"><span>粗剪</span><span class="tw-diagram-track"><i style="left:0;width:18%"></i><i style="left:19%;width:22%"></i><i style="left:42%;width:26%"></i></span></div></div>`;
    if (item.id === 'sync') media = `<div class="tw-diagram" role="img" aria-label="示意圖：三條音軌對齊，其中一條待確認"><div class="tw-diagram-row"><span>A 機</span><span class="tw-diagram-track"><i style="left:8%;width:70%"></i></span></div><div class="tw-diagram-row"><span>外錄</span><span class="tw-diagram-track"><i style="left:8%;width:84%"></i></span></div><div class="tw-diagram-row"><span>B 機</span><span class="tw-diagram-track"><i class="pending" style="left:30%;width:40%"></i></span></div></div>`;
    return `<article class="tw-core-card" id="core-${item.id}">
  ${media}
  <p class="tw-core-name">${esc(item.name)} <span class="tw-core-badges">${badges}</span></p>
  <h3>${esc(item.title)}</h3>
  <p>${esc(item.body)}</p>
  <a class="tw-arrow-link" href="${esc(item.guide)}">睇 ${esc(item.name)} 指南 <i data-icon="ArrowRight"></i></a>
</article>`;
  }).join('');
}

const shown = value => (value && !String(value).includes(PLACEHOLDER) ? value : '發佈時公佈');

export function releasePanel(release) {
  const ready = releaseIsLive(release);
  const title = `Twilight ${esc(release.version)}（Build ${esc(release.build)}）`;
  const action = ready
    ? `<a class="tw-btn tw-btn-primary" href="${esc(release.url)}" data-release-download><i data-icon="Download"></i>下載 ${esc(release.version)}</a>`
    : `<span class="tw-btn" aria-disabled="true" role="link"><i data-icon="Clock3"></i>準備中</span>`;
  return `<div class="tw-panel tw-panel-accent" data-release-ready="${ready}">
  <div class="tw-stack"><p class="tw-kicker">${ready ? '最新版本' : '下一個版本'}</p><h2 class="tw-h2">${title}</h2>
  <p class="tw-muted">${ready ? '可攜式 Beta：解壓後拖入 Applications。' : '可攜式 Beta 準備緊。檔案、大小同 SHA-256 會喺發佈時公佈；之前請唔好用來歷不明嘅檔案。'}</p></div>
  <div class="tw-stack">${action}${ready ? `<p class="tw-muted">撳下載後會自動去安裝教學。</p><a class="tw-arrow-link" href="install.html"><i data-icon="Play"></i>先睇安裝動畫</a>` : ''}</div>
  <dl class="tw-spec">
    <dt>系統</dt><dd>macOS ${esc(release.minMacOS)} 或以上</dd>
    <dt>晶片</dt><dd>${esc(release.arch)}</dd>
    <dt>記憶體</dt><dd>${esc(release.memory)}</dd>
    <dt>空間</dt><dd>${esc(release.disk)}</dd>
    <dt>檔案</dt><dd>${esc(shown(release.fileName))}</dd>
    <dt>大小</dt><dd>${esc(shown(release.sizeLabel))}</dd>
    <dt>發佈日期</dt><dd>${esc(shown(release.date))}</dd>
    <dt>簽署</dt><dd>${esc(release.signing)}</dd>
  </dl>
  <div class="tw-stack"><p><strong>SHA-256</strong></p><p class="tw-hash">${esc(shown(release.sha256))}</p>${ready ? `<p><a class="tw-link" href="${esc(release.shaUrl)}" data-release-sha>下載 .sha256 檔案</a></p>` : ''}</div>
  ${ready && release.mcp ? `<div class="tw-stack" data-release-mcp><p><strong>Claude Desktop 擴充（.mcpb）</strong></p><p class="tw-muted">${esc(release.mcp.note)}</p><p><a class="tw-link" href="${esc(release.mcp.url)}">下載 Twilight-${esc(release.version)}.mcpb</a></p><p class="tw-hash">${esc(release.mcp.sha256)}</p></div>` : ''}
</div>`;
}

export function changelogList(changelog) {
  return changelog.map(entry => `<li class="tw-release-entry" id="build-${esc(entry.build)}">
  <div class="tw-release-meta"><strong>${esc(entry.version)}</strong><span>Build ${esc(entry.build)}</span><span>${esc(entry.upcoming ? '準備中' : entry.date)}</span>${entry.upcoming ? badge('dev') : ''}</div>
  <div class="tw-stack"><h3 class="tw-h3">${esc(entry.title)}</h3><p class="tw-muted">${esc(entry.summary)}</p><ul>${entry.items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>${entry.sha256 ? `<p class="tw-muted">SHA-256</p><p class="tw-hash">${esc(entry.sha256)}</p>` : ''}</div>
</li>`).join('');
}

const stateLabel = { now: '而家做緊', next: '下一步', later: '之後' };
export function roadmapList(roadmap) {
  return roadmap.map(item => `<li data-state="${item.state}"><span class="tw-phase-state">${esc(stateLabel[item.state])}</span><strong>${esc(item.phase)}</strong><p class="tw-muted">${esc(item.body)}</p></li>`).join('');
}

export function knownIssuesList(issues) {
  return issues.map(item => `<div><strong>${esc(item.title)}</strong><p>${esc(item.body)}</p></div>`).join('');
}

function mcpInstruction(client) {
  if (client.kind === 'command') return `喺 ${esc(client.where)} 執行：`;
  if (client.kind === 'toml') return `加入 <code>${esc(client.where)}</code> 檔尾，然後重開 ${esc(client.name)}：`;
  return `加入 <code>${esc(client.where)}</code>（已有其他 server 就放入同一個 mcpServers 入面），然後重開 ${esc(client.name)}：`;
}

export function mcpTabs(clients, label = 'MCP client') {
  const tabs = clients.map((client, index) => `<button type="button" role="tab" id="mcp-tab-${client.id}" aria-controls="mcp-panel-${client.id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${esc(client.name)}</button>`).join('');
  const panels = clients.map((client, index) => `<div class="tw-tabpanel" role="tabpanel" id="mcp-panel-${client.id}" aria-labelledby="mcp-tab-${client.id}"${index === 0 ? '' : ' hidden'}>
  <p class="tw-muted">${mcpInstruction(client)}</p>
  <div class="tw-copy-wrap"><pre class="tw-code"><code>${esc(client.snippet)}</code></pre><button type="button" class="tw-copy" data-copy>複製</button></div>
</div>`).join('');
  return `<div class="tw-tabs" role="tablist" aria-label="${esc(label)}">${tabs}</div>${panels}`;
}

// Text that depends on feature status or release state. One function so the
// static bake (tools/shell.mjs) and the runtime (site.js) can never disagree.
//   status:<featureId>  status label, e.g. 開發中
//   flow:<featureId>    intro line for a guide: design flow until it ships,
//                       or the experimental caveat once it is built
//   release:<key>       releaseText(key)
export function bakeText(key, features) {
  const [kind, id] = key.split(':');
  if (kind === 'release') return releaseText(id);
  const feature = featureById(id, features);
  if (!feature) throw new Error(`unknown feature in bake key: ${key}`);
  if (kind === 'status') return statuses[feature.status].label;
  if (kind === 'flow') {
    if (['dev', 'roadmap'].includes(feature.status)) return `未發佈（${statuses[feature.status].label}）。以下係設計流程，發佈之後以 App 為準：`;
    if (feature.status === 'experimental') return '實驗性：功能已經做咗，但未用真實素材完整驗收。步驟：';
    return `${statuses[feature.status].label}。步驟：`;
  }
  throw new Error(`unknown bake key: ${key}`);
}
