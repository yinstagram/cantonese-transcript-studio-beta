// Release handoff: the static pages must carry the same status / release text
// that features.js and content.js produce, and the documented coordinator
// procedure (fill content.js release091 or release092, ready: true, node
// tools/shell.mjs, npm test) must leave a passing suite with no "pending" copy
// on any page and make that release the current one everywhere.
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

// Runs the documented coordinator flip on a scratch copy: overwrite the field
// lines of one release block with synthetic values, rebuild the pages, run the
// whole suite, and check the site now keys on that release.
async function flipSimulation({ version, build, startMarker, endMarker }) {
  const dir = await mkdtemp(join(tmpdir(), 'twilight-handoff-'));
  await cp('.', dir, { recursive: true, filter: src => !/(^|\/)(\.git|node_modules|\.qa|shots)(\/|$)/.test(src) && !src.endsWith('.zip') && !/\.(mp4)$/.test(basename(src)) });
  const contentPath = join(dir, 'content.js');
  let js = await readFile(contentPath, 'utf8');
  const zip = `Twilight-${version}-arm64.zip`;
  const base = `https://github.com/yinstagram/cantonese-transcript-studio-beta/releases/download/v${version}-build${build}/`;
  // Works from either state (placeholders or an already-filled release): the
  // block's field lines are overwritten with synthetic values, the first
  // url/sha256 (portable ZIP) and the second (mcp) in order. The other
  // release blocks are never touched.
  const start = js.indexOf(startMarker);
  const end = js.indexOf(endMarker);
  assert.ok(start > 0 && end > start, `markers found for ${version}`);
  const seen = {};
  const synthetic = {
    ready: () => 'true', build: () => String(build), date: () => "'2026-12-08'", fileName: () => `'${zip}'`, sizeLabel: () => "'約 400MB'",
    shaUrl: () => `'${base}${zip}.sha256'`,
    url: n => `'${base}${n === 1 ? zip : `Twilight-${version}.mcpb`}'`,
    sha256: n => `'${(n === 1 ? 'c' : 'd').repeat(64)}'`
  };
  const block = js.slice(start, end).split('\n').map(line => {
    const m = line.match(/^(\s*)(ready|build|date|fileName|sizeLabel|shaUrl|url|sha256):\s*(?:'[^']*'|true|false|\d+|PLACEHOLDER)(,?)/);
    if (!m) return line;
    seen[m[2]] = (seen[m[2]] || 0) + 1;
    return `${m[1]}${m[2]}: ${synthetic[m[2]](seen[m[2]])}${m[3]}`;
  }).join('\n');
  assert.deepEqual(seen, { ready: 1, build: 1, date: 1, url: 2, fileName: 1, sizeLabel: 1, sha256: 2, shaUrl: 1 }, `${version} release block fields found`);
  js = js.slice(0, start) + block + js.slice(end);
  assert.ok(!/PLACEHOLDER,/.test(js.slice(js.indexOf(startMarker), js.indexOf(endMarker))), 'all release placeholders filled');
  await writeFile(contentPath, js);

  const shell = spawnSync(process.execPath, ['tools/shell.mjs'], { cwd: dir, encoding: 'utf8' });
  assert.equal(shell.status, 0, shell.stderr);
  const files = (await import('node:fs')).readdirSync(join(dir, 'tests')).filter(f => f.endsWith('.test.mjs')).map(f => join('tests', f));
  const run = spawnSync(process.execPath, ['--test', ...files], { cwd: dir, encoding: 'utf8', env: { ...process.env, TWILIGHT_HANDOFF_SIM: '1' } });
  assert.equal(run.status, 0, `suite fails after the ${version} release flip:\n${(run.stdout.match(/^not ok.*$/gm) || []).join('\n')}\n${run.stdout.slice(-3000)}`);
  return { dir, live: await import(join(dir, 'content.js')) };
}

test('whole suite passes after the documented 0.9.1 release flip (synthetic ready release in a scratch copy)', { skip: process.env.TWILIGHT_HANDOFF_SIM === '1' }, async () => {
  const { dir, live } = await flipSimulation({ version: '0.9.1', build: 76, startMarker: 'export const release091', endMarker: 'export function release092Notes' });
  assert.equal(live.releaseIsLive(), true);
  assert.equal(live.release.version, '0.9.1', '0.9.1 is the current release while 0.9.2 is still a placeholder');
  assert.equal(live.isNext, true);
  assert.equal(live.isNext092, false);
  assert.deepEqual(live.changelog.map(entry => entry.build), [76, 75, 74, 55, 44]);
  assert.equal(live.changelog[0].upcoming, false);
  assert.equal(live.changelog[1].upcoming, false, '0.9.0 stays as released history');
  for (const file of ['download.html', 'guides.html']) {
    const html = await readFile(join(dir, file), 'utf8');
    assert.doesNotMatch(html, /請等 0\.9\./, file);
    assert.match(html, /直接下載 0\.9\.1/, file);
  }
  assert.match(await readFile(join(dir, 'download.html'), 'utf8'), /shasum -a 256 ~\/Downloads\/Twilight-0\.9\.1-arm64\.zip/);
  assert.match(await readFile(join(dir, 'download.html'), 'utf8'), /0\.9\.1 可攜式版：macOS 15\.5/);
  const guides = await readFile(join(dir, 'guides.html'), 'utf8');
  assert.match(guides, /Twilight-0\.9\.1\.mcpb/);
  assert.match(guides, /下一步撳掣會自動開，唔使重開 App/, 'MCP guide carries the 0.9.1 Local API step');
  assert.match(guides, /目標 ±1 秒內/);
  assert.doesNotMatch(guides, /降噪未做|23 秒|未用真實本機模型評分驗證/);
  assert.match(guides, /目前版本唔會另外保存原始錄音/, '0.9.1 still does not save the live recording');
  assert.doesNotMatch(guides, /只存文字/, '0.9.2-only wording stays hidden in 0.9.1');
  const liveFeatures = await import(join(dir, 'features.js'));
  assert.ok(liveFeatures.featureById('camman-overlap'));
  assert.equal(liveFeatures.featureById('sync-audio-pick').status, 'experimental');
  assert.equal(liveFeatures.featureById('live-recording'), undefined, '0.9.2 features are not in the 0.9.1 catalog');
  assert.doesNotMatch(live.knownIssues.map(i => i.body).join(''), /請等 0\.9\./);
});

test('whole suite passes after the documented 0.9.2 release flip (synthetic ready release in a scratch copy)', { skip: process.env.TWILIGHT_HANDOFF_SIM === '1' }, async () => {
  const { dir, live } = await flipSimulation({ version: '0.9.2', build: 77, startMarker: 'export const release092', endMarker: 'const releaseAssetBase' });
  assert.equal(live.releaseIsLive(), true);
  assert.equal(live.release.version, '0.9.2', '0.9.2 is now the current release');
  assert.equal(live.isNext, true);
  assert.equal(live.isNext092, true);
  assert.deepEqual(live.changelog.map(entry => entry.build), [77, 76, 75, 74, 55, 44]);
  assert.equal(live.changelog[0].upcoming, false);
  assert.equal(live.changelog[1].upcoming, false, '0.9.1 stays as released history');
  assert.equal(live.changelog[2].upcoming, false, '0.9.0 stays as released history');
  for (const file of ['download.html', 'guides.html']) {
    const html = await readFile(join(dir, file), 'utf8');
    assert.doesNotMatch(html, /請等 0\.9\./, file);
    assert.match(html, /直接下載 0\.9\.2/, file);
  }
  assert.match(await readFile(join(dir, 'download.html'), 'utf8'), /shasum -a 256 ~\/Downloads\/Twilight-0\.9\.2-arm64\.zip/);
  assert.match(await readFile(join(dir, 'download.html'), 'utf8'), /0\.9\.2 可攜式版：macOS 15\.5/);
  const guides = await readFile(join(dir, 'guides.html'), 'utf8');
  assert.match(guides, /Twilight-0\.9\.2\.mcpb/);
  assert.match(guides, /目標 ±1 秒內/, 'the 0.9.1 wording is kept in 0.9.2');
  assert.match(guides, /只存文字（唔存錄音）/, 'live guide carries the 0.9.2 recording wording');
  assert.doesNotMatch(guides, /目前版本唔會另外保存原始錄音/);
  assert.match(guides, /打開舊粗剪/);
  assert.match(guides, /機身序號/);
  assert.match(guides, /Local API／Apple Shortcuts/);
  assert.doesNotMatch(await readFile(join(dir, 'privacy.html'), 'utf8'), /目前版本唔會另外保存原始錄音/);
  const liveFeatures = await import(join(dir, 'features.js'));
  for (const id of ['live-recording', 'sync-camera-grouping', 'firstcut-reopen', 'camman-overlap']) assert.ok(liveFeatures.featureById(id), id);
  assert.doesNotMatch(liveFeatures.featureById('live-session-archive').conditions, /只保存字幕同 AI 提示嘅文字，唔保存原始錄音/);
  assert.ok(live.knownIssues.some(i => /預設保存錄音/.test(i.title)));
  assert.doesNotMatch(live.knownIssues.map(i => i.body).join(''), /請等 0\.9\./);
});
