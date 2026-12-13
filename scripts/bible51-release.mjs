// This module prepares exact review material and checks independently issued
// receipts. It does not grant an approval or edit release policy.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { buildBible51ReviewPreview, digest, fingerprint } from './bible51-review-preview.mjs';

const receiptDate = /^\d{4}-\d{2}-\d{2}$/u;
const implementation = [
  'docs/bible51-capabilities.json', 'pavilion/coach-editorial.js', 'pavilion/coach-semantics.js',
  'pavilion/coach-positional-evidence.js', 'pavilion/coach-board.js', 'pavilion/coach-language.js',
  'pavilion/piece-history.js', 'pavilion/dealer.js', 'pavilion/review-screen.js', 'scripts/bible51-review-preview.mjs',
  'tests/bible51-integrated.test.js', 'package-lock.json', 'scripts/release-build.mjs',
  'pavilion/coach-editorial-installation.js', 'pavilion/decision-proof.js', 'pavilion/ledger-pass.js',
  'pavilion/fortune.js', 'pavilion/four-winds.js', 'pavilion/coach-decision.js', 'coach-dialogue/bible-5.1-amendments/release.json',
  'coach-dialogue/bible-5.1-amendments/defend-the-priest.json',
];

export function proposeEditorialRelease() {
  const packet = buildBible51ReviewPreview();
  const useMap = new Map();
  for (const group of packet.groups) {
    for (const row of [...group.ordinary, ...group.explain]) {
      const item = useMap.get(row.candidate_id) ?? { row, uses: [] };
      item.uses.push({ group: group.group, branch: group.branch, projection: group.projection,
        classification: group.classification,
        intensity: row.template.includes('!') ? 'salient-viewer-safe-recent-four-v2' : 'calm',
        ...(group.retainedGuardId === row.candidate_id && { requires: ['previous-distinct-pawn-guard-retained'],
          fixtures: ['bishop-additional:positive', 'bishop-additional:negative'] }),
        ...(group.projection === 'extra-pawn-guard' && { requires: ['previous-distinct-pawn-guard-retained'] }),
        ...(group.projection === 'king-approaches-passer' && { requires: ['closer-single-passer-no-immediate-promotion'] }),
        ...(group.fallback && { explain: group.detail, priority: 'after-supported-ordinary-before-uncertainty' }),
        links: (row.surface === 'explain-prose' ? group.ordinary : group.explain)
          .filter(other => other.voice === row.voice && other.scope === row.scope).map(other => other.candidate_id) });
      useMap.set(row.candidate_id, item);
    }
  }
  const identity = {
    contract: 'bible51-production-review/1',
    version: '2.1.0',
    source: packet.fingerprint,
    edition: packet.edition,
    implementation: Object.fromEntries(implementation.map(path =>
      [path, digest(readFileSync(new URL('../' + path, import.meta.url)))])),
    rows: [...useMap].map(([id, { row, uses }]) => ({
      id, rowFingerprint: row.rowFingerprint, useFingerprint: fingerprint(uses),
    })),
  };
  return { identity, catalogueFingerprint: fingerprint(identity), packet,
    review: [...useMap.values()] };
}

// Both the row fingerprint and the permitted-use fingerprint are required.
// Repository review authenticates the reviewer, as for the Bible 5 receipts.
export function approveEditorialRelease(policy, proposal = proposeEditorialRelease()) {
  const { identity, catalogueFingerprint, packet } = proposal;
  if (policy?.mode !== 'connected-coach' || policy.catalogueFingerprint !== catalogueFingerprint ||
      !Array.isArray(policy.authorisations) || policy.authorisations.length !== identity.rows.length)
    throw Error('Missing or stale Connected Coach approval package');
  const expected = new Map(identity.rows.map(row => [row.id, row]));
  for (const { id, rowFingerprint, useFingerprint, reviewer, date } of policy.authorisations) {
    const row = expected.get(id);
    const time = typeof date === 'string' && receiptDate.test(date) ? Date.parse(date) : NaN;
    if (!row || row.rowFingerprint !== rowFingerprint || row.useFingerprint !== useFingerprint ||
        typeof reviewer !== 'string' || !reviewer.trim() || !Number.isFinite(time) ||
        new Date(time).toISOString().slice(0, 10) !== date || time > Date.now())
      throw Error('Invalid Connected Coach authorisation for ' + id);
    expected.delete(id);
  }
  const compact = rows => rows.map(({ candidate_id, template, voice, scenario, required_slots, claims, scope, rowFingerprint }) =>
    ({ candidate_id, template, voice, scenario, required_slots, claims, scope, rowFingerprint }));
  return { ...packet, activation: 'approved', catalogueFingerprint, groups: packet.groups.map(group =>
    ({ ...group, ordinary: compact(group.ordinary), explain: compact(group.explain) })) };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const { packet, ...proposal } = proposeEditorialRelease();
  console.log(JSON.stringify(proposal, null, 2));
}
