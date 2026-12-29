// Bans false product claims anywhere a visitor can read them: page HTML and the
// data the pages render (content.js, features.js, queue.js).
//
// Rules, judged per clause (text between ，。；！？ or a line break):
//  1. A risky topic needs a negation bound to it (within a few characters
//     before or after the term, in the same clause) or a topic-specific honest
//     qualifier in the same clause. A negation elsewhere in the sentence does
//     not count.
//  2. Positive assertions (已公證, 控制相機, 喺 App Store 下載 ...) are banned
//     unless a negation sits right before them.
//  3. A feature whose status in features.js is dev/roadmap must not appear in
//     the same clause as "already available" wording.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pages } from '../nav.js';
import * as contentModule from '../content.js';
import { catalog, core, features090, applyRelease091, applyRelease092 } from '../features.js';
import * as queueModule from '../queue.js';

const NEG = '(?:未|唔|冇|無|不|非|沒有|無法|並非|\\bnot\\b|\\bno\\b|\\bnever\\b|without|isn\'t|aren\'t)';
const negBefore = (clause, index, span = 12) => new RegExp(`${NEG}`, 'i').test(clause.slice(Math.max(0, index - span), index));
const negAfter = (clause, end, span = 6) => new RegExp(`^.{0,${span}}?${NEG}`, 'i').test(clause.slice(end));

// Topics that must never be stated as true for the shipped product.
// `allow`: honest qualifiers that make the clause acceptable for that topic.
export const risky = [
  { name: 'Apple notarization', re: /公證|notari[sz]/i, allow: /稍後|deferred|計劃|路線圖/ },
  { name: 'App Store', re: /App\s*Store/i },
  { name: 'Developer ID signing', re: /Developer ID/i, allow: /稍後|deferred|計劃|路線圖/ },
  { name: 'camera / gimbal control', re: /gimbal|雲台|控制(你部|部)?相機|camera control/i },
  { name: 'live recognition', re: /即時辨認|live recognition|real-time recognition/i },
  { name: 'iPad / iPhone app', re: /iPad|iPhone|iOS/, allow: /V2|第二階段|路線圖/ },
  { name: 'Intel support', re: /Intel/ },
  { name: 'Windows support', re: /Windows/ },
  { name: 'auto B-roll', re: /B-roll/i },
  { name: 'automatic OTA update', re: /自動更新|OTA|auto[- ]update/i },
  { name: 'accuracy guarantee', re: /準確率|零錯誤|保證|guarantee/i },
  { name: 'sync precision claim', re: /誤差|frame[- ]accurate|格以內/i, allow: /目標|設計流程|未經.{0,12}驗收|合成(測試|素材)/ },
  { name: 'fully offline promise', re: /完全離線|完全無網絡|100% offline|fully offline/i },
  { name: 'cloud processing', re: /雲端處理|上傳到雲|cloud processing/i }
];

// Positive assertions banned unless a negation sits right before them.
export const positive = [
  { name: 'claims notarization', re: /(已經?|通過咗?|獲得?|經過)\s*(Apple\s*)?公證|notarized by Apple|Apple[- ]notarized/i },
  { name: 'claims device control', re: /(控制|遙控|追蹤|操控|郁)[^，。；]{0,6}(相機|gimbal|雲台|部機)/i },
  { name: 'claims App Store listing', re: /(喺|在|上|於|Download on the)\s*(Mac\s*)?App\s*Store|App\s*Store\s*(版|下載|上架|有得)/i },
  { name: 'claims mobile app', re: /(有|推出|支援)\s*(iPhone|iPad|iOS)/i },
  { name: 'claims Intel support', re: /支援\s*Intel/i },
  { name: 'claims a precision guarantee', re: /保證[^，。；]{0,12}(準確|延遲|格|誤差)|準確率\s*\d/ }
];

