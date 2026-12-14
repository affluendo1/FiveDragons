// Run after the protected build, before publishing a 2.1 Pages artefact.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { digest } from './bible51-review-preview.mjs';
import { approveEditorialRelease } from './bible51-release.mjs';

const bank = approveEditorialRelease(JSON.parse(readFileSync('release/policy.json')));
const files = readdirSync('dist', { recursive: true });
const html = readFileSync('dist/index.html', 'utf8');
assert.match(html, /class="edition">2\.1\.0</);
assert.match(html, /BestMove Chess · 2\.1\.0</);
const entry = html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)?.[1];
assert.ok(entry && files.includes(entry));
const js = readFileSync('dist/' + entry, 'utf8');
assert.ok(js.includes(bank.catalogueFingerprint));
assert.ok(js.includes('5.1-connected-resources'));
const rows = bank.groups.flatMap(group => [...group.ordinary, ...group.explain]);
const ids = new Set(rows.map(row => row.candidate_id));
assert.deepEqual(new Set(js.match(/v5\.1\.[\w.-]+/g)), ids);
for (const row of rows) assert.ok(js.includes(row.rowFingerprint), row.candidate_id);
assert.ok(files.includes('jade/stockfish-18-lite-single.wasm') && files.includes('openings.json'));
assert.ok(files.some(path => path.endsWith('.woff2')));
for (const path of files) {
  assert.doesNotMatch(path, /^(release|docs|coach-dialogue|tests)\/|\.map$|\.pgn$|REVIEWED-REDUCTION/);
  if (!/\.(js|html|json)$/.test(path)) continue;
  const code = readFileSync('dist/' + path, 'utf8');
  assert.doesNotMatch(code, /__bestmove-editorial-preview|Unapproved editorial preview|bestMoveReviewDiagnostics|coach-debug|review-debug|Coach Inspector|positive_fixtures|useFingerprint|authorisations/);
  for (const id of code.match(/v5\.1\.[\w.-]+/g) ?? []) assert.ok(ids.has(id), id);
}
console.log({ entry, sha256: digest(js), fingerprint: bank.catalogueFingerprint,
  ids: ids.size, profiles: bank.groups.length, uses: rows.length });
