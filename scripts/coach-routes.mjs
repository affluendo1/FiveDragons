import { readFileSync, writeFileSync } from 'node:fs';
import { manifest, manifestHash } from './coach-compiler.mjs';
import { routes, blockedState } from '../pavilion/coach-routes.js';

import * as current from './phase61-candidate.mjs';
import { fixtures, variants } from './phase6-candidate.mjs';
const file = new URL('../docs/coach-v5-routing.json', import.meta.url);
const checks = {
  recovery: ['positive normal review', 'conditional experiment'],
  comparison: ['conditional experiment', 'same-root score validation'],
  opening: ['opening path', 'route rollback'],
  refutation: ['the failed fork', 'the failed fork'],
  sequence: ['normal review gives linked', 'normal review gives linked'],
  mate: ['terminal geometry', 'terminal geometry'],
  history: ['branch replay', 'narrative retains'],
  narrative: ['multiple-turn composition', 'terminal geometry'],
  defender: ['an abandoned defender', 'negative composition'],
};
const evidence = {
  'tactical.discovered-attack':'recovery','tactical.material-offer':'recovery','tactical.temporary-sacrifice':'recovery',
  'lifecycle.continued':'history','lifecycle.refuted':'refutation','opening.identified':'opening',
  'variation.stronger':'comparison','mate.hook-mate':'mate','narrative.short-mate':'mate',
  'narrative.reversals':'narrative','narrative.reversal':'narrative','grade.good':'recovery',
  'delivery.tactical-connection':'defender','tactical.zwischencheck':'sequence','tactical.x-ray':'sequence',
};
const rows = manifest.scenarios.map(s => {
  const rule = routes[s.id];
  if (!rule) return { id:s.id, status:s.status, gate:blockedState[s.id] ||
    (s.runtime?.includes('analyse-position-plans') ? 'Analyse geometry only, no Review consumer' : null) ||
    (s.status === 'shared' ? 'no projection' : s.status === 'legacy' ? 'legacy only' : 'needs detector') };
  const {fields,...gates} = rule;
  return {id:s.id, status:s.status, ...gates, required:s.required, optional:fields.filter(f=>!s.required.includes(f)),
    fixture:evidence[s.id] ?? null, phase6:Object.keys(fixtures).filter(key =>
      fixtures[key].some(id=>variants.get(id).scenario===s.id)), phase61:Object.keys(current.fixtures).filter(key =>
      current.fixtures[key].some(id=>current.variants.get(id).scenario===s.id)), activation:false};
});
const inventory = {
  version:4, phase61Key:"Current paired proofs in phase6.1/sidecar.json.", phase6Key:'Each key in phase6 names /positive and /negative tests in the Phase 5 or 6 suites. Check exact references in phase6/sidecar.json. Empty means no current staging pair.', manifestHash, contracts:rows.length, projections:Object.keys(routes).length,
  join:'Use id in v5-scenario-manifest.json for exact field grammar, detector fixtures, authoring quota, voices and restrictions.',
  voices:manifest.voices, activeV5:[], fallback:'Guarded v4.2 selection, then a brief factual reaction.',
  fixtureKey:'Positive and negative test name prefixes in tests/intelligence-phase4.test.js. Null means no dedicated staging pair. A projection or test does not authorise activation.',
  checks,
};
const json = JSON.stringify(inventory,null,2).slice(0,-2) + ',\n  "routes": [\n' +
  rows.map(row=>'    '+JSON.stringify(row)).join(',\n') + '\n  ]\n}\n';
if (process.argv.includes('--write')) writeFileSync(file,json);
else if (readFileSync(file,'utf8') !== json) throw new Error('Routing table stale. Run npm run coach:routes -- --write.');
console.log(inventory.contracts,'contracts,', inventory.projections,'projections, 0 active v5 routes');
