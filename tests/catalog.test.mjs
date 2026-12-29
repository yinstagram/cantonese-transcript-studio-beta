import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { catalog, featuresByCategory, statuses, statusOrder, core, featureById, features090, applyRelease091, applyRelease092, applyRelease0100 } from '../features.js';
import { isNext, isNext092, isNext0100, release091, firstCutVariants } from '../content.js';

const requiredCategories = [
  'import', 'review', 'dictionary', 'editing', 'style',
  'outputs', 'insights', 'live', 'camman', 'firstcut', 'sync', 'color', 'settings'
];

const added091Ids = ['camman-overlap'];
const added092Ids = ['live-recording', 'sync-camera-grouping', 'firstcut-reopen'];
const added0100Ids = ['script-align', 'document-convert', 'my-style', 'highlight-reel', 'auto-cut', 'vertical-face', 'cut-denoise', 'sync-timecode', 'sync-bridge'];
// On the roadmap until 0.9.2; built in 0.10.0.
const built0100Ids = ['text-based-cut', 'whatsapp-voice'];
const requiredFeatures = [
  'media-import', 'public-url', 'queue-retry-history',
  'search-time-confidence', 'model-consensus', 'speaker-labels',
  'dictionary-terms', 'dictionary-memory',
  'subtitle-text-time', 'subtitle-speakers', 'subtitle-autosave',
  'subtitle-style', 'brand-safe-zone', 'subtitle-translation',
  'txt-exports', 'srt-vtt-exports', 'json-csv-exports', 'ass-export', 'burned-mp4',
  'ai-insights', 'concept-explanation',
  'live-captions', 'live-light-qa', 'interview-coach',
  'camman-project-enroll', 'camman-switch-unknown',
  'local-api-shortcuts', 'mcp-native', 'models-hardware', 'local-network-boundary',
  'natural-sentence-break', 'text-based-cut', 'telegram-download', 'whatsapp-voice',
  'ai-first-cut', 'firstcut-locks', 'firstcut-versions',
  'timeline-sync', 'sync-pending', 'sync-audio-pick',
  'camman-obs-switch', 'camman-key-macro', 'live-session-archive',
  'color-log709', 'color-basic-grade', 'color-xml-lut',
  'model-picker', 'agent-connect', 'portable-runtime', 'signed-notarized', 'background-mode', 'ipad-iphone'
];
// Features that already shipped in a published build (Build 74 and earlier).
const shippedFeatures = new Set(requiredFeatures.slice(0, 30).concat(['natural-sentence-break', 'telegram-download', 'live-session-archive']));
// Features that exist only in the 0.9.0 (Build 75) candidate. Statuses come from
// the 2026-12-07 lane reports and review verdicts: built and tested here with
// synthetic or limited real material, never field-validated, so never 'beta'.
const candidateFeatures = new Set([
  'ai-first-cut', 'firstcut-locks', 'firstcut-versions',
  'timeline-sync', 'sync-pending', 'sync-audio-pick',
  'camman-obs-switch', 'camman-key-macro', 'camman-overlap',
  'live-recording', 'sync-camera-grouping', 'firstcut-reopen',
  'color-log709', 'color-basic-grade', 'color-xml-lut',
  'model-picker', 'agent-connect', 'portable-runtime'
]);
// Not built at all.
const plannedFeatures = new Set(['text-based-cut', 'whatsapp-voice', 'signed-notarized', 'background-mode', 'ipad-iphone']);

test('catalog covers every required category without duplicates', () => {
  assert.deepEqual(catalog.categories.map(category => category.id), requiredCategories);
  assert.equal(new Set(catalog.categories.map(category => category.id)).size, requiredCategories.length);
  for (const category of catalog.categories) {
    assert.ok(category.title.length > 0);
    assert.ok(category.summary.length > 0);
    assert.ok(featuresByCategory(category.id).length > 0);
  }
});

