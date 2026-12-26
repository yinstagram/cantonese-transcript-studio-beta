import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { pages, nav, navCta, footerGroups } from '../nav.js';
import { header, footer } from '../tools/shell.mjs';
import { catalog } from '../features.js';
import { links } from '../content.js';

const read = file => readFile(file, 'utf8');
const between = (html, name) => html.match(new RegExp(`<!-- shell:${name} -->([\\s\\S]*?)<!-- /shell:${name} -->`))?.[1].trim();

test('every page carries the exact shared header and footer from nav.js', async () => {
  for (const page of pages) {
    const html = await read(page.file);
    assert.equal(between(html, 'header'), header(page.file).trim(), `${page.file} header is stale; run node tools/shell.mjs`);
    assert.equal(between(html, 'footer'), footer().trim(), `${page.file} footer is stale; run node tools/shell.mjs`);
    const current = html.match(/aria-current="page"/g) || [];
    const inNav = page.file === 'index.html' || page.file === navCta.href || nav.some(item => item.href === page.file);
    assert.equal(current.length, inNav ? 1 : 0, `${page.file} marks the current nav item`);
  }
});

test('every page has complete, page-specific SEO and social metadata', async () => {
  const titles = new Set();
  for (const page of pages) {
    const html = await read(page.file);
    assert.match(html, /^<!doctype html>\n<html lang="zh-HK">/, page.file);
    assert.ok(html.includes(`<title>${page.title}</title>`), `${page.file} title`);
    assert.match(page.title, /Twilight/);
    assert.ok(!titles.has(page.title), 'titles are unique'); titles.add(page.title);
    assert.ok(page.description.length >= 20 && page.description.length <= 160, `${page.file} description length`);
    assert.ok(html.includes(`<meta name="description" content="${page.description}">`), `${page.file} description`);
    const url = links.site + (page.file === 'index.html' ? '' : page.file);
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`), `${page.file} canonical`);
    assert.ok(html.includes(`<meta property="og:url" content="${url}">`), `${page.file} og:url`);
    assert.ok(html.includes('<meta property="og:image" content="https://yinstagram.github.io/cantonese-transcript-studio-beta/assets/twilight-share.png">'));
    assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
    assert.ok(html.includes('<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">'));
    assert.ok(html.includes('<meta name="viewport" content="width=device-width, initial-scale=1">'));
    assert.ok(html.includes('<link rel="stylesheet" href="site.css">'));
    assert.ok(html.includes('<script type="module" src="site.js"></script>'));
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${page.file} has one h1`);
    assert.ok(html.includes('<main id="main">'), `${page.file} skip target`);
  }
  const share = await stat('assets/twilight-share.png');
  assert.ok(share.size > 20000);
});

