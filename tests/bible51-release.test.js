import test from 'node:test';
import assert from 'node:assert/strict';
import { approveEditorialRelease, proposeEditorialRelease } from '../scripts/bible51-release.mjs';
import { installedEditorialBank } from '../pavilion/coach-editorial-installation.js';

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
