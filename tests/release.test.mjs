import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { release, releaseIsComplete, changelog, PLACEHOLDER, mcpClients, links, knownIssues, roadmap } from '../content.js';
import { releasePanel, changelogList, mcpTabs, featureCard, badge, esc, categorySections, statusFilter } from '../render.js';
import { catalog, core, statusOrder } from '../features.js';

test('upcoming 0.9.0 build 75 keeps every unknown field as an explicit placeholder', () => {
  assert.equal(release.version, '0.9.0');
  assert.equal(release.build, 75);
  assert.equal(release.minMacOS, '15.5');
  assert.match(release.arch, /Apple Silicon/);
  assert.match(release.signing, /未經 Apple 公證/);
  assert.match(release.signing, /Open Anyway/);
  if (release.ready) {
    assert.ok(releaseIsComplete(release), 'ready release must have real url, file, size, date and a 64-hex SHA-256');
  } else {
    for (const key of ['url', 'sha256', 'fileName', 'sizeLabel', 'date', 'shaUrl']) {
      assert.ok(release[key] === PLACEHOLDER || release[key].length > 0, key);
    }
  }
});

test('a ready release refuses placeholders and malformed hashes (synthetic cases)', () => {
  const filled = { ...release, ready: true, date: '2026-12-07', url: 'https://github.com/x/y/releases/download/v/Twilight.zip', fileName: 'Twilight.zip', sizeLabel: '約 200MB', sha256: 'a'.repeat(64), shaUrl: 'https://github.com/x/y/releases/download/v/Twilight.zip.sha256' };
  assert.equal(releaseIsComplete(filled), true);
  assert.equal(releaseIsComplete({ ...filled, sha256: PLACEHOLDER }), false);
  assert.equal(releaseIsComplete({ ...filled, sha256: 'A'.repeat(64) }), false);
  assert.equal(releaseIsComplete({ ...filled, sha256: 'a'.repeat(63) }), false);
  assert.equal(releaseIsComplete({ ...filled, url: 'http://insecure.example/zip' }), false);
  assert.equal(releaseIsComplete({ ...filled, date: PLACEHOLDER }), false);

  const readyHtml = releasePanel(filled);
  assert.match(readyHtml, /data-release-ready="true"/);
  assert.ok(readyHtml.includes(`href="${filled.url}"`));
  assert.ok(readyHtml.includes('a'.repeat(64)));
  // ready:true with a placeholder still renders the closed state.
  const halfHtml = releasePanel({ ...filled, sha256: PLACEHOLDER });
  assert.match(halfHtml, /data-release-ready="false"/);
  assert.doesNotMatch(halfHtml, /<a [^>]*data-release-download/);
});

test('the placeholder text never leaks onto the public page', () => {
  const html = releasePanel(release);
  assert.ok(!html.includes(PLACEHOLDER));
  assert.match(html, /發佈時公佈/);
  assert.match(html, /macOS 15\.5 或以上/);
  assert.ok(!changelogList(changelog).includes(PLACEHOLDER));
});

test('changelog runs newest first: 0.9.0 (75) upcoming, then 74, 55, 44', () => {
  assert.deepEqual(changelog.map(entry => entry.build), [75, 74, 55, 44]);
  assert.equal(changelog[0].upcoming, true);
  assert.ok(changelog.slice(1).every(entry => !entry.upcoming && /^2026-\d\d-\d\d$/.test(entry.date)));
  const dates = changelog.slice(1).map(entry => entry.date);
  assert.deepEqual([...dates].sort().reverse(), dates);
  assert.equal(changelog[1].sha256, '15632430fb740c3fd36d29b5a3e4c317f9fc01c738a26e16e4c84d8ee8c2cf74');
  assert.equal(changelog[2].sha256, '07617a96d219146f0f486b51f64febb35fe8f0041bb8bf4acada74ec5de544e5');
  for (const entry of changelog) assert.ok(entry.items.length >= 2);
  assert.match(changelog[0].items.join(''), /以發佈時功能頁狀態為準/);
});

test('MCP setup covers Claude Code, Claude Desktop, Codex and Cursor with correct config shapes', () => {
  assert.deepEqual(mcpClients.map(c => c.id), ['claude-code', 'claude-desktop', 'codex', 'cursor']);
  for (const client of mcpClients) {
    assert.match(client.snippet, /cts-mcp-stdio\.py/);
    if (client.kind === 'json') {
      const parsed = JSON.parse(client.snippet);
      assert.ok(parsed.mcpServers['cts-local'].command);
      assert.ok(Array.isArray(parsed.mcpServers['cts-local'].args));
    }
  }
  assert.match(mcpClients.find(c => c.id === 'codex').snippet, /^\[mcp_servers\.cts-local\]/);
  assert.match(mcpClients.find(c => c.id === 'claude-code').snippet, /^claude mcp add --scope user cts-local -- /);
  const html = mcpTabs(mcpClients);
  assert.equal((html.match(/role="tab"/g) || []).length, 4);
  assert.equal((html.match(/role="tabpanel"/g) || []).length, 4);
  assert.equal((html.match(/ hidden>/g) || []).length, 3);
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
