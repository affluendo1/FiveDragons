import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { buildBible51ReviewPreview, fingerprint } from '../scripts/bible51-review-preview.mjs';

import test from 'node:test';
import assert from 'node:assert/strict';
import { approveEditorialRelease, proposeEditorialRelease } from '../scripts/bible51-release.mjs';
import { installedEditorialBank } from '../pavilion/coach-editorial-installation.js';

const { version } = JSON.parse(readFileSync('package.json'));
if (version.startsWith('2.1.2-')) {
  test('the 2.1.2 engineering branch cannot install the 2.1.1 approvals', () => {
    const policy = JSON.parse(readFileSync('release/policy.json'));
    assert.throws(() => approveEditorialRelease(policy), /Changed source or implementation/);
    assert.equal(installedEditorialBank, undefined);
  });
} else {
  historicalApprovalTests();
}

function historicalApprovalTests() {
  const proposal = proposeEditorialRelease();
  const { catalogueFingerprint, identity, packet } = proposal;
  const authorisations = identity.rows.map(row => ({ ...row, reviewer: 'Unit test fixture only', date: '2020-01-01' }));
  const policy = { mode: 'connected-coach', catalogueFingerprint, authorisations };

  test('the default build has no editorial installation and the old approval cannot activate it', () => {
    assert.equal(installedEditorialBank, undefined);
    assert.throws(() => approveEditorialRelease({ mode: 'approved', catalogueFingerprint, authorisations }, proposal), /stale/);
    assert.throws(() => approveEditorialRelease({ ...policy, catalogueFingerprint: packet.fingerprint }, proposal), /stale/);
    assert.throws(() => approveEditorialRelease({ ...policy, authorisations: authorisations.slice(1) }, proposal), /stale/);
  });

  test('the production compiler checks distinct row receipts and exact permitted uses', () => {
    const [first, ...rest] = authorisations;
    for (const broken of [{ ...first, useFingerprint: 'stale' }, { ...first, rowFingerprint: 'stale' },
      { ...first, date: '2024-02-30' }, rest[0]]) {
      assert.throws(() => approveEditorialRelease({ ...policy, authorisations: [broken, ...rest] }, proposal),
        /Invalid Connected Coach authorisation/);
    }
    const compiled = approveEditorialRelease(policy, proposal);
    assert.equal(compiled.activation, 'approved');
    assert.equal(compiled.catalogueFingerprint, catalogueFingerprint);
    const firstRow = compiled.groups[0].ordinary[0];
    assert.equal(firstRow.rowFingerprint, first.rowFingerprint);
    assert.equal(firstRow.template, packet.groups[0].ordinary[0].template);
    assert.equal(firstRow.positive_fixtures, undefined);
    assert.ok(!compiled.groups.some(group => group.branch === 'summary'));
  });

  const decision = JSON.parse(gunzipSync(readFileSync(new URL(
    '../release/connected-coach-2.1/REVIEWED-REDUCTION.json.gz', import.meta.url))));

  test('the reviewed release only removes the eight rejected rows and their reciprocal links', () => {
    const source = buildBible51ReviewPreview();
    const excluded = new Set(decision.excludedIds);
    assert.equal(excluded.size, 8);
    assert.equal(packet.groups.length, 48);
    assert.equal(packet.activation, 'development-only');
    assert.equal(identity.rows.length, 872);
    assert.equal(proposal.review.flatMap(item => item.uses).length, 882);
    assert.equal(proposal.review.filter(item => item.row.scenario === 'defend-the-priest').length, 79);
    const changed = decision.retainedRows.filter(row =>
      row.originalUseFingerprint !== row.reviewedReducedUseFingerprint).map(row => row.id);
    assert.equal(changed.length, 8);
    assert.deepEqual(changed.sort(), [...decision.changedRetainedUseFingerprints].sort());
    assert.deepEqual(packet.groups, source.groups.map(group => ({
      ...group, ordinary: group.ordinary.filter(row => !excluded.has(row.candidate_id)),
      explain: group.explain.filter(row => !excluded.has(row.candidate_id)),
    })));
    for (const { row, uses } of proposal.review) {
      const reviewed = decision.retainedRows.find(item => item.id === row.candidate_id);
      assert.deepEqual(uses, reviewed.uses);
      assert.equal(fingerprint(uses), reviewed.reviewedReducedUseFingerprint);
      for (const use of uses) {
        if (row.scenario === 'defend-the-priest') assert.equal(use.explain, 'independent-played-position');
        else assert.ok(use.links.length);
        assert.ok(use.links.every(id => !excluded.has(id)));
      }
    }
  });

  test('neither the prior 880-row identity nor a single stale association can activate the reduction', () => {
    assert.throws(() => approveEditorialRelease({ ...policy,
      catalogueFingerprint: decision.originalCatalogueFingerprint }, proposal), /stale/);
    for (const id of decision.changedRetainedUseFingerprints) {
      const previous = decision.retainedRows.find(row => row.id === id).originalUseFingerprint;
      const stale = authorisations.map(row => row.id === id ? { ...row, useFingerprint: previous } : row);
      assert.throws(() => approveEditorialRelease({ ...policy, authorisations: stale }, proposal),
        /Invalid Connected Coach authorisation/);
    }
  });

  test('installed production inventory matches the authenticated reduction and rejects 2.0 receipts', () => {
    const approved = JSON.parse(readFileSync('release/policy.json'));
    const previous = JSON.parse(readFileSync('release/2.0.0-policy.json'));
    assert.throws(() => approveEditorialRelease(previous), /stale/);
    assert.equal(approved.authentication.url, 'https://github.com/affluendo1/FiveDragons/pull/1#issuecomment-7682229445');
    assert.equal(approved.authentication.login, 'affluendo1');
    assert.ok(approved.authentication.body.includes(catalogueFingerprint));
    assert.deepEqual(approved.authorisations, identity.rows.map(row => ({
      ...row, reviewer: decision.reviewer, date: decision.date,
    })));
    const bank = approveEditorialRelease(approved);
    assert.equal(bank.activation, 'approved');
    assert.equal(bank.catalogueFingerprint, catalogueFingerprint);
    for (const id of decision.excludedIds) assert.ok(!JSON.stringify(bank).includes(id));
  });
}
