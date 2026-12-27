// Shared behaviour for every Twilight page: icons, theme toggle, mobile menu,
// and mounting the data-driven blocks (features, release, changelog, ...).
import { icons } from './assets/vendor/icons.js';
import { catalog, core, featureById } from './features.js';
import { wireDownloads } from './download-flow.js';
import { release, releaseIsLive, changelog, roadmap, knownIssues, mcpClients } from './content.js';
import { bakeText, badge, statusFilter, statusLegend, categorySections, notProvided, coreCards, releasePanel, changelogList, roadmapList, knownIssuesList, mcpTabs } from './render.js';

const root = document.documentElement;

export function icon(name, className = '') {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const attrs = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: `icon ${className}`.trim() };
  for (const [key, value] of Object.entries(attrs)) svg.setAttribute(key, value);
  for (const [tag, childAttrs] of icons[name] || icons.Circle) {
    const child = document.createElementNS(svg.namespaceURI, tag);
    for (const [key, value] of Object.entries(childAttrs)) child.setAttribute(key, value);
    svg.append(child);
  }
  return svg;
}
export function hydrateIcons(scope = document) {
  scope.querySelectorAll('i[data-icon]').forEach(el => el.replaceWith(icon(el.dataset.icon, el.className)));
}

function mount(name, html) {
  document.querySelectorAll(`[data-render="${name}"]`).forEach(el => { el.innerHTML = html; hydrateIcons(el); });
}

// Theme: system by default; toggle cycles system -> light -> dark.
const themeLabels = { system: '跟系統', light: '淺色', dark: '深色' };
function applyTheme(mode) {
  if (mode === 'light' || mode === 'dark') root.dataset.theme = mode; else delete root.dataset.theme;
  document.querySelectorAll('[data-theme-toggle]').forEach(button => {
    button.setAttribute('aria-label', `切換深淺色（而家：${themeLabels[mode]}）`);
    button.title = `深淺色：${themeLabels[mode]}`;
    button.replaceChildren(icon(mode === 'light' ? 'Sun' : mode === 'dark' ? 'Moon' : 'SunMoon'));
  });
  const dark = mode === 'dark' || (mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#11181a' : '#f6f8f6');
}
function currentTheme() {
  try { return localStorage.getItem('tw-theme') || 'system'; } catch { return 'system'; }
}

hydrateIcons();
applyTheme(currentTheme());
document.querySelectorAll('[data-theme-toggle]').forEach(button => button.addEventListener('click', () => {
  const order = ['system', 'light', 'dark'];
  const next = order[(order.indexOf(currentTheme()) + 1) % order.length];
  try { localStorage.setItem('tw-theme', next); } catch { /* private mode: theme just won't persist */ }
  applyTheme(next);
}));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(currentTheme()));

// Mobile menu
const menuButton = document.querySelector('.tw-menu-btn');
const siteNav = document.getElementById('site-nav');
if (menuButton && siteNav) {
  const setOpen = open => {
    siteNav.dataset.open = String(open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
    menuButton.replaceChildren(icon(open ? 'X' : 'Menu'));
  };
  menuButton.addEventListener('click', () => setOpen(siteNav.dataset.open !== 'true'));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && siteNav.dataset.open === 'true') { setOpen(false); menuButton.focus(); } });
  siteNav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
}

// Data-driven blocks
mount('core', coreCards(core, catalog));
mount('status-filter', statusFilter(catalog.features));
mount('status-legend', statusLegend());
mount('categories', categorySections(catalog, core));
mount('not-provided', notProvided(catalog));
mount('release', releasePanel(release));
if (releaseIsLive(release)) wireDownloads(release);
mount('changelog', changelogList(changelog));
mount('roadmap', roadmapList(roadmap));
mount('known-issues', knownIssuesList(knownIssues));
mount('mcp-tabs', mcpTabs(mcpClients, 'MCP client（0.9.0）'));
// Status / release text is baked into the HTML by tools/shell.mjs; re-render
// at runtime so a forgotten bake can never show stale text to a visitor.
document.querySelectorAll('[data-bake]').forEach(el => {
  try { el.textContent = bakeText(el.dataset.bake, catalog.features); } catch { /* keep baked text */ }
});
document.querySelectorAll('[data-status-of]').forEach(el => {
  const feature = featureById(el.dataset.statusOf);
  if (feature) el.outerHTML = badge(feature.status);
});

// Feature filter
const filter = document.querySelector('.tw-filter');
if (filter) {
  const empty = document.getElementById('filter-empty');
  const apply = value => {
    filter.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
    let visible = 0;
    document.querySelectorAll('.tw-feature').forEach(card => {
      const show = value === 'all' || card.dataset.status === value;
      card.hidden = !show; if (show) visible++;
    });
    document.querySelectorAll('.tw-cat').forEach(section => { section.hidden = !section.querySelector('.tw-feature:not([hidden])'); });
    if (empty) empty.hidden = visible > 0;
    const live = document.getElementById('filter-status');
    if (live) live.textContent = `顯示 ${visible} 項功能`;
  };
  filter.addEventListener('click', event => { const b = event.target.closest('button[data-filter]'); if (b) apply(b.dataset.filter); });
  const initial = new URLSearchParams(location.search).get('status');
  if (initial && filter.querySelector(`[data-filter="${CSS.escape(initial)}"]`)) apply(initial);
}

// Tabs (MCP clients) with arrow-key support
document.querySelectorAll('.tw-tabs').forEach(list => {
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = tab => tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      const map = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 };
      if (!(e.key in map)) return;
      e.preventDefault(); tabs[map[e.key]].focus(); select(tabs[map[e.key]]);
    });
  });
});

// Copy buttons
document.addEventListener('click', async event => {
  const button = event.target.closest('[data-copy]');
  if (!button) return;
  const code = button.parentElement.querySelector('code, pre');
  try { await navigator.clipboard.writeText(code.textContent); button.textContent = '已複製'; }
  catch { button.textContent = '請手動複製'; }
  setTimeout(() => { button.textContent = '複製'; }, 1800);
});

// Guides TOC: mark the section in view
const tocLinks = [...document.querySelectorAll('.tw-toc a[href^="#"]')];
if (tocLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(tocLinks.map(a => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      tocLinks.forEach(a => a.removeAttribute('aria-current'));
      byId.get(entry.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
}

// Screenshot dialog (home)
const dialog = document.getElementById('screenshot-dialog');
const openShot = document.getElementById('open-screenshot');
if (dialog && openShot) {
  openShot.addEventListener('click', () => dialog.showModal());
  document.getElementById('close-screenshot')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}
