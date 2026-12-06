import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { release, releaseIsComplete, releaseIsLive, releaseProblems, releaseText, upcomingEntry, changelog, PLACEHOLDER, mcpClients, mcpClientsLegacy, links, knownIssues, roadmap } from '../content.js';
import { releasePanel, changelogList, mcpTabs, featureCard, badge, esc, categorySections, statusFilter, bakeText } from '../render.js';
import { catalog, core, statusOrder, statuses, featureById } from '../features.js';

const base = `${links.releases}/download/v0.9.0-build75/`;
// Synthetic "ready" release used to exercise the live state. Values are fake.
const synthetic = {
  ...release, ready: true, date: '2026-12-08', url: `${base}Twilight-0.9.0-arm64.zip`, fileName: 'Twilight-0.9.0-arm64.zip',
  sizeLabel: '約 400MB', sha256: 'a'.repeat(64), shaUrl: `${base}Twilight-0.9.0-arm64.zip.sha256`,
  notes: ['改名 Twilight（合成測試）', '可攜式安裝（合成測試）'],
  mcp: { ...release.mcp, url: `${base}Twilight-0.9.0.mcpb`, sha256: 'b'.repeat(64) }
};

test('upcoming 0.9.0 build 75: fixed facts, and every unknown field is an explicit placeholder until live', () => {
  assert.equal(release.version, '0.9.0');
  assert.equal(release.build, 75);
  assert.equal(release.minMacOS, '15.5');
  assert.match(release.arch, /Apple Silicon/);
  assert.match(release.signing, /未經 Apple 公證/);
  assert.match(release.signing, /Open Anyway/);
  if (release.ready) {
    assert.deepEqual(releaseProblems(release), [], 'ready: true needs a complete, consistent release');
  } else {
    for (const key of ['url', 'sha256', 'fileName', 'sizeLabel', 'date', 'shaUrl']) assert.equal(release[key], PLACEHOLDER, key);
  }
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
  assert.deepEqual(changelog.map(entry => entry.build), [75, 74, 55, 44]);
  assert.equal(changelog[0].upcoming, !releaseIsLive(release), 'release.ready and changelog[0].upcoming must agree');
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

test('the 0.9.0 notes are real and each status word matches features.js', () => {
  assert.deepEqual(releaseProblems({ ...synthetic, notes: release.notes }), [], 'notes alone must satisfy the release gate');
  assert.ok(release.notes.length >= 8);
  assert.ok(release.notes.every(note => !note.includes(PLACEHOLDER)));
  // keyword in the bullet -> feature whose status the bullet must state
  const linked = { 'AI 粗剪': 'ai-first-cut', 'Timeline Sync': 'timeline-sync', 'LazyCamman': 'camman-obs-switch', '調色': 'color-log709', '一鍵連接 AI Agent': 'agent-connect', '預設模型': 'model-picker' };
  for (const [keyword, id] of Object.entries(linked)) {
    const bullets = release.notes.filter(note => note.includes(keyword));
    assert.ok(bullets.length > 0, `no note for ${keyword}`);
    const label = statuses[featureById(id).status].label;
    assert.ok(bullets.some(note => note.includes(`（${label}）`)), `${keyword}: note must state 「${label}」 like features.js`);
  }
  // Nothing in the notes may claim a real-world validation that did not happen.
  assert.doesNotMatch(release.notes.join('\n'), /已經驗證|已驗收|現場測試通過|Resolve 入面完美/);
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

test('MCP: 0.9.0 uses the bundled Python and a twilight server; Build 74 snippets are kept as legacy', () => {
  for (const [clients, server] of [[mcpClients, 'twilight'], [mcpClientsLegacy, 'cts-local']]) {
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
  for (const clients of [mcpClients, mcpClientsLegacy]) {
    const html = mcpTabs(clients);
    assert.equal((html.match(/role="tab"/g) || []).length, 4);
    assert.equal((html.match(/role="tabpanel"/g) || []).length, 4);
    assert.equal((html.match(/ hidden>/g) || []).length, 3);
  }
  const ids = [...mcpClients, ...mcpClientsLegacy].map(c => c.id);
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