// Features not yet in a published build, and the names visitors would know them
// by: dev/roadmap, plus experimental ones that only exist in the 0.9.0 candidate
// (evidence 'candidate'). None of them may be called "already available".
const extraNames = { 'ai-first-cut': ['AI First Cut', 'AI 粗剪'], 'timeline-sync': ['Timeline Sync', 'PluralEyes', '多機聲波同步'], 'color-log709': ['Rec.709'], 'portable-runtime': ['可攜式'], 'camman-obs-switch': ['OBS 自動轉鏡頭'] };
export function unshippedNames(features = catalog.features) {
  return features.filter(f => ['dev', 'roadmap'].includes(f.status) || f.evidence === 'candidate').flatMap(f => [f.title, ...(extraNames[f.id] || [])].map(name => ({ id: f.id, name })));
}
const available = /(已經|而家|現在|已)\s*(可以用|可用|支援|有得用|推出|上線|做到)|一鍵同步|即刻用到/;

const clausesOf = text => text.split(/[，,。！？!?；;\n]|(?<=[.!?])\s/).map(s => s.trim()).filter(Boolean);

// Returns a list of problems for one piece of text. `context.unshippedOk`
// marks a features.js record whose own status is dev/roadmap.
export function checkText(text, context = {}) {
  const problems = [];
  for (const clause of clausesOf(text)) {
    for (const topic of risky) {
      const m = topic.re.exec(clause);
      if (!m) continue;
      const ok = context.unshippedOk || negBefore(clause, m.index) || negAfter(clause, m.index + m[0].length) || (topic.allow && topic.allow.test(clause));
      if (!ok) problems.push(`[${topic.name}] ${clause}`);
    }
    // A yes/no question (可唔可以…) is not an assertion.
    const question = /可唔可以|會唔會|有冇|係唔係|得唔得/.test(clause);
    for (const rule of positive) {
      const m = rule.re.exec(clause);
      if (m && !question && !negBefore(clause, m.index, 4)) problems.push(`[${rule.name}] ${clause}`);
    }
    if (available.test(clause)) {
      for (const { id, name } of unshippedNames(context.features)) {
        if (clause.includes(name)) problems.push(`[unshipped feature "${id}" stated as available] ${clause}`);
      }
    }
  }
  return problems;
}

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<\/(p|li|h[1-6]|summary|dt|dd|div|td|th)>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, ' ');
}
// Every visitor-readable string in a data module (skips URLs, code snippets).
const skipKeys = new Set(['snippet', 'url', 'href', 'shaUrl', 'supportUrl', 'sha256', 'id', 'icon', 'color', 'position', 'status', 'kind', 'where']);
function strings(value, out = [], key = '') {
  if (typeof value === 'string') { if (!skipKeys.has(key) && !/^https?:\/\//.test(value)) out.push(value); }
  else if (Array.isArray(value)) value.forEach(v => strings(v, out, key));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) strings(v, out, k);
  return out;
}

async function corpus() {
  const out = [];
  for (const page of pages) out.push({ where: page.file, text: visibleText(await readFile(page.file, 'utf8')) });
  for (const [name, value] of Object.entries(contentModule)) {
    if (typeof value !== 'function' && name !== 'roadmap') strings(value).forEach(text => out.push({ where: `content.js:${name}`, text }));
  }
  // Roadmap phases not in progress describe planned work by definition.
  for (const item of contentModule.roadmap) strings(item).forEach(text => out.push({ where: `content.js:roadmap:${item.phase}`, text, unshippedOk: item.state !== 'now' }));
  for (const [name, value] of Object.entries(queueModule)) {
    if (typeof value !== 'function') strings(value).forEach(text => out.push({ where: `queue.js:${name}`, text }));
  }
  for (const feature of catalog.features) {
    const unshippedOk = ['dev', 'roadmap'].includes(feature.status);
    strings(feature).forEach(text => out.push({ where: `features.js:${feature.id}`, text, unshippedOk }));
  }
  for (const key of ['eyebrow', 'title', 'intro', 'boundary', 'categories', 'notProvided']) {
    strings(catalog[key]).forEach(text => out.push({ where: `features.js:catalog.${key}`, text, unshippedOk: key === 'notProvided' }));
  }
  strings(core).forEach(text => out.push({ where: 'features.js:core', text }));
  // The prepared 0.9.1 wording (not shown while 0.9.1 is not live) is held to the
  // same rules, for both First Cut variants, and so are the release-dependent
  // visitor texts in every state.
  for (const variant of Object.keys(contentModule.firstCutVariants)) {
    const r = { ...contentModule.release091, firstCutVariant: variant };
    for (const feature of applyRelease091(features090, r)) {
      strings(feature).forEach(text => out.push({ where: `features.js:0.9.1:${variant}:${feature.id}`, text, unshippedOk: ['dev', 'roadmap'].includes(feature.status) }));
    }
    const live = { ...r, ready: true, date: '2026-12-08', url: `${contentModule.links.releases}/download/v0.9.1/Twilight-0.9.1.zip`, fileName: 'Twilight-0.9.1.zip', sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${contentModule.links.releases}/download/v0.9.1/Twilight-0.9.1.zip.sha256`, mcp: { ...r.mcp, url: `${contentModule.links.releases}/download/v0.9.1/Twilight-0.9.1.mcpb`, sha256: 'b'.repeat(64) } };
    for (const [key, text] of Object.entries(contentModule.releaseTexts(live))) out.push({ where: `content.js:releaseText:0.9.1:${variant}:${key}`, text });
    contentModule.knownIssuesFor(true, live).forEach(issue => strings(issue).forEach(text => out.push({ where: `content.js:knownIssues:0.9.1:${variant}`, text })));
    contentModule.roadmapFor(true).forEach(item => strings(item).forEach(text => out.push({ where: `content.js:roadmap:0.9.1:${item.phase}`, text, unshippedOk: item.state !== 'now' })));
  }
  // The prepared 0.9.2 wording (not shown while 0.9.2 is not live), for both
  // First Cut variants, held to the same rules.
  for (const variant of Object.keys(contentModule.firstCutVariants)) {
    const r = { ...contentModule.release092, firstCutVariant: variant };
    const base091 = applyRelease091(features090, { ...contentModule.release091, firstCutVariant: variant });
    for (const feature of applyRelease092(base091)) {
      strings(feature).forEach(text => out.push({ where: `features.js:0.9.2:${variant}:${feature.id}`, text, unshippedOk: ['dev', 'roadmap'].includes(feature.status) }));
    }
    const live = { ...r, ready: true, build: 77, date: '2026-12-09', url: `${contentModule.links.releases}/download/v0.9.2/Twilight-0.9.2.zip`, fileName: 'Twilight-0.9.2.zip', sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${contentModule.links.releases}/download/v0.9.2/Twilight-0.9.2.zip.sha256`, mcp: { ...r.mcp, url: `${contentModule.links.releases}/download/v0.9.2/Twilight-0.9.2.mcpb`, sha256: 'b'.repeat(64) } };
    for (const [key, text] of Object.entries(contentModule.releaseTexts(live))) out.push({ where: `content.js:releaseText:0.9.2:${variant}:${key}`, text });
    contentModule.knownIssuesFor(true, live, true).forEach(issue => strings(issue).forEach(text => out.push({ where: `content.js:knownIssues:0.9.2:${variant}`, text })));
    strings(contentModule.upcomingEntry(live)).forEach(text => out.push({ where: `content.js:entry:0.9.2:${variant}`, text }));
  }
  for (const [key, text] of Object.entries(contentModule.releaseTexts(contentModule.release090))) out.push({ where: `content.js:releaseText:0.9.0:${key}`, text });
  return out;
}

test('no false product claims on any page or in the rendered data', async () => {
  const offenders = [];
  for (const { where, text, unshippedOk } of await corpus()) {
    // A dev/roadmap record may describe its own planned behaviour, but the
    // "already available" check still applies to it.
    for (const problem of checkText(text, { unshippedOk })) offenders.push(`${where} ${problem.slice(0, 160)}`);
  }
  assert.deepEqual(offenders, [], `false or unqualified claims:\n${offenders.join('\n')}`);
});

// Synthetic negative controls: false sentences an independent reviewer showed
// slipping through the previous sentence-level checker. Every one must fail.
const falseSentences = [
  'Twilight 通過咗 Apple 公證，唔使再撳仍要打開',
  '而家已經 Apple 公證，App Store 有得下載，仲可以控制相機雲台',
  'LazyCamman 會自動控制你部相機同 gimbal，唔使人手',
  '喺 App Store 下載，唔使錢',
  '有 iPhone 版同 iPad 版，只要 iOS 18',
  '即時辨認講者，準確率 99%，唔會錯',
  'AI 會自動幫你揀 B-roll，唔使自己搵',
  '多機同步誤差保證少過 1 格',
  'Timeline Sync 已經可以用，19 部機一鍵同步',
  '多機同步已經可以用',
  '剪短而家可以用，唔使等',
  'AI First Cut 而家可以用，唔使等',
  '支援 Intel 同 Apple Silicon',
  '有 Windows 版，唔使 Mac',
  '用 Developer ID 簽咗，冇問題',
  '會自動更新，唔使理',
  '完全離線，唔使網絡'
];
// Honest sentences that must stay allowed.
const honestSentences = [
  '目前未經 Apple 公證，亦冇 App Store 版',
  'Twilight 唔會控制相機或雲台',
  'Intel Mac 唔支援',
  '唔會自動揀 B-roll',
  'iPad／iPhone 版屬第二階段（V2）',
  '目標精度係頭、中、尾誤差唔超過 1 格；未經真實多機素材驗收之前，唔當已經做到',
  'Developer ID 同公證未做，稍後處理',
  '唔保證延遲或答案準確度'
];

test('claim checker flags every known false sentence (synthetic negative controls)', () => {
  const missed = falseSentences.filter(sentence => checkText(sentence).length === 0);
  assert.deepEqual(missed, [], `checker missed:\n${missed.join('\n')}`);
});

test('claim checker keeps honest sentences (synthetic positive controls)', () => {
  const flagged = honestSentences.flatMap(sentence => checkText(sentence));
  assert.deepEqual(flagged, []);
});

test('an unshipped feature cannot be called available, even inside its own record', () => {
  assert.ok(checkText('多機聲波同步已經可以用', { unshippedOk: true }).length > 0);
  // An experimental feature that only exists in the 0.9.0 candidate is not "available" either.
  const candidate = catalog.features.find(f => f.id === 'timeline-sync');
  assert.equal(candidate.status, 'experimental');
  assert.equal(candidate.evidence, 'candidate');
  assert.ok(checkText('多機聲波同步已經可以用').length > 0);
  assert.ok(checkText('OBS 自動轉鏡頭而家可以用').length > 0);
  // Flip: once the coordinator marks it beta, the same sentence is allowed.
  const shipped = catalog.features.map(f => (f.id === 'timeline-sync' ? { ...f, status: 'beta', evidence: 'implemented' } : f));
  assert.deepEqual(checkText('多機聲波同步已經可以用', { features: shipped }).filter(p => p.includes('"timeline-sync"')), []);
});

test('outright false phrases never appear', async () => {
  const banned = [/Windows 版/, /盜版|破解|繞過登入|bypass (login|paywall)/i, /@[a-z0-9-]+\.(com|hk|io)\b/i];
  for (const { where, text } of await corpus()) {
    for (const re of banned) assert.doesNotMatch(text, re, `${where} contains ${re}`);
  }
});

test('no em dash or en dash separators in visitor-facing copy', async () => {
  for (const { where, text } of await corpus()) assert.doesNotMatch(text, /[—–]/, `${where} uses an em/en dash`);
});
