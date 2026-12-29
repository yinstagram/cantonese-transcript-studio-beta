import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { release, release090, release091, release091Notes, release092, release092Notes, release0100, release0100Notes, firstCutVariants, firstCutText, isNext, isNext092, isNext0100, releaseIsComplete, releaseIsLive, releaseProblems, releaseText, upcomingEntry, changelog, PLACEHOLDER, mcpClients, links, knownIssues, knownIssuesFor, roadmap, roadmapFor } from '../content.js';
import { releasePanel, changelogList, mcpTabs, featureCard, badge, esc, categorySections, statusFilter, bakeText } from '../render.js';
import { catalog, core, statusOrder, statuses, featureById, features090, applyRelease091, applyRelease092, applyRelease0100 } from '../features.js';

const base = `${links.releases}/download/v0.9.0-build75/`;
// Synthetic "ready" release used to exercise the live state. Values are fake.
const synthetic = {
  ...release090, ready: true, date: '2026-12-08', url: `${base}Twilight-0.9.0-arm64.zip`, fileName: 'Twilight-0.9.0-arm64.zip',
  sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${base}Twilight-0.9.0-arm64.zip.sha256`,
  notes: ['改名 Twilight（合成測試）', '可攜式安裝（合成測試）'],
  mcp: { ...release.mcp, url: `${base}Twilight-0.9.0.mcpb`, sha256: 'b'.repeat(64) }
};

test('0.9.0 build 75 is final and live; 0.9.1 build 76 is prepared with explicit placeholders until its fields are filled', () => {
  assert.equal(release090.version, '0.9.0');
  assert.equal(release090.build, 75);
  assert.equal(release090.ready, true);
  assert.deepEqual(releaseProblems(release090), [], '0.9.0 stays a complete live release');
  assert.equal(release090.minMacOS, '15.5');
  assert.match(release090.arch, /Apple Silicon/);
  assert.match(release090.signing, /未經 Apple 公證/);
  assert.match(release090.signing, /Open Anyway/);

  assert.equal(release091.version, '0.9.1');
  assert.equal(release091.build, 76);
  assert.equal(release091.since091, true);
  assert.equal(release091.minMacOS, '15.5');
  assert.match(release091.arch, /Apple Silicon/);
  assert.match(release091.signing, /未經 Apple 公證/);
  assert.match(release091.signing, /Open Anyway/);
  if (release091.ready) {
    assert.deepEqual(releaseProblems(release091), [], 'ready: true needs a complete, consistent 0.9.1 release');
  } else {
    // Prepared, not live: every unknown field is an explicit placeholder.
    for (const key of ['url', 'sha256', 'fileName', 'sizeLabel', 'date', 'shaUrl']) assert.equal(release091[key], PLACEHOLDER, key);
    assert.equal(release091.mcp.url, PLACEHOLDER);
    assert.equal(release091.mcp.sha256, PLACEHOLDER);
    assert.equal(isNext, false, 'an unfilled 0.9.1 must never become the current release');
    assert.equal(release, release090);
  }
  // The site keys on exactly one release: the newest complete and ready one.
  assert.equal(release, releaseIsLive(release0100) ? release0100 : releaseIsLive(release092) ? release092 : releaseIsLive(release091) ? release091 : release090);
  assert.equal(isNext, release !== release090);
  assert.equal(isNext0100, release === release0100);
  assert.equal(isNext092, release === release092 || release === release0100);
});

test('0.9.2 is prepared with explicit placeholders and never becomes current until its fields are filled', () => {
  assert.equal(release092.version, '0.9.2');
  assert.equal(release092.since091, true);
  assert.equal(release092.since092, true);
  assert.equal(release092.minMacOS, '15.5');
  assert.match(release092.arch, /Apple Silicon/);
  assert.match(release092.signing, /未經 Apple 公證/);
  assert.match(release092.signing, /Open Anyway/);
  assert.deepEqual(Object.keys(firstCutVariants).includes(release092.firstCutVariant), true);
  if (release092.ready) {
    assert.deepEqual(releaseProblems(release092), [], 'ready: true needs a complete, consistent 0.9.2 release');
  } else {
    for (const key of ['build', 'url', 'sha256', 'fileName', 'sizeLabel', 'date', 'shaUrl']) assert.equal(release092[key], PLACEHOLDER, key);
    assert.equal(release092.mcp.url, PLACEHOLDER);
    assert.equal(release092.mcp.sha256, PLACEHOLDER);
    assert.equal(release092.firstCutVariant, 'not-bundled', 'nobody has checked the 0.9.2 ZIP for llama-server');
    assert.equal(releaseIsLive(release092), false);
    assert.equal(isNext092, false, 'an unfilled 0.9.2 must never become the current release');
    assert.ok(releaseProblems(release092).includes('build not filled (integer)'));
  }
  // 0.9.1 stays the current download until 0.9.2 is flipped.
  if (!releaseIsLive(release092)) assert.equal(release.version, release091.ready ? '0.9.1' : '0.9.0');
});

test('a ready release refuses placeholders, foreign hosts and inconsistent fields (synthetic cases)', () => {
  assert.deepEqual(releaseProblems(synthetic), []);
  assert.equal(releaseIsLive(synthetic), true);
  assert.equal(releaseIsLive({ ...synthetic, ready: false }), false);
  const bad = {
    'placeholder sha': { sha256: PLACEHOLDER },
    'uppercase sha': { sha256: 'A'.repeat(64) },
    'short sha': { sha256: 'a'.repeat(63) },
    'http url': { url: 'http://insecure.example/zip', shaUrl: 'http://insecure.example/zip.sha256' },
    'foreign host': { url: 'https://example.com/Twilight-0.9.0-arm64.zip', shaUrl: 'https://example.com/Twilight-0.9.0-arm64.zip.sha256' },
    'foreign sha url': { shaUrl: 'https://example.com/x.sha256' },
    'file name mismatch': { fileName: 'Other.zip' },
    'placeholder date': { date: PLACEHOLDER },
    'free text date': { date: '十二月' },
    'placeholder notes': { notes: [PLACEHOLDER] },
    'one note': { notes: ['只有一點'] },
    'mcp placeholder': { mcp: { ...synthetic.mcp, url: PLACEHOLDER } },
    'mcp not mcpb': { mcp: { ...synthetic.mcp, url: `${base}Twilight.zip` } },
    'mcp bad sha': { mcp: { ...synthetic.mcp, sha256: 'xyz' } }
  };
  for (const [name, patch] of Object.entries(bad)) {
    assert.equal(releaseIsComplete({ ...synthetic, ...patch }), false, name);
    assert.match(releasePanel({ ...synthetic, ...patch }), /data-release-ready="false"/, name);
  }
  assert.equal(releaseIsComplete({ ...synthetic, mcp: null }), true, 'mcp: null means no separate .mcpb');
});

test('release panel: closed state hides placeholders; live state shows file, hash, .sha256 link and .mcpb', () => {
  const html = releasePanel(release);
  assert.ok(!html.includes(PLACEHOLDER));
  assert.match(html, /macOS 15\.5 或以上/);
  if (releaseIsLive(release)) assert.ok(html.includes(release.sha256));
  else { assert.match(html, /發佈時公佈/); assert.doesNotMatch(html, /<a [^>]*data-release-download/); }

  const live = releasePanel(synthetic);
  assert.match(live, /data-release-ready="true"/);
  assert.ok(live.includes(`href="${synthetic.url}"`));
  assert.ok(live.includes(`href="${synthetic.shaUrl}"`));
  assert.ok(live.includes(`href="${synthetic.mcp.url}"`));
  assert.ok(live.includes('a'.repeat(64)) && live.includes('b'.repeat(64)));
  assert.doesNotMatch(live, /發佈時公佈/);
  assert.doesNotMatch(releasePanel({ ...synthetic, mcp: null }), /data-release-mcp/);
});

test('changelog: newest first, and the 0.9.0 entry follows the release switch', () => {
  assert.deepEqual(changelog.map(entry => entry.build), [...(releaseIsLive(release0100) ? [104] : []), ...(releaseIsLive(release092) ? [release092.build] : []), ...(releaseIsLive(release091) ? [76] : []), 75, 74, 55, 44]);
  assert.equal(changelog[0].upcoming, !releaseIsLive(release), 'release.ready and changelog[0].upcoming must agree');
  assert.equal(changelog.find(entry => entry.build === 75).upcoming, false, '0.9.0 is released history');
  const dated = changelog.filter(entry => !entry.upcoming);
  assert.ok(dated.every(entry => /^20\d\d-\d\d-\d\d$/.test(entry.date)));
  const dates = dated.map(entry => entry.date);
  assert.deepEqual([...dates].sort().reverse(), dates);
  const byBuild = Object.fromEntries(changelog.map(entry => [entry.build, entry]));
  assert.equal(byBuild[74].sha256, '15632430fb740c3fd36d29b5a3e4c317f9fc01c738a26e16e4c84d8ee8c2cf74');
  assert.equal(byBuild[55].sha256, '07617a96d219146f0f486b51f64febb35fe8f0041bb8bf4acada74ec5de544e5');
  for (const entry of changelog) assert.ok(entry.items.length >= 2);
  assert.ok(!changelogList(changelog).includes(PLACEHOLDER));

  const pending = upcomingEntry({ ...synthetic, ready: false });
  assert.equal(pending.upcoming, true);
  assert.match(pending.summary, /以發佈時.*為準/);
  assert.deepEqual(pending.items, synthetic.notes);
  const shipped = upcomingEntry(synthetic);
  assert.equal(shipped.upcoming, false);
  assert.equal(shipped.date, '2026-12-08');
  assert.deepEqual(shipped.items, synthetic.notes);
  assert.equal(shipped.sha256, synthetic.sha256);
  assert.doesNotMatch(changelogList([shipped]), /準備中/);
});

// keyword in the bullet -> feature whose status the bullet must state
function checkNotes(notes, features, linked) {
  assert.ok(notes.every(note => !note.includes(PLACEHOLDER)));
  for (const [keyword, id] of Object.entries(linked)) {
    const bullets = notes.filter(note => note.includes(keyword));
    assert.ok(bullets.length > 0, `no note for ${keyword}`);
    const label = statuses[featureById(id, features).status].label;
    assert.ok(bullets.some(note => note.includes(`（${label}）`)), `${keyword}: note must state 「${label}」 like features.js`);
  }
  // Nothing in the notes may claim a real-world validation that did not happen.
  assert.doesNotMatch(notes.join('\n'), /已經驗證|已驗收|現場測試通過|Resolve 入面完美/);
}

test('the 0.9.0 notes are real and each status word matches features.js', () => {
  assert.deepEqual(releaseProblems({ ...synthetic, notes: release090.notes }), [], 'notes alone must satisfy the release gate');
  assert.ok(release090.notes.length >= 8);
  checkNotes(release090.notes, features090, { 'AI 粗剪': 'ai-first-cut', 'Timeline Sync': 'timeline-sync', 'LazyCamman': 'camman-obs-switch', '調色': 'color-log709', '一鍵連接 AI Agent': 'agent-connect', '預設模型': 'model-picker' });
});

test('the 0.9.1 notes: both First Cut variants are real, honest and match the 0.9.1 feature statuses', () => {
  assert.deepEqual(Object.keys(firstCutVariants), ['not-bundled', 'bundled']);
  // Build 76 ZIP really contains Contents/Resources/Tools/llama-server (checked with unzip -l at release time).
  assert.equal(release091.firstCutVariant, 'bundled', 'Build 76 bundles llama-server, so the bundled wording is the live one');
  assert.deepEqual(release091.notes, release091Notes('bundled'));
  for (const variant of Object.keys(firstCutVariants)) {
    const notes = release091Notes(variant);
    assert.deepEqual(releaseProblems({ ...synthetic, notes }), [], `${variant}: notes satisfy the release gate`);
    assert.ok(notes.length >= 8, variant);
    assert.ok(notes.includes(firstCutVariants[variant].note), `${variant}: the variant note is in the notes`);
    const features = applyRelease091(features090, { ...release091, firstCutVariant: variant });
    checkNotes(notes, features, { 'AI 粗剪': 'ai-first-cut', 'Timeline Sync': 'sync-audio-pick', 'LazyCamman': 'camman-overlap', '一鍵連接 AI Agent': 'agent-connect' });
    // Nothing is promoted to Beta without field validation.
    for (const id of ['ai-first-cut', 'sync-audio-pick', 'camman-overlap', 'agent-connect']) assert.equal(featureById(id, features).status, 'experimental', `${variant}: ${id}`);
  }
  // The two variants must really differ on whether llama-server is in the ZIP.
  assert.match(firstCutVariants['not-bundled'].note, /未內置 llama-server/);
  assert.match(firstCutVariants['bundled'].note, /內置 llama-server/);
  assert.doesNotMatch(firstCutVariants['bundled'].note, /未內置/);
  assert.match(firstCutVariants['not-bundled'].note, /LM Studio、Ollama 或者 llama\.cpp/);
  // The model-scoring claim is limited: one real interview, not shown better than the offline scorer.
  for (const variant of Object.values(firstCutVariants)) assert.match(variant.note, /未證明更好/);
  // The overlap detector is opt-in, off by default, never live-tested.
  const overlap = release091Notes('not-bundled').find(note => note.startsWith('LazyCamman'));
  assert.match(overlap, /預設關閉/);
  assert.match(overlap, /從未喺真正嘅 OBS 或現場試過/);
  assert.throws(() => firstCutText('note', { firstCutVariant: 'nope' }));
});

test('the 0.9.2 notes are real, honest and each status word matches the 0.9.2 features', () => {
  const notes = release092Notes();
  assert.deepEqual(release092.notes, notes);
  assert.ok(notes.length >= 5);
  assert.deepEqual(releaseProblems({ ...synthetic, notes }), [], 'notes satisfy the release gate');
  for (const variant of Object.keys(firstCutVariants)) {
    const features = applyRelease092(applyRelease091(features090, { ...release091, firstCutVariant: variant }));
    checkNotes(notes, features, { '即時字幕保存錄音': 'live-recording', 'Timeline Sync 機位分組': 'sync-camera-grouping', '打開舊粗剪': 'firstcut-reopen' });
    for (const id of ['live-recording', 'sync-camera-grouping', 'firstcut-reopen']) {
      assert.equal(featureById(id, features).status, 'experimental', id);
      assert.equal(featureById(id, features).evidence, 'candidate', id);
      assert.match(featureById(id, features).conditions, /未/, `${id} says what was not tested`);
    }
    // The old "text only" statements are gone from the 0.9.2 catalog.
    assert.doesNotMatch(featureById('live-session-archive', features).conditions, /只保存字幕同 AI 提示嘅文字，唔保存原始錄音/);
    assert.match(featureById('live-session-archive', features).conditions, /0\.9\.1 或之前唔保存原始錄音/);
    assert.match(featureById('live-recording', features).conditions, /取消場次會連錄音一齊刪走/);
    assert.match(featureById('live-recording', features).conditions, /冇自動清理/);
    assert.match(featureById('sync-camera-grouping', features).conditions, /介面未有/);
  }
  const text = notes.join('\n');
  assert.match(text, /只存文字（唔存錄音）/);
  assert.match(text, /撳取消會連錄音一齊刪走/);
  assert.match(text, /場次出錯就保留錄音/);
  assert.match(text, /未用真實麥克風/);
  assert.match(text, /未用真實 Sony/);
  assert.match(text, /未喺螢幕上試過/);
  assert.match(text, /再試一次/);
  assert.doesNotMatch(text, /Beta 版已經|已經喺真實|現場驗收通過/);
});

test('0.9.2 only changes visitor text once it is live (synthetic live 0.9.2); 0.9.1 text is unchanged', () => {
  const live092 = { ...release092, ready: true, build: 77, date: '2026-12-09', url: `${base}Twilight-0.9.2-build77-arm64.zip`, fileName: 'Twilight-0.9.2-build77-arm64.zip', sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${base}Twilight-0.9.2-build77-arm64.zip.sha256`, mcp: { ...release092.mcp, url: `${base}Twilight-0.9.2.mcpb`, sha256: 'b'.repeat(64) } };
  const live091 = { ...release091, ready: true, date: '2026-12-08', url: `${base}Twilight-0.9.1-build76-arm64.zip`, fileName: 'Twilight-0.9.1-build76-arm64.zip', sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${base}Twilight-0.9.1-build76-arm64.zip.sha256`, mcp: { ...release091.mcp, url: `${base}Twilight-0.9.1.mcpb`, sha256: 'b'.repeat(64) } };
  assert.deepEqual(releaseProblems(live092), []);
  assert.equal(releaseIsLive(live092), true);
  assert.equal(releaseIsLive({ ...live092, build: PLACEHOLDER }), false, 'an unfilled build keeps 0.9.2 closed');
  const newKeys = ['live-guide-save', 'sync-guide-sources', 'firstcut-guide-reopen', 'privacy-live-record'];
  for (const key of ['mcp-step-localapi', 'mcp-trouble', ...newKeys]) {
    assert.notEqual(releaseText(key, live092), releaseText(key, live091), `${key} differs in 0.9.2`);
    assert.equal(releaseText(key, { ...live092, ready: false }), releaseText(key, release090), `${key} unchanged while 0.9.2 is not live`);
  }
  for (const key of newKeys) assert.equal(releaseText(key, live091), releaseText(key, release090), `${key}: 0.9.1 keeps the 0.9.0 wording`);
  // 0.9.1 wording is kept inside 0.9.2.
  for (const key of ['sync-guide-export', 'firstcut-guide-strict', 'camman-guide-overlap']) assert.equal(releaseText(key, live092), releaseText(key, live091), key);
  assert.match(releaseText('mcpb-name', live092), /^Twilight-0\.9\.2\.mcpb$/);
  assert.match(releaseText('sha-command', live092), /Twilight-0\.9\.2-build77-arm64\.zip$/);
  assert.match(releaseText('fresh-mac', live092), /直接下載 0\.9\.2/);
  // The hint fix: the real section name, not 「本機 API」.
  assert.match(releaseText('mcp-trouble', live092), /Local API／Apple Shortcuts.*容許本機自動化/);
  assert.doesNotMatch(releaseText('mcp-trouble', live092), /設定 → 本機 API/);
  assert.match(releaseText('mcp-step-localapi', live092), /Local API／Apple Shortcuts/);
  // Live recording wording.
  assert.match(releaseText('live-guide-save', release090), /目前版本唔會另外保存原始錄音/);
  assert.doesNotMatch(releaseText('live-guide-save', live092), /唔會另外保存原始錄音/);
  assert.match(releaseText('live-guide-save', live092), /只存文字（唔存錄音）/);
  assert.match(releaseText('live-guide-save', live092), /撳取消會連錄音一齊刪走/);
  assert.match(releaseText('live-guide-save', live092), /未用真實麥克風/);
  assert.doesNotMatch(releaseText('privacy-live-record', live092), /唔會另外保存原始錄音/);
  assert.match(releaseText('sync-guide-sources', live092), /介面暫時未有/);
  assert.match(releaseText('firstcut-guide-reopen', live092), /未喺螢幕上試過/);
  // Entry, known issues.
  const entry = upcomingEntry(live092);
  assert.equal(entry.upcoming, false);
  assert.equal(entry.version, '0.9.2');
  assert.equal(entry.build, 77);
  assert.deepEqual(entry.items, release092.notes);
  const issues091 = knownIssuesFor(true, live091, false);
  const issues092 = knownIssuesFor(true, live092, true);
  assert.equal(issues092.length, issues091.length + 1);
  assert.ok(issues092.some(i => /預設保存錄音/.test(i.title) && /冇自動清理/.test(i.body)));
  assert.ok(!issues091.some(i => /預設保存錄音/.test(i.title)));
});

test('0.10.0 (Build 104) is a complete release whose notes and texts say what was not tried', () => {
  assert.equal(release0100.version, '0.10.0');
  assert.equal(release0100.build, 104);
  assert.equal(release0100.minMacOS, '15.5');
  assert.match(release0100.arch, /Apple Silicon/);
  assert.match(release0100.signing, /未經 Apple 公證/);
  assert.match(release0100.signing, /Open Anyway/);
  if (release0100.ready) assert.deepEqual(releaseProblems(release0100), []);
  const notes = release0100Notes();
  assert.deepEqual(release0100.notes, notes);
  assert.deepEqual(releaseProblems({ ...synthetic, notes }), [], 'notes satisfy the release gate');
  const next = applyRelease0100(applyRelease092(applyRelease091(features090, { ...release091, firstCutVariant: 'bundled' })));
  checkNotes(notes, next, {
    '我有歌詞／稿': 'script-align', '一鍵剪片（': 'auto-cut', '多機同步（': 'timeline-sync', '搵建議位置': 'sync-bridge',
    '照我剪法': 'ai-first-cut', '搵精華（': 'ai-insights', '剪埋一齊': 'highlight-reel', '我嘅寫法': 'my-style',
    'WhatsApp 語音': 'whatsapp-voice', '即時字幕（': 'live-captions', '一撳接駁 AI 助手（': 'agent-connect'
  });
  const all = notes.join('\n');
  for (const limit of [/未做現場驗收/, /Premiere 同 Final Cut 未試/, /真機拍嘅冇聲片未試/, /未喺現場用真咪高峰驗收/, /更新前請先抄一份/, /唔會自己更新/]) assert.match(all, limit);
  // Text: the 0.10.0 wording is used only while that release is live.
  assert.equal(releaseText('live-guide-save', { ...release0100, ready: false }), releaseText('live-guide-save', release090));
  assert.match(releaseText('live-guide-save', release0100), /一齊搬去垃圾桶/);
  assert.match(releaseText('mcp-trouble', release0100), /容許其他 app 喺呢部 Mac 用 Twilight/);
  assert.match(releaseText('sync-guide-note', release0100), /Premiere 同 Final Cut 未試/);
  assert.match(releaseText('sync-guide-note', release0100), /真實多機拍攝未做完整驗收/);
  assert.match(releaseText('mcpb-name', release0100), /^Twilight-0\.10\.0\.mcpb$/);
  // Known issues a visitor has to see before relying on it.
  const issues = knownIssuesFor(true, release0100, true, true).map(issue => issue.title + issue.body).join('\n');
  for (const issue of [/未經 Apple 公證/, /第二部乾淨 Mac/, /退返 0\.9\.2/, /Premiere 同 Final Cut 未試/, /真機拍嘅冇聲片/, /真咪高峰/, /真正嘅 OBS/, /唔會自己更新/, /匯出掣會灰/]) assert.match(issues, issue);
});

test('release-dependent visitor text flips with the release (synthetic live case)', () => {
  assert.match(releaseText('fresh-mac', { ...synthetic, ready: false }), /請等 0\.9\.0/);
  assert.match(releaseText('fresh-mac', synthetic), /直接下載 0\.9\.0/);
  assert.doesNotMatch(releaseText('mcp-090-note', synthetic), /發佈之後先適用/);
  assert.throws(() => releaseText('nope'));
  for (const feature of catalog.features) assert.equal(bakeText(`status:${feature.id}`, catalog.features), statuses[feature.status].label);
  const devFeature = { ...catalog.features[0], status: 'dev' };
  assert.match(bakeText(`flow:${devFeature.id}`, [devFeature]), /設計流程/);
  assert.doesNotMatch(bakeText(`flow:${devFeature.id}`, [{ ...devFeature, status: 'beta' }]), /設計流程/);
  assert.throws(() => bakeText('status:no-such-feature', catalog.features));
  const issue = knownIssues.find(item => /Build 74/.test(item.title));
  assert.ok(issue.body.includes(releaseText('fresh-mac')));
});

test('0.9.1 only changes visitor text once it is live (synthetic live 0.9.1)', () => {
  const live091 = { ...release091, ready: true, date: '2026-12-08', url: `${base}Twilight-0.9.1-build76-arm64.zip`, fileName: 'Twilight-0.9.1-build76-arm64.zip', sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${base}Twilight-0.9.1-build76-arm64.zip.sha256`, mcp: { ...release091.mcp, url: `${base}Twilight-0.9.1.mcpb`, sha256: 'b'.repeat(64) } };
  assert.deepEqual(releaseProblems(live091), []);
  assert.equal(releaseIsLive(live091), true);
  assert.equal(releaseIsLive(release091), release091.ready === true && releaseIsComplete(release091));
  // Not live: every 0.9.1-only text stays on the 0.9.0 wording.
  for (const key of ['mcp-step-localapi', 'mcp-trouble', 'sync-guide-export', 'sync-guide-note', 'firstcut-guide-strict', 'camman-guide-overlap', 'firstcut-guide-llm', 'requirements-line', 'mcpb-name']) {
    assert.notEqual(releaseText(key, live091), releaseText(key, release090), key);
    assert.equal(releaseText(key, { ...live091, ready: false }), releaseText(key, release090), `${key} unchanged while 0.9.1 is not live`);
  }
  assert.match(releaseText('mcpb-name', live091), /^Twilight-0\.9\.1\.mcpb$/);
  assert.match(releaseText('requirements-line', live091), /^0\.9\.1 可攜式版：macOS 15\.5/);
  assert.match(releaseText('sha-command', live091), /Twilight-0\.9\.1-build76-arm64\.zip$/);
  assert.match(releaseText('fresh-mac', live091), /直接下載 0\.9\.1/);
  // The Local API step: 0.9.0 needs it switched on by hand, 0.9.1's button does it.
  assert.match(releaseText('mcp-step-localapi', release090), /Local API 啟用，按提示重開 App/);
  assert.match(releaseText('mcp-step-localapi', live091), /下一步撳掣會自動開，唔使重開 App/);
  assert.match(releaseText('mcp-trouble', live091), /本機 API.*容許本機自動化/);
  assert.match(releaseText('firstcut-guide-strict', live091), /±1 秒/);
  assert.doesNotMatch(releaseText('firstcut-guide-strict', live091), /±2 秒|23 秒/);
  assert.match(releaseText('sync-guide-note', live091), /約 18 LU 減到約 9 LU/);
  assert.doesNotMatch(releaseText('sync-guide-note', live091), /降噪未做|未修/);
  assert.match(releaseText('camman-guide-overlap', live091), /預設關閉/);
  // First Cut guide text follows the chosen variant.
  assert.match(releaseText('firstcut-guide-llm', { ...live091, firstCutVariant: 'not-bundled' }), /未內置 llama-server/);
  assert.match(releaseText('firstcut-guide-llm', { ...live091, firstCutVariant: 'bundled' }), /內置 llama-server/);
  // Entry, known issues and roadmap.
  const entry = upcomingEntry(live091);
  assert.equal(entry.upcoming, false);
  assert.equal(entry.version, '0.9.1');
  assert.match(entry.title, /0\.9\.1/);
  assert.deepEqual(entry.items, release091.notes);
  const issues090 = knownIssuesFor(false);
  const issues091 = knownIssuesFor(true, live091);
  assert.equal(issues090.length, issues091.length);
  assert.ok(issues091.some(i => /兩人同時講偵測器預設關閉/.test(i.body)));
  assert.ok(!issues090.some(i => /兩人同時講偵測器/.test(i.body)));
  assert.ok(issues091.some(i => i.title === firstCutVariants[live091.firstCutVariant].issue.title));
  assert.match(roadmapFor(true).find(item => item.phase === 'LazyCamman 現場驗收').body, /兩人同時講偵測器/);
  assert.doesNotMatch(roadmapFor(false).find(item => item.phase === 'LazyCamman 現場驗收').body, /兩人同時講偵測器/);
});

