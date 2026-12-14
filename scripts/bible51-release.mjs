// This module prepares exact review material and checks independently issued
// receipts. It does not grant an approval or edit release policy.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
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

// The authenticated 2.1.0 identity includes UI and build files. Permit only
// these exact 2.1.1 export integration revisions alongside their reviewed baselines.
const exportIntegration = new Map(Object.entries({
  'pavilion/dealer.js': [
    '91e15afc2fea2fabc73e4ff77b27022a1edf01eb0e81e9706a515db864c0479c',
    '8a7352a68dd10b4ffb6d6e60129510a8ea0b1f83cdfad5db5a1fb8e0658332fa',
  ],
  'pavilion/review-screen.js': [
    'bad801c2cbdc7442356e43d1660079e77955da0dc4103c46856db92558ff6143',
    '79d716c4f3e226c5b13ad66adf10262dde845527a763b1795ba974ebb72e7b60',
  ],
  'package-lock.json': [
    'fc969fb4199ca037c4137906d0bd70b77baeb8af983097011d590115dfb312a4',
    '9e43d2b596716c8552edc86a67051d214b1ae882f9843d4f794f2b618157c0e4',
  ],
  'scripts/release-build.mjs': [
    '94238fbf5c2756d31ba1beed12b24f1c587cf403814c25ae7219fb37ea771060',
    'd6337d10713668637cfa220b6518ded9bd9e9d668c270a6dd595b9c036ff3d3f',
  ],
}));
const { version: releaseVersion } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));

function reviewedImplementationDigest(path) {
  const actual = digest(readFileSync(new URL('../' + path, import.meta.url)));
  const integration = releaseVersion === '2.1.1' && exportIntegration.get(path);
  if (!integration) return actual;
  if (actual !== integration[0]) throw Error('Changed 2.1.1 export integration: ' + path);
  return integration[1];
}

function describe(packet) {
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
      [path, reviewedImplementationDigest(path)])),
    rows: [...useMap].map(([id, { row, uses }]) => ({
      id, rowFingerprint: row.rowFingerprint, useFingerprint: fingerprint(uses),
    })),
  };
  return { identity, catalogueFingerprint: fingerprint(identity), packet,
    review: [...useMap.values()] };
}

// The returned record authorises only deletion of the rejected rows and their
// reciprocal links. Always derive the actual text and routes from the frozen
// sources. The review files never supply executable dialogue or receipts.
function evidence(name, expected) {
  const data = readFileSync(new URL('../release/connected-coach-2.1/' + name, import.meta.url));
  const bytes = name.endsWith('.gz') ? gunzipSync(data) : data;
  if (digest(bytes) !== expected) throw Error('Changed independent editorial evidence ' + name);
  return bytes;
}

export function proposeEditorialRelease() {
  evidence('REVIEW-RECORD.md', '3785a5eaabcfacf2ded22f8aae57a4794f457effe4c8783a7dcb03b8ef754d4e');
  evidence('REVIEW-DECISIONS.csv.gz', '48e0bf4abf41149753b442c2ec8eb0a94ac435b48ae0ea701f770976c7f72da0');
  const decision = JSON.parse(evidence('REVIEWED-REDUCTION.json.gz',
    '7b984d037890c559e954b330c72469f2833b8a82bdf98314b9ba2b21ebcf633d'));
  const source = buildBible51ReviewPreview();
  const original = describe(source);
  if (original.catalogueFingerprint !== decision.originalCatalogueFingerprint)
    throw Error('Changed source or implementation since independent review');

  const excluded = new Set(decision.excludedIds);
  const keep = row => !excluded.has(row.candidate_id);
  const packet = { ...source, groups: source.groups.map(group => ({
    ...group, ordinary: group.ordinary.filter(keep), explain: group.explain.filter(keep),
  })) };
  const result = describe(packet);
  const before = new Map(original.identity.rows.map(row => [row.id, row.useFingerprint]));
  const reviewed = new Map(decision.retainedRows.map(row => [row.id, row]));
  if (result.identity.rows.length !== reviewed.size || reviewed.size + excluded.size !== before.size)
    throw Error('Incomplete editorial reduction');
  for (const { id, rowFingerprint, useFingerprint } of result.identity.rows) {
    const row = reviewed.get(id);
    if (!row || row.rowFingerprint !== rowFingerprint || row.originalUseFingerprint !== before.get(id) ||
        row.reviewedReducedUseFingerprint !== useFingerprint || fingerprint(row.uses) !== useFingerprint)
      throw Error('Unreviewed change to ' + id);
  }
  if (result.catalogueFingerprint !== '25007d119399acae51550f9f2d3360ce6a8819956f55ec73283cdc42379807f5')
    throw Error('Unexpected reduced catalogue identity');
  return result;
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