function checkFormat(features, expectedIds, newlyBuilt = []) {
  const ids = features.map(feature => feature.id);
  assert.deepEqual([...ids].sort(), [...expectedIds].sort());
  assert.equal(new Set(ids).size, expectedIds.length);
  for (const feature of features) {
    assert.ok(requiredCategories.includes(feature.category));
    for (const key of ['title', 'situation', 'input', 'output', 'conditions']) {
      assert.equal(typeof feature[key], 'string', `${feature.id}.${key}`);
      assert.ok(feature[key].trim().length > 0, `${feature.id}.${key}`);
    }
    assert.ok(['implemented', 'historical', 'limited', 'candidate', 'none'].includes(feature.evidence), feature.id);
    assert.ok(statusOrder.includes(feature.status), `${feature.id}.status`);
    if (candidateFeatures.has(feature.id) || newlyBuilt.includes(feature.id)) {
      // Built in the candidate, never published or field-validated: at most experimental.
      assert.equal(feature.evidence, 'candidate', `${feature.id} was never validated in the field`);
      assert.ok(['experimental', 'dev'].includes(feature.status), `${feature.id} is unpublished and unvalidated, so it cannot be ${feature.status}`);
      // The limits must be written down: every candidate feature says what was NOT tested.
      assert.match(feature.conditions, /未/, `${feature.id} must state what is not verified`);
    } else if (plannedFeatures.has(feature.id)) {
      assert.ok(['dev', 'roadmap'].includes(feature.status), `${feature.id} is not built, so it cannot be ${feature.status}`);
      assert.equal(feature.evidence, 'none', `${feature.id} has no evidence`);
    } else {
      assert.ok(shippedFeatures.has(feature.id), `${feature.id} must be classed as shipped, candidate or planned`);
    }
    if (['none', 'candidate'].includes(feature.evidence)) assert.notEqual(feature.status, 'beta', `${feature.id}: beta needs published-build evidence`);
  }
  const historical = features.filter(feature => feature.evidence === 'historical').map(feature => feature.id);
  assert.deepEqual(historical, [
    'dictionary-memory', 'subtitle-translation', 'ass-export', 'burned-mp4',
    'natural-sentence-break', 'live-session-archive'
  ]);
}

test('every feature uses the same four-field public format (the catalog the site currently shows)', () => {
  if (isNext0100) return checkFormat(catalog.features, [...requiredFeatures, ...added091Ids, ...added092Ids, ...added0100Ids], [...added0100Ids, ...built0100Ids]);
  checkFormat(catalog.features, isNext092 ? [...requiredFeatures, ...added091Ids, ...added092Ids] : isNext ? [...requiredFeatures, ...added091Ids] : requiredFeatures);
});

test('the 0.10.0 catalog promotes nothing and says what was not tried', () => {
  const base092 = applyRelease092(applyRelease091(features090, { ...release091, firstCutVariant: 'bundled' }));
  const next = applyRelease0100(base092);
  checkFormat(next, [...requiredFeatures, ...added091Ids, ...added092Ids, ...added0100Ids], [...added0100Ids, ...built0100Ids]);
  for (const id of [...added0100Ids, ...built0100Ids]) assert.equal(featureById(id, next).status, 'experimental', id);
  // No status goes up, except the two things that were not built before.
  for (const feature of base092) {
    if (!built0100Ids.includes(feature.id)) assert.equal(featureById(feature.id, next).status, feature.status, feature.id);
  }
  const conditions = id => featureById(id, next).conditions;
  for (const id of ['ai-first-cut', 'auto-cut', 'timeline-sync']) assert.match(conditions(id), /DaVinci Resolve 21[^。]*。?[^。]*Premiere 同 Final Cut 未試/, id);
  assert.match(conditions('timeline-sync'), /真實多機拍攝未做完整驗收/);
  assert.match(conditions('sync-timecode'), /真機拍嘅冇聲片同慢鏡未試/);
  for (const id of ['live-captions', 'live-recording']) assert.match(conditions(id), /未喺現場用真咪高峰驗收/, id);
  assert.match(conditions('camman-obs-switch'), /未連過真正嘅 OBS/);
  assert.match(conditions('camman-obs-switch'), /錄緊影或者直播緊，預設唔會連接/);
  assert.match(conditions('color-log709'), /未試過真實相機素材/);
  assert.match(conditions('agent-connect'), /未用真正嘅 Claude、Codex App/);
  assert.match(conditions('portable-runtime'), /未喺第二部乾淨 Mac 試過/);
  // Names that left the app are not used for its screens any more.
  for (const feature of next) for (const key of ['title', 'situation', 'input', 'output', 'conditions']) {
    assert.doesNotMatch(feature[key], /一鍵連接 AI Agent|AI 粗剪|容許本機自動化|Timeline Sync/, `${feature.id}.${key}`);
  }
  // The 0.9.2 records are not changed by the patch.
  assert.equal(featureById('text-based-cut', base092).status, 'roadmap');
});