test('MCP: 0.9.0 uses the bundled Python and a twilight server; each client has its own snippet', () => {
  for (const [clients, server] of [[mcpClients, 'twilight']]) {
    assert.deepEqual(clients.map(c => c.name), ['Claude Code', 'Claude Desktop', 'Codex', 'Cursor']);
    for (const client of clients) {
      if (client.kind === 'json') {
        const parsed = JSON.parse(client.snippet);
        assert.ok(parsed.mcpServers[server].command);
        assert.ok(Array.isArray(parsed.mcpServers[server].args));
      }
    }
    assert.match(clients.find(c => c.name === 'Codex').snippet, new RegExp(`^\\[mcp_servers\\.${server}\\]`));
    assert.match(clients.find(c => c.name === 'Claude Code').snippet, new RegExp(`^claude mcp add --scope user ${server} -- `));
  }
  for (const client of mcpClients) {
    assert.doesNotMatch(client.snippet, /\/usr\/bin\/python3|你的用戶名|cts-mcp-stdio/, client.id);
    assert.match(client.snippet, /Twilight\.app\/Contents\/Resources\/Runtime\/bin\/python3/);
    assert.match(client.snippet, /Twilight\.app\/Contents\/Resources\/MCP\/twilight_mcp\.py/);
  }
  for (const clients of [mcpClients]) {
    const html = mcpTabs(clients);
    assert.equal((html.match(/role="tab"/g) || []).length, 4);
    assert.equal((html.match(/role="tabpanel"/g) || []).length, 4);
    assert.equal((html.match(/ hidden>/g) || []).length, 3);
  }
  const ids = mcpClients.map(c => c.id);
  assert.equal(new Set(ids).size, ids.length, 'tab ids must be unique on the guides page');
});

