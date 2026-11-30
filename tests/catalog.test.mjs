import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { catalog, featuresByCategory } from '../features.js';

const requiredCategories = [
  'import', 'review', 'dictionary', 'editing', 'style',
  'outputs', 'insights', 'live', 'camman', 'settings'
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
  'local-api-shortcuts', 'mcp-native', 'models-hardware', 'local-network-boundary'
];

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
    assert.ok(['implemented', 'historical', 'limited'].includes(feature.evidence), feature.id);
  }
  const historical = catalog.features.filter(feature => feature.evidence === 'historical').map(feature => feature.id);
  assert.deepEqual(historical, [
    'dictionary-memory', 'subtitle-translation', 'ass-export', 'burned-mp4'
  ]);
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

test('website markup renders the catalog from the single feature authority', async () => {
  const html = await readFile('index.html', 'utf8');
  const app = await readFile('app.js', 'utf8');
  const styles = await readFile('styles.css', 'utf8');
  assert.ok(html.includes('id="catalog"'));
  assert.ok(html.includes('id="catalog-list"'));
  assert.ok(html.includes('id="not-provided-items"'));
  assert.ok(html.includes('id="agent-mcp"'));
  assert.ok(app.includes("from './features.js'"));
  assert.ok(app.includes('featuresByCategory(category.id)'));
  assert.ok(app.includes("evidenceLabels[feature.evidence]"));
  assert.ok(styles.includes('.catalog-category'));
  assert.ok(styles.includes('.not-provided'));
  assert.ok(styles.includes('.mcp-section'));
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

test('animated feature demos render once and honor reduced motion', async () => {
  const html = await readFile('index.html', 'utf8');
  const app = await readFile('app.js', 'utf8');
  const styles = await readFile('styles.css', 'utf8');

  assert.ok(html.includes('id="feature-demo-grid"'));
  assert.ok(app.includes('function demoVisual(id)'));
  assert.ok(app.includes('renderFeatureDemos();'));
  for (const category of catalog.categories) {
    assert.ok(app.includes(`if (id === '${category.id}')`), category.id);
  }
  assert.match(app, /data-open-category="\$\{category\.id\}"/);
  assert.match(styles, /animation:bPacket 10s/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(styles, /animation:none!important/);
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

test('hero uses the illustration first and keeps the real screenshot secondary', async () => {
  const html = await readFile('index.html', 'utf8');
  const illustration = html.indexOf('assets/lazycamman-tutorial-short-poster.jpg');
  const screenshot = html.indexOf('assets/cts-subtitle-editor.jpg');
  assert.ok(illustration >= 0 && screenshot > illustration);
  assert.match(html, /<figure class="hero-illustration">/);
  assert.match(html, /動畫示意/);
  assert.ok(html.includes('id="open-screenshot"'));
  assert.match(html, /<h3 id="feature-demos-title">由輸入，到你要嘅輸出。<\/h3>/);
  assert.ok(html.includes('class="quick-flow"'));
  assert.ok(!html.includes('B 風格'));
});