test('the live 0.9.0 catalog is never patched; the prepared 0.9.1 catalog follows the same rules', () => {
  checkFormat(features090, requiredFeatures);
  for (const variant of Object.keys(firstCutVariants)) {
    const next = applyRelease091(features090, { ...release091, firstCutVariant: variant });
    checkFormat(next, [...requiredFeatures, 'camman-overlap']);
    // Round-2 evidence: the audio features are built and tested, not promoted.
    assert.equal(featureById('sync-audio-pick', next).status, 'experimental');
    assert.equal(featureById('sync-audio-pick', next).evidence, 'candidate');
    assert.equal(featureById('camman-overlap', next).status, 'experimental');
    // Nothing the round-2 lanes touched is Beta unless it already shipped as Beta.
    for (const id of ['ai-first-cut', 'timeline-sync', 'sync-audio-pick', 'camman-obs-switch', 'camman-overlap', 'agent-connect']) {
      assert.notEqual(featureById(id, next).status, 'beta', id);
    }
    // Stale 0.9.0 limits are gone from 0.9.1 and the new limits are written down.
    const firstCut = featureById('ai-first-cut', next).conditions;
    assert.doesNotMatch(firstCut, /±2 秒|23 秒|未用真實本機模型評分驗證/);
    assert.match(firstCut, /±1 秒/);
    assert.match(firstCut, /未證明更好/);
    assert.match(firstCut, variant === 'bundled' ? /內置 llama-server/ : /未內置 llama-server/);
    const audio = featureById('sync-audio-pick', next).conditions;
    assert.doesNotMatch(audio, /降噪未做|\+12 dB，未修/);
    assert.match(audio, /未有人聽過成品/);
    assert.match(audio, /未喺 Resolve 試過/);
    const overlap = featureById('camman-overlap', next);
    assert.match(overlap.conditions, /預設關閉/);
    assert.match(overlap.conditions, /從未喺真正嘅現場/);
    assert.doesNotMatch(featureById('camman-obs-switch', next).conditions, /現場偵測唔到/);
    assert.doesNotMatch(featureById('camman-switch-unknown', next).conditions, /現場未有重疊講話偵測/);
    assert.match(featureById('agent-connect', next).conditions, /開啟 Local API/);
  }
  // The prepared 0.9.2 catalog is the 0.9.1 catalog plus the round-3 records.
  for (const variant of Object.keys(firstCutVariants)) {
    const base091 = applyRelease091(features090, { ...release091, firstCutVariant: variant });
    const next = applyRelease092(base091);
    checkFormat(next, [...requiredFeatures, ...added091Ids, ...added092Ids]);
    for (const id of added092Ids) {
      assert.equal(featureById(id, next).status, 'experimental', id);
      assert.equal(featureById(id, next).evidence, 'candidate', id);
    }
    // Nothing the round-3 lanes touched is Beta.
    for (const id of ['live-captions', 'live-session-archive', 'firstcut-versions', 'ai-first-cut', 'timeline-sync', 'sync-pending']) {
      assert.notEqual(featureById(id, next).status, 'beta', id);
    }
    // 0.9.1 statements about "no original recording" are gone from the 0.9.2 catalog only.
    assert.match(featureById('live-session-archive', base091).conditions, /唔保存原始錄音/);
    assert.doesNotMatch(featureById('live-session-archive', next).conditions, /只保存字幕同 AI 提示嘅文字，唔保存原始錄音/);
    assert.match(featureById('live-captions', next).conditions, /只存文字/);
    assert.doesNotMatch(featureById('live-captions', base091).conditions, /只存文字/);
    // The live catalog's records and the 0.9.1 patches are kept.
    assert.match(featureById('ai-first-cut', next).conditions, /±1 秒/);
    assert.equal(featureById('sync-audio-pick', next).status, 'experimental');
    // Order: new records sit right after the feature they extend.
    const ids = next.map(f => f.id);
    assert.equal(ids[ids.indexOf('live-captions') + 1], 'live-recording');
    assert.equal(ids[ids.indexOf('sync-pending') + 1], 'sync-camera-grouping');
    assert.equal(ids[ids.indexOf('firstcut-versions') + 1], 'firstcut-reopen');
  }
  // The patch never changes the live catalog's own records.
  assert.equal(featureById('sync-audio-pick', features090).status, 'dev');
  assert.match(featureById('ai-first-cut', features090).conditions, /±2 秒/);
});

test('status vocabulary is the four honest badges', () => {
  assert.deepEqual(statusOrder, ['beta', 'experimental', 'dev', 'roadmap']);
  assert.deepEqual(statusOrder.map(s => statuses[s].label), ['已可用 Beta', '實驗性', '開發中', '路線圖']);
  for (const s of statusOrder) assert.ok(statuses[s].note.length > 10);
});