test('renderers escape content and render one card per feature', () => {
  assert.equal(esc('<a href="x">&\''), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;');
  const evil = { id: 'x', status: 'beta', title: '<img src=x onerror=alert(1)>', situation: 's', input: 'i', output: 'o', conditions: 'c' };
  assert.doesNotMatch(featureCard(evil), /<img src=x/);
  assert.throws(() => badge('done'));
  const html = categorySections(catalog, core);
  assert.equal((html.match(/class="tw-feature"/g) || []).length, catalog.features.length);
  const filter = statusFilter(catalog.features);
  assert.equal((filter.match(/data-filter=/g) || []).length, statusOrder.length + 1);
});

test('known issues, roadmap and feedback links stay honest', async () => {
  assert.ok(knownIssues.some(issue => /公證/.test(issue.title)));
  assert.ok(knownIssues.some(issue => /Intel/.test(issue.title)));
  assert.ok(roadmap.some(item => /iPad/.test(item.phase)));
  const faq = await readFile('faq.html', 'utf8');
  assert.ok(faq.includes(links.newIssue));
  for (const file of ['faq.html', 'privacy.html', 'guides.html']) {
    assert.doesNotMatch(await readFile(file, 'utf8'), /mailto:/, `${file}: no invented emails`);
  }
});
