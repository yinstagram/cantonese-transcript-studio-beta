// Writes the shared header and footer into every page between the
// <!-- shell:header --> / <!-- shell:footer --> markers, and bakes every
// data-bake="..." element (feature status / release-dependent text) from
// features.js and content.js. No build step is needed to serve the site; run
// this after editing nav.js, features.js statuses or content.js release.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { pages, nav, navCta, footerGroups } from '../nav.js';
import { bakeText, esc } from '../render.js';
import { catalog } from '../features.js';

const bakeRe = /(<(span|p|strong|em|h3|li|code)\b[^>]*?\sdata-bake="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g;
export function bake(html, features = catalog.features) {
  return html.replace(bakeRe, (_, open, tag, key, inner, close) => `${open}${esc(bakeText(key, features))}${close}`);
}
export function bakeKeys(html) {
  return [...html.matchAll(bakeRe)].map(m => ({ key: m[3], inner: m[4] }));
}

const mark = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="14" fill="currentColor" opacity=".08"/><path d="M15 27v10M23 20v24M31 28v8M39 17v30M47 24v16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="5"/></svg>`;

export function header(file) {
  const current = href => (href === file ? ' aria-current="page"' : '');
  const links = nav.map(item => `<li><a href="${item.href}"${current(item.href)}>${item.label}</a></li>`).join('');
  return `<a class="tw-skip" href="#main">跳到內容</a>
  <header class="tw-header">
    <div class="tw-wrap tw-header-inner">
      <a class="tw-brand" href="index.html"${file === 'index.html' ? ' aria-current="page"' : ''}><span style="color:var(--tw-accent)">${mark}</span>Twilight<small>前稱 CTS</small></a>
      <button type="button" class="tw-icon-btn tw-menu-btn" aria-expanded="false" aria-controls="site-nav" aria-label="開啟選單"><i data-icon="Menu"></i></button>
      <nav class="tw-nav" id="site-nav" aria-label="主要導覽">
        <ul>${links}</ul>
        <a class="tw-nav-cta" href="${navCta.href}"${current(navCta.href)}><i data-icon="Download"></i>${navCta.label}</a>
        <button type="button" class="tw-icon-btn tw-theme" data-theme-toggle aria-label="切換深淺色（而家跟系統）" title="切換深淺色"><i data-icon="SunMoon"></i></button>
      </nav>
    </div>
  </header>`;
}

export function footer() {
  const groups = footerGroups.map(group => `<div><h2>${group.title}</h2><ul>${group.links.map(([href, label]) => {
    const external = href.startsWith('http');
    return `<li><a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a></li>`;
  }).join('')}</ul></div>`).join('');
  return `<footer class="tw-footer">
    <div class="tw-wrap tw-footer-grid">
      <div class="tw-footer-about"><a class="tw-brand" href="index.html"><span style="color:var(--tw-accent)">${mark}</span>Twilight</a><p>前稱 Cantonese Transcript Studio。為廣東話創作而做，喺你部 Mac 本機處理。</p></div>
      ${groups}
    </div>
  </footer>`;
}

function replaceBetween(html, name, inner) {
  const re = new RegExp(`(<!-- shell:${name} -->)[\\s\\S]*?(<!-- /shell:${name} -->)`);
  if (!re.test(html)) throw new Error(`missing shell:${name} marker`);
  return html.replace(re, `$1\n  ${inner}\n  $2`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const page of pages) {
    let html = await readFile(page.file, 'utf8');
    html = replaceBetween(html, 'header', header(page.file));
    html = replaceBetween(html, 'footer', footer());
    html = bake(html);
    await writeFile(page.file, html);
    console.log('shell →', page.file);
  }
}