test('the three core features are highlighted and point at real features and guides', async () => {
  assert.deepEqual(core.map(item => item.name), ['自動轉 Cam', '剪短', '多機同步']);
  const guides = await readFile('guides.html', 'utf8');
  for (const item of core) {
    assert.ok(catalog.categories.some(category => category.id === item.id), item.id);
    for (const id of item.features) assert.ok(featureById(id), `${item.id} -> ${id}`);
    const anchor = item.guide.split('#')[1];
    assert.ok(guides.includes(`id="${anchor}"`), `guide anchor ${anchor}`);
  }
  // Timeline Sync must keep the never-silently-drop promise visible.
  assert.match(featureById('sync-pending').conditions, /唔會靜靜雞丟棄/);
  assert.match(featureById('camman-obs-switch').conditions, /停止掣/);
  assert.match(featureById('firstcut-locks').conditions, /唔會靜靜雞刪走必留/);
});

test('not-provided roadmap items stay outside shipped feature claims', () => {
  const items = catalog.notProvided.items;
  assert.deepEqual(items.map(item => item.id), ['gimbal-control', 'mobile-background', 'multicam-sync']);
  assert.equal(catalog.notProvided.status, '未提供');
  for (const item of items) {
    assert.ok(item.title.length > 0);
    assert.ok(item.note.length > 0);
    assert.ok(!catalog.features.some(feature => feature.title === item.title));
  }
  assert.match(catalog.boundary, /未逐項重新驗證/);
});

test('features page renders the catalog from the single feature authority', async () => {
  const html = await readFile('features.html', 'utf8');
  const site = await readFile('site.js', 'utf8');
  for (const hook of ['status-filter', 'status-legend', 'core', 'categories', 'not-provided']) {
    assert.ok(html.includes(`data-render="${hook}"`), hook);
  }
  assert.ok(site.includes("from './features.js'"));
  assert.ok(site.includes("mount('categories', categorySections(catalog, core))"));
});

test('every category has a concise animated demonstration', () => {
  for (const category of catalog.categories) {
    const demo = category.demo;
    assert.ok(demo, `${category.id}.demo`);
    assert.ok(demo.hook.trim().length > 0, `${category.id}.hook`);
    assert.ok(demo.steps.length >= 2 && demo.steps.length <= 4, `${category.id}.steps`);
    assert.ok(demo.output.trim().length > 0, `${category.id}.output`);
  }

  const importDemo = catalog.categories.find(category => category.id === 'import').demo;
  assert.deepEqual(importDemo.platforms, [
    'YouTube', 'Instagram', 'Threads', 'X', 'TikTok', 'Facebook', 'Reddit', 'Bilibili'
  ]);
  assert.deepEqual(importDemo.modes, ['影片', '音訊', '字幕']);
  assert.deepEqual(importDemo.platformStates, { YouTube: 'verified', X: 'metadata' });
  assert.match(importDemo.platformNote, /best-effort/);
  assert.deepEqual(Object.keys(importDemo.modeOutputs), importDemo.modes);
  for (const output of Object.values(importDemo.modeOutputs)) assert.match(output, /示意|^MP4|^M4A|^SRT/);
});


test('MCP feature describes direct agent access without overclaiming', () => {
  const feature = featuresByCategory('settings').find(item => item.id === 'mcp-native');
  assert.ok(feature);
  assert.equal(feature.evidence, 'implemented');
  assert.match(feature.situation, /本機 AI 助手/);
  assert.match(feature.input, /本機檔案嘅完整位置/);
  assert.match(feature.output, /TXT／SRT／VTT／JSON／CSV/);
  assert.match(feature.conditions, /127\.0\.0\.1/);
  assert.match(feature.conditions, /唔接受網址/);
  assert.match(feature.conditions, /未用真正嘅 Claude、Codex App 由頭接到尾/);
  assert.match(feature.conditions, /雙模型覆核/);
});

test('site provides the waveform favicon referenced by the page', async () => {
  const html = await readFile('index.html', 'utf8');
  const favicon = await stat('assets/favicon.svg');

  assert.match(html, /<link rel="icon" href="assets\/favicon\.svg" type="image\/svg\+xml">/);
  assert.ok(!html.includes('favicon.ico'));
  assert.ok(favicon.isFile() && favicon.size > 100);
});

test('hero shows the real screenshot with an honest caption', async () => {
  const html = await readFile('index.html', 'utf8');
  assert.ok(html.includes('id="open-screenshot"'));
  assert.ok(html.includes('assets/cts-subtitle-editor.jpg'));
  assert.match(html, /真實 App 畫面/);
  assert.match(html, /其餘兩格係示意圖，唔係產品畫面/);
  assert.ok(!html.includes('B 風格'));
});
