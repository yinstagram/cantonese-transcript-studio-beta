import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { catalog, featuresByCategory, statuses, statusOrder, core, featureById } from '../features.js';

const requiredCategories = [
  'import', 'review', 'dictionary', 'editing', 'style',
  'outputs', 'insights', 'live', 'camman', 'firstcut', 'sync', 'color', 'settings'
];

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
  'camman-obs-switch', 'camman-key-macro',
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

test('every feature uses the same four-field public format', () => {
  const ids = catalog.features.map(feature => feature.id);
  assert.deepEqual([...ids].sort(), [...requiredFeatures].sort());
  assert.equal(new Set(ids).size, requiredFeatures.length);
  for (const feature of catalog.features) {
    assert.ok(requiredCategories.includes(feature.category));
    for (const key of ['title', 'situation', 'input', 'output', 'conditions']) {
      assert.equal(typeof feature[key], 'string', `${feature.id}.${key}`);
      assert.ok(feature[key].trim().length > 0, `${feature.id}.${key}`);
    }
    assert.ok(['implemented', 'historical', 'limited', 'candidate', 'none'].includes(feature.evidence), feature.id);
    assert.ok(statusOrder.includes(feature.status), `${feature.id}.status`);
    if (candidateFeatures.has(feature.id)) {
      // Built in the candidate, never published or field-validated: at most experimental.
      assert.equal(feature.evidence, 'candidate', `${feature.id} is a Build 75 candidate feature`);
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
  const historical = catalog.features.filter(feature => feature.evidence === 'historical').map(feature => feature.id);
  assert.deepEqual(historical, [
    'dictionary-memory', 'subtitle-translation', 'ass-export', 'burned-mp4',
    'natural-sentence-break', 'live-session-archive'
  ]);
});

test('status vocabulary is the four honest badges', () => {
  assert.deepEqual(statusOrder, ['beta', 'experimental', 'dev', 'roadmap']);
  assert.deepEqual(statusOrder.map(s => statuses[s].label), ['已可用 Beta', '實驗性', '開發中', '路線圖']);
  for (const s of statusOrder) assert.ok(statuses[s].note.length > 10);
});

test('the three core features are highlighted and point at real features and guides', async () => {
  assert.deepEqual(core.map(item => item.name), ['LazyCamman', 'AI First Cut', 'Timeline Sync']);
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
  const download = await readFile('download.html', 'utf8');
  assert.ok(download.includes('id="agent-mcp"'));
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
  assert.match(feature.situation, /本機 agent/);
  assert.match(feature.input, /absolute media path/);
  assert.match(feature.output, /TXT\/SRT\/VTT\/JSON\/CSV/);
  assert.match(feature.conditions, /127\.0\.0\.1/);
  assert.match(feature.conditions, /唔接受 URL/);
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
