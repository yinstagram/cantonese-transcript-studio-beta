// Release handoff: the static pages must carry the same status / release text
// that features.js and content.js produce, and the documented coordinator
// procedure (fill content.js release, ready: true, node tools/shell.mjs,
// npm test) must leave a passing suite with no "pending" copy on any page.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, cp, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, basename } from 'node:path';
import { spawnSync } from 'node:child_process';
import { pages } from '../nav.js';
import { bakeText, esc } from '../render.js';
import { catalog } from '../features.js';
import { bakeKeys } from '../tools/shell.mjs';

test('every data-bake element on every page is baked with current data (run node tools/shell.mjs)', async () => {
  let count = 0;
  for (const page of pages) {
    for (const { key, inner } of bakeKeys(await readFile(page.file, 'utf8'))) {
      count++;
      assert.equal(inner, esc(bakeText(key, catalog.features)), `${page.file} data-bake="${key}" is stale`);
    }
  }
  assert.ok(count >= 15, `expected the status/release hooks to exist, found ${count}`);
});

test('release-dependent copy is never hard-coded outside a data-bake hook', async () => {
  const hardCoded = [/請等 0\.9\.0/, /直接下載 0\.9\.0/, /開發緊/, /兩樣都開發中/, /<h3>開發中：/];
  for (const page of pages) {
    const html = (await readFile(page.file, 'utf8')).replace(/<(span|p|strong|em|h3|li|code)\b[^>]*data-bake="[^"]+"[^>]*>[\s\S]*?<\/\1>/g, '');
    for (const re of hardCoded) assert.doesNotMatch(html, re, `${page.file} hard-codes ${re}`);
  }
});

test('whole suite passes after the documented release flip (synthetic ready release in a scratch copy)', { skip: process.env.TWILIGHT_HANDOFF_SIM === '1' }, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'twilight-handoff-'));
  await cp('.', dir, { recursive: true, filter: src => !/(^|\/)(\.git|node_modules|\.qa|shots)(\/|$)/.test(src) && !src.endsWith('.zip') && !/\.(mp4)$/.test(basename(src)) });
  const contentPath = join(dir, 'content.js');
  let js = await readFile(contentPath, 'utf8');
  const base = 'https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v0.9.0-build75/';
  const fills = [
    [/ready: false,/, 'ready: true,'],
    [/date: PLACEHOLDER,/, "date: '2026-12-08',"],
    [/url: PLACEHOLDER,/, `url: '${base}Twilight-0.9.0-arm64.zip',`],
    [/fileName: PLACEHOLDER,/, "fileName: 'Twilight-0.9.0-arm64.zip',"],
    [/sizeLabel: PLACEHOLDER,/, "sizeLabel: '約 400MB',"],
    [/sha256: PLACEHOLDER,/, `sha256: '${'c'.repeat(64)}',`],
    [/shaUrl: PLACEHOLDER,/, `shaUrl: '${base}Twilight-0.9.0-arm64.zip.sha256',`],
    [/notes: \[PLACEHOLDER\],/, "notes: ['改名 Twilight。', '可攜式安裝，拖入 Applications 就用到。'],"],
    [/url: PLACEHOLDER,/, `url: '${base}Twilight-0.9.0.mcpb',`],
    [/sha256: PLACEHOLDER,/, `sha256: '${'d'.repeat(64)}',`]
  ];
  for (const [re, value] of fills) {
    assert.match(js, re, `release block no longer has ${re}`);
    js = js.replace(re, value);
  }
  assert.ok(!/PLACEHOLDER,/.test(js.slice(js.indexOf('export const release'), js.indexOf('const releaseAssetBase'))), 'all release placeholders filled');
  await writeFile(contentPath, js);

  const shell = spawnSync(process.execPath, ['tools/shell.mjs'], { cwd: dir, encoding: 'utf8' });
  assert.equal(shell.status, 0, shell.stderr);
  const files = (await import('node:fs')).readdirSync(join(dir, 'tests')).filter(f => f.endsWith('.test.mjs')).map(f => join('tests', f));
  const run = spawnSync(process.execPath, ['--test', ...files], { cwd: dir, encoding: 'utf8', env: { ...process.env, TWILIGHT_HANDOFF_SIM: '1' } });
  assert.equal(run.status, 0, `suite fails after the release flip:\n${(run.stdout.match(/^not ok.*$/gm) || []).join('\n')}\n${run.stdout.slice(-3000)}`);

  const live = await import(join(dir, 'content.js'));
  assert.equal(live.releaseIsLive(), true);
  assert.equal(live.changelog[0].upcoming, false);
  for (const file of ['download.html', 'guides.html']) {
    const html = await readFile(join(dir, file), 'utf8');
    assert.doesNotMatch(html, /請等 0\.9\.0/, file);
    assert.match(html, /直接下載 0\.9\.0/, file);
  }
  assert.match(await readFile(join(dir, 'download.html'), 'utf8'), /shasum -a 256 ~\/Downloads\/Twilight-0\.9\.0-arm64\.zip/);
  assert.doesNotMatch(live.knownIssues.map(i => i.body).join(''), /請等 0\.9\.0/);
});
