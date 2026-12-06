// Bans false product claims anywhere a visitor can read them: page HTML and the
// data files the pages render. A risky topic may only appear in a sentence that
// also carries a negation or an honest status qualifier.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pages } from '../nav.js';

const dataFiles = ['content.js', 'features.js', 'queue.js'];

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/g, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ');
}
function dataText(js) {
  // Judge each source line as one unit: a feature record lives on one line, so
  // its status ('dev', 'roadmap') and conditions give the sentence its context.
  return js.split('\n').filter(line => !line.trim().startsWith('//')).join('\n');
}
const sentences = text => text.split(/[。！？\n；]|(?<=[.!?])\s/).map(s => s.trim()).filter(Boolean);

// Topics that must never be stated as true for the shipped product.
const risky = [
  { name: 'Apple notarization', re: /公證|notari[sz]/i },
  { name: 'App Store', re: /App\s*Store/i },
  { name: 'Developer ID signing', re: /Developer ID/i },
  { name: 'camera / gimbal control', re: /gimbal|雲台|控制相機|camera control/i },
  { name: 'live recognition', re: /即時辨認|live recognition|real-time recognition/i },
  { name: 'iPad / iPhone app', re: /iPad|iPhone/ },
  { name: 'Intel support', re: /Intel/ },
  { name: 'Windows support', re: /Windows/ },
  { name: 'auto B-roll', re: /B-roll/i },
  { name: 'automatic OTA update', re: /自動更新|OTA|auto[- ]update/i },
  { name: 'accuracy guarantee', re: /準確率|100%|零錯誤|保證準確|guarantee/i },
  { name: 'fully offline promise', re: /完全離線|完全無網絡|100% offline|fully offline/i },
  { name: 'cloud processing', re: /雲端處理|上傳到雲|cloud processing/i }
];
// Negations and status qualifiers that make a sentence honest.
const qualifier = /未|唔|冇|無法|不|沒有|非|開發中|路線圖|實驗|目標|V2|第二階段|計劃|稍後|status: '(dev|roadmap)'|deferred|not\b|no\b|isn't|without|only|只/i;

async function corpus() {
  const out = [];
  for (const page of pages) out.push([page.file, visibleText(await readFile(page.file, 'utf8'))]);
  for (const file of dataFiles) out.push([file, dataText(await readFile(file, 'utf8')), 'lines']);
  return out;
}

test('risky product topics only appear with a negation or honest qualifier', async () => {
  const offenders = [];
  for (const [file, text, unit] of await corpus()) {
    for (const sentence of unit === 'lines' ? text.split('\n') : sentences(text)) {
      for (const topic of risky) {
        if (topic.re.test(sentence) && !qualifier.test(sentence)) offenders.push(`${file} [${topic.name}]: ${sentence.slice(0, 120)}`);
      }
    }
  }
  assert.deepEqual(offenders, [], `unqualified claims:\n${offenders.join('\n')}`);
});

test('outright false phrases never appear', async () => {
  const banned = [
    /已(經)?(通過)?\s*(Apple\s*)?公證/, /Apple 已公證/, /notarized by Apple/i, /Download on the (Mac )?App Store/i,
    /自動控制(相機|雲台|gimbal)/, /(?<!唔|未|不)支援 Intel/, /Windows 版/, /即時辨認結果準確/,
    /盜版|破解|繞過登入|bypass (login|paywall)/i, /(?<!唔)保證.{0,6}(準確|延遲)/, /@[a-z0-9-]+\.(com|hk|io)\b/i
  ];
  for (const [file, text] of await corpus()) {
    for (const re of banned) assert.doesNotMatch(text, re, `${file} contains ${re}`);
  }
});

test('the claim checker itself catches a false sentence (synthetic negative control)', () => {
  const fake = '而家已經 Apple 公證，App Store 有得下載，仲可以控制相機雲台';
  const flagged = sentences(fake).flatMap(s => risky.filter(t => t.re.test(s) && !qualifier.test(s)).map(t => t.name));
  assert.ok(flagged.includes('Apple notarization'));
  assert.ok(flagged.includes('App Store'));
  assert.ok(flagged.includes('camera / gimbal control'));
  const honest = '目前未經 Apple 公證，亦冇 App Store 版';
  assert.deepEqual(sentences(honest).flatMap(s => risky.filter(t => t.re.test(s) && !qualifier.test(s))), []);
});

test('no em dash or en dash separators in visitor-facing copy', async () => {
  for (const [file, text] of await corpus()) assert.doesNotMatch(text, /[—–]/, `${file} uses an em/en dash`);
});
