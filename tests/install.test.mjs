import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { takeRequest } from '../download-flow.js';
import { release, releaseIsLive } from '../content.js';
import { releasePanel } from '../render.js';

function store(value) {
  return {
    getItem(key) { assert.equal(key, 'twilight:install:v1'); return value; },
    removeItem(key) { assert.equal(key, 'twilight:install:v1'); value = null; },
  };
}
const request = { id: 'fixture', time: 500, file: 'digest' };
const take = (storage, { fragment = '#start-fixture', file = 'digest', type = 'navigate', now = 501 } = {}) =>
  takeRequest(storage, fragment, file, type, now);

test('a request for the current file can be consumed exactly once', () => {
  const session = store(JSON.stringify(request));
  assert.equal(take(session, { fragment: '#security' }), false);
  assert.equal(take(session, { fragment: '#start-another' }), false);
  assert.equal(take(session), true);
  assert.equal(take(session), false);
});

test('opening a tutorial URL cannot force a download, even with malformed or inaccessible storage', () => {
  for (const stored of [null, 'false', '{}', 'bad', JSON.stringify({ ...request, time: '500' })]) {
    assert.equal(take(store(stored)), false);
  }
  assert.equal(take({ getItem() { throw Error('disabled'); } }), false);
  for (const invalid of [{ type: 'reload' }, { type: 'back_forward' }, { type: 'prerender' },
    { now: 499 }, { now: 60500 }, { file: 'new build' }]) {
    const session = store(JSON.stringify(request));
    assert.equal(take(session, invalid), false);
    assert.equal(take(session), false, 'consumed a matching but invalid request');
  }
});

test('the six illustrated steps match the plain text fallback and cover the safety decisions', async () => {
  const html = await readFile('install.html', 'utf8');
  const scenes = [...html.matchAll(/class="scene" data-view="([^"]+)"/g)].map(m => m[1]);
  const steps = [...html.matchAll(/<li id="([^"]+)">\s*<h2>/g)].map(m => m[1]);
  assert.deepEqual(scenes, ['zip', 'move', 'open', 'security', 'confirm', 'models']);
  assert.deepEqual(steps, ['zip-file', ...scenes.slice(1)]);
  for (const text of ['未經 Apple 公證', '私隱與保安', 'Open Anyway', '會損害電腦', '唔好關閉', '網站唔會問你攞密碼', '而家下載？', '先下載聽寫所需檔案']) {
    assert.ok(html.includes(text), text);
  }
  assert.doesNotMatch(html, /type="password"|spctl|xattr|sudo/);
  // Buttons the app no longer has.
  assert.doesNotMatch(html, /完成模型設定|確認並下載|開始用 CTS|開始轉錄/);
  assert.match(html, /id="zip" class="tw-link" href="download.html#latest"/);
  assert.doesNotMatch(await readFile('install.js','utf8'), /\b(fetch|sendBeacon|WebSocket|XMLHttpRequest)\b/);
});

test('installation links only accompany a ready release', () => {
  const panel = releasePanel(release);
  assert.equal(panel.includes('href="install.html"'), releaseIsLive(release));
  assert.ok(!releasePanel({ ...release, ready: false }).includes('data-release-download'));
});