test('a page runs only the scripts of this site, and sends nothing anywhere', async () => {
  const policies = new Set();
  for (const page of pages) {
    const html = await read(page.file);
    const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
    assert.ok(policy, `${page.file} has no policy`);
    assert.ok(policy.index < html.indexOf('<script'), `${page.file}: the policy stands before the first script`);
    policies.add(policy[1]);
    const rules = new Map(policy[1].split('; ').map(rule => [rule.split(' ')[0], rule.split(' ').slice(1)]));
    assert.deepEqual(rules.get('default-src'), ["'none'"]);
    for (const name of ['base-uri', 'form-action']) assert.deepEqual(rules.get(name), ["'none'"]);
    for (const [name, allowed] of rules) for (const source of allowed) assert.doesNotMatch(source, /^https?:|\*/, `${page.file} ${name} ${source}`);
    assert.ok(!rules.get('script-src').some(source => /unsafe/.test(source)), `${page.file} script-src`);
    // The one short script inside the page (it sets light or dark before anything is drawn) is named by what it says.
    for (const [, attributes, code] of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (attributes.includes('application/ld+json')) continue;
      const hash = `'sha256-${createHash('sha256').update(code).digest('base64')}'`;
      assert.ok(rules.get('script-src').includes(hash), `${page.file}: a script in the page the policy would stop`);
    }
    assert.doesNotMatch(html, /\son[a-z]+="|javascript:/i, `${page.file}: written-in handlers do not run under the policy`);
  }
  assert.equal(policies.size, 1, 'one policy for every page');
});

test('internal links and anchors resolve; external links are safe', async () => {
  const files = new Set(pages.map(page => page.file));
  const ids = new Map();
  for (const page of pages) ids.set(page.file, new Set([...(await read(page.file)).matchAll(/\sid="([^"]+)"/g)].map(m => m[1])));
  // Anchors that JS renders at runtime (feature cards, categories).
  for (const c of catalog.categories) ids.get('features.html').add(`cat-${c.id}`);
  for (const f of catalog.features) ids.get('features.html').add(`f-${f.id}`);
  for (const page of pages) {
    const html = await read(page.file);
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (/^https?:/.test(href)) continue;
      if (href.startsWith('mailto:')) assert.fail(`${page.file}: no invented email links (${href})`);
      const [file, hash] = href.startsWith('#') ? [page.file, href.slice(1)] : href.split('#');
      if (!file.endsWith('.html')) { await stat(file); continue; }
      assert.ok(files.has(file), `${page.file} links to missing page ${file}`);
      if (hash) assert.ok(ids.get(file).has(hash), `${page.file} links to missing anchor ${file}#${hash}`);
    }
    for (const [tag] of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener noreferrer"/, `${page.file}: ${tag}`);
    for (const [, src] of html.matchAll(/\s(?:src|poster)="([^"]+)"/g)) if (!/^https?:/.test(src)) await stat(src);
  }
  assert.equal(links.issues, 'https://github.com/yinstagram/cantonese-transcript-studio-beta/issues');
  assert.ok(footerGroups.some(group => group.links.some(([href]) => href === links.issues)), 'feedback goes to GitHub Issues');
  assert.ok([...nav, navCta].every(item => files.has(item.href)));
});

test('images carry alt text, buttons have names, and status hooks name real features', async () => {
  const known = new Set(catalog.features.map(f => f.id));
  for (const page of pages) {
    const html = await read(page.file);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(img, /\salt="[^"]+"/, `${page.file}: ${img}`);
      assert.match(img, /\swidth="\d+"/, `${page.file}: width for CLS`);
      assert.match(img, /\sheight="\d+"/, `${page.file}: height for CLS`);
    }
    for (const [button, inner] of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
      const named = /aria-label="[^"]+"/.test(button) || inner.replace(/<[^>]+>/g, '').trim().length > 0;
      assert.ok(named, `${page.file}: unnamed button ${button}`);
    }
    for (const [, id] of html.matchAll(/data-status-of="([^"]+)"/g)) assert.ok(known.has(id), `${page.file}: unknown feature ${id}`);
    assert.ok(!html.includes('style="color:#'), `${page.file}: no hard-coded inline colours (dark mode)`);
  }
});

test('stylesheet ships dark mode, reduced motion, focus and responsive rules', async () => {
  const css = await read('site.css');
  assert.match(css, /@media \(prefers-color-scheme: dark\)/);
  assert.match(css, /:root\[data-theme="dark"\]/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 960px\)/);
  assert.match(css, /\.tw-tabpanel\[hidden\]/, 'hidden tab panels stay hidden despite display:grid');
  assert.doesNotMatch(css, /border-left:\s*[2-9]px/, 'no side-stripe accents');
  assert.doesNotMatch(css, /background-clip:\s*text/, 'no gradient text');
});

// WCAG AA contrast for the token pairs actually used for text.
function luminance(hex) {
  const [r, g, b] = hex.match(/[0-9a-f]{2}/gi).map(h => parseInt(h, 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
function tokens(block) { return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]])); }

test('text colour tokens meet WCAG AA in light and dark themes', async () => {
  const css = await read('site.css');
  const light = tokens(css.match(/:root \{([\s\S]*?)\n\}/)[1]);
  const dark = tokens(css.match(/:root\[data-theme="dark"\] \{([\s\S]*?)\n\}/)[1]);
  for (const [name, t] of [['light', light], ['dark', dark]]) {
    const pairs = [
      ['tw-ink', 'tw-bg'], ['tw-ink', 'tw-surface'], ['tw-muted', 'tw-bg'], ['tw-muted', 'tw-surface'], ['tw-muted', 'tw-surface-2'],
      ['tw-accent', 'tw-bg'], ['tw-accent', 'tw-surface'], ['tw-accent-ink', 'tw-accent'],
      ['st-beta-fg', 'st-beta-bg'], ['st-experimental-fg', 'st-experimental-bg'], ['st-dev-fg', 'st-dev-bg'], ['st-roadmap-fg', 'st-roadmap-bg']
    ];
    for (const [fg, bg] of pairs) {
      const r = ratio(t[fg], t[bg]);
      assert.ok(r >= 4.5, `${name}: ${fg} on ${bg} = ${r.toFixed(2)} (needs 4.5)`);
    }
  }
});

test('every page that speaks of AI assistants says where the words go', async () => {
  for (const file of ['privacy.html', 'faq.html', 'guides.html']) {
    assert.match(await read(file), /讀過嘅字[^。]*會傳去佢嗰間公司/, file);
  }
});

test('sitemap.xml lists every page and robots.txt points to it', async () => {
  const sitemap = await read('sitemap.xml');
  for (const page of pages) assert.ok(sitemap.includes(`<loc>${links.site}${page.file === 'index.html' ? '' : page.file}</loc>`), `sitemap misses ${page.file}`);
  assert.equal((sitemap.match(/<url>/g) || []).length, pages.length);
  assert.match(await read('robots.txt'), new RegExp(`Sitemap: ${links.site.replace(/[.]/g, '\\.')}sitemap\\.xml`));
});
