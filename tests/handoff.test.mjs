// Release handoff: the static pages must carry the same status / release text
// that features.js and content.js produce, and the documented coordinator
// procedure (fill the newest release object in content.js, ready: true, node
// tools/shell.mjs, npm test) must leave a passing suite with no "pending" copy
// on any page and make that release the current one everywhere.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, cp, mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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
  await cp('.', dir, { recursive: true, filter: src => !/(^|\/)(\.git|node_modules|shots)(\/|$)/.test(src) && !src.endsWith('.zip') });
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
  // Without this the inner run believes it is a child of this one, and skips every file.
  const { NODE_TEST_CONTEXT, ...scratchEnv } = { ...process.env, TWILIGHT_HANDOFF_SIM: '1' };
  const run = spawnSync(process.execPath, ['--test', ...files], { cwd: dir, encoding: 'utf8', env: scratchEnv });
  assert.match(run.stdout, /pass [1-9]\d/, 'the inner suite really ran');
  assert.equal(run.status, 0, `suite fails after the ${version} release flip:\n${(run.stdout.match(/^not ok.*$/gm) || []).join('\n')}\n${run.stdout.slice(-3000)}`);
  return { dir, live: await import(join(dir, 'content.js')) };
}

test('0.10.0 (Build 104) is live: current download, older builds kept as history', async () => {
  const live = await import('../content.js');
  assert.equal(live.releaseIsLive(live.release0100), true);
  assert.equal(live.release, live.release0100);
  assert.equal(live.release.build, 104);
  assert.equal(live.isNext, true);
  assert.equal(live.isNext092, true);
  assert.equal(live.isNext0100, true);
  assert.deepEqual(live.changelog.map(entry => entry.build), [104, 77, 76, 75, 74, 55, 44]);
  assert.ok(live.changelog.slice(0, 4).every(entry => entry.upcoming === false));
  // The previous release keeps its own file and fingerprint.
  assert.equal(live.release092.sha256, '7e5cc391167e73f0a4275c6ecf8ecca29e0ea6b3b21590eacce9d5a712f91354');
  assert.match(live.release092.url, /\/v0\.9\.2-build77-beta\/Twilight-0\.9\.2-build77-arm64\.zip$/);
  const download = await readFile('download.html', 'utf8');
  assert.ok(download.includes(live.release.fileName));
  assert.doesNotMatch(download, /請等 0\./);
});

test('download.html says how to go back to 0.9.2, with its file and fingerprint', async () => {
  const { release092 } = await import('../content.js');
  const html = await readFile('download.html', 'utf8');
  const back = html.slice(html.indexOf('id="rollback"'), html.indexOf('id="uninstall-title"'));
  assert.ok(back.includes(release092.url));
  assert.ok(back.includes('7e5cc391167e73f0a4275c6ecf8ecca29e0ea6b3b21590eacce9d5a712f91354'));
  assert.match(back, /唔好將「Twilight」資料夾改返舊名/);
  assert.match(html.slice(html.indexOf('id="update-title"'), html.indexOf('id="rollback"')), /揀住「Cantonese Transcript Studio」撳 ⌘C，再去桌面或者外置碟撳 ⌘V。唔好用拖嘅/);
});

test('whole suite passes after the documented 0.10.0 release flip (synthetic ready release in a scratch copy)', { skip: process.env.TWILIGHT_HANDOFF_SIM === '1' }, async () => {
  const { dir, live } = await flipSimulation({ version: '0.10.0', build: 104, startMarker: 'export const release0100', endMarker: 'const releaseAssetBase' });
  assert.equal(live.releaseIsLive(), true);
  assert.equal(live.release.version, '0.10.0');
  assert.equal(live.release.sha256, 'c'.repeat(64), 'the synthetic values are in use');
  assert.deepEqual(live.changelog.map(entry => entry.build), [104, 77, 76, 75, 74, 55, 44]);
  assert.equal(live.changelog[0].upcoming, false);
  assert.equal(live.changelog[1].upcoming, false, '0.9.2 stays as released history');
  const read = file => readFile(join(dir, file), 'utf8');
  const download = await read('download.html');
  assert.match(download, /直接下載 0\.10\.0/);
  assert.match(download, /shasum -a 256 ~\/Downloads\/Twilight-0\.10\.0-arm64\.zip/);
  assert.match(download, /0\.10\.0 可攜式版：macOS 15\.5/);
  const guides = await read('guides.html');
  assert.match(guides, /Twilight-0\.10\.0\.mcpb/);
  assert.match(guides, /只存文字（唔存錄音）/);
  assert.match(guides, /照我剪法/);
  assert.match(guides, /Premiere 同 Final Cut 未試/);
  for (const file of pages.map(page => page.file)) {
    const html = await read(file);
    assert.doesNotMatch(html, /請等 0\./, file);
    // Names of screens and buttons that 0.10.0 no longer has (faq.html explains the old ones).
    if (file !== 'faq.html') assert.doesNotMatch(html, /一鍵連接 AI Agent|容許本機自動化|Local API／Apple Shortcuts|打開舊粗剪|註冊下一位講者/, file);
  }
  const features = await import(join(dir, 'features.js'));
  for (const id of ['live-recording', 'sync-camera-grouping', 'firstcut-reopen', 'camman-overlap', 'auto-cut', 'sync-timecode']) assert.ok(features.featureById(id), id);
  assert.ok(live.knownIssues.some(issue => /退返 0\.9\.2/.test(issue.title)));
  assert.doesNotMatch(live.knownIssues.map(issue => issue.body).join(''), /請等 0\./);
});
