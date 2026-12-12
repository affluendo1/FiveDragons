// Offline only. Ordinals index (scenario, voice) IN THE PINNED FILE, not ID
// suffixes (the writer uses several numbering schemes). Never auto-select a
// replacement when the bank, proof fixtures, or candidate text changes.
import { readFileSync } from 'node:fs';
import { compileBank, digest, fingerprint, manifest, manifestHash, approvalKey } from './coach-compiler.mjs';
import { createResolver } from '../pavilion/coach-compose.js';
import { routes } from '../pavilion/coach-routes.js';

const read = path => readFileSync(new URL('../' + path, import.meta.url));
const bytes = read('coach-dialogue/phase5/dialogue-library-v5.json');
export const fileHash = digest(bytes);
if (fileHash !== '0c921c279fac3979ca40fe46ad4a4ce3c1a2d681280c9006ffd5c3a1f9fc87ca' ||
    digest(read('coach-dialogue/v5-bank.schema.json')) !== '3e67a871a7eb029ca00a08adad03400f07bbc73940c5650d0c8328961568714a' ||
    manifestHash !== '9bb678ec4c175885e59cdb1834af59c48763698c014320c41579c30a24a7b904') throw Error('Reconcile frozen sources first');
export const bank = JSON.parse(bytes);
export const variants = new Map(bank.variants.map(v => [v.id, v]));
export const sidecar = {version:1, manifestHash, variants:{}};
export const fixtures = {};
const test = 'tests/intelligence-phase5.test.js';
export const proofHash = digest(Buffer.concat([test,'tests/fixtures/phase5/cases.js','tests/fixtures/phase5/summaries.js',
  'coach-dialogue/phase5/summary-cases.json','pavilion/openings.js','pavilion/hand.js',
  ...['nd3.pgn','phase3-development.json','phase4-lines.json'].map(name=>'tests/fixtures/intelligence/'+name),
  'pavilion/coach-plan.js','pavilion/coach-compose.js','pavilion/coach-routes.js','pavilion/coach-dialogue.js',
  'pavilion/chess-evidence.js','pavilion/tactical-proof.js','pavilion/review-narrative.js','pavilion/review-variation.js',
  'pavilion/review-results.js','pavilion/position-evidence.js','pavilion/mating-geometry.js','pavilion/coach-tactical.js',
  'pavilion/coach-wording.js','scripts/coach-compiler.mjs'].map(read)));
function select(route, indexes, claims, { scope = routes[route].scopes[0], consumer = 'review',
  fixture = route, requires, tense = consumer === 'summary' ? 'summary' : scope === 'conditional' ? 'conditional' : 'actual' } = {}) {
  const refs = ['positive','negative'].map(sign => test + '#' + fixture + '/' + sign + '@' + proofHash);
  for (const [i,voice] of manifest.voices.entries()) {
    const pool = bank.variants.filter(v => v.scenario === route && v.voice === voice);
    for (const index of [indexes[i]].flat().filter(Boolean)) {
      const v = pool[index-1];
      if (!v || v.approved || sidecar.variants[v.id]) throw Error('Ambiguous use ' + route + '/' + voice + '/' + index);
      sidecar.variants[v.id] = { fingerprint:fingerprint(v), consumer, scope, tense, claims:claims.split(' '),
        ...(requires && {requires}), fixtures:refs, decision:'test-only' };
      (fixtures[fixture] ??= []).push(v.id);
    }
  }
}
const first = [1,1,1,1];
for (const route of ['opening.identified','opening.variation'])
  select(route, Array(4).fill([1,2,3,4]), 'name');
for (const id of ['fork','absolute-pin','relative-pin','skewer','discovered-check','double-check',
  'break-pin']) select('tactical.'+id, first, id === 'break-pin' ? 'pin-break' : id);
select('tactical.interposition', [4,4,4,4], 'interposition');
for (const id of ['promotion','underpromotion','en-passant']) select('promotion.'+id, id==='promotion'?[1,3,1,1]:first, id);
for (const id of ['hook','morphy','greco','swallows-tail','damiano','lolli','two-bishop','bishop-knight',
  'back-rank','smothered','arabian','anastasia','epaulette','boden','ladder',
  'suffocation','queen-knight','queen-bishop','pawn']) select('mate.'+id+'-mate', first, 'mate');
// The check is diagonal. The blocked flights are orthogonal to the king.
select('mate.dovetail-mate', [2,3,1,2], 'mate');
for (const id of ['stalemate','insufficient-material']) select('defence.'+id, first, 'draw');
for (const id of ['open-file','semi-open-file','seventh-rank','isolated-pawn','pawn-chain','outpost','doubled-pawns'])
  select('position.'+id, [1,({'open-file':2,'seventh-rank':3,'isolated-pawn':3,'doubled-pawns':2})[id]??1,1,1], id);
select('endgame.opposition', first, 'opposition');

// An actual recovery needs both the opened line and the recorded acceptance.
// No alternative-line SAN or late payoff is attached to this composition.
select('tactical.discovered-attack', [2,1,2,4], 'ray', {fixture:'recorded'});
select('tactical.temporary-sacrifice', [7,10,6,7], 'acceptance recovery', {fixture:'recorded',requires:['ray']});
select('lifecycle.continued', [4,0,4,4], 'prior recovery', {fixture:'payoff'});
select('lifecycle.refuted', [5,0,5,5], 'capture-attacker', {fixture:'refuted'});
select('tactical.overloading', [1,2,1,1], 'overloading');
const detail = (fixture, indexes, claims, consumer='review') =>
  select('delivery.tactical-connection', indexes, claims, {fixture,consumer,scope:'conditional'});
detail('preview',[1,1,4,1],'ray acceptance recovery','preview');
detail('experiment',[3,5,3,2],'ray acceptance recovery','experiment');
detail('abandoned',[4,7,0,5],'abandoned-defence comparison');
detail('x-ray',[5,3,5,3],'x-ray');
detail('zwischencheck',[6,6,7,4],'zwischencheck');
detail('interference',[8,4,2,6],'interference');
detail('decoy',[7,8,8,7],'decoy','preview');
for (const [id, picks] of Object.entries({stronger:[2,1,2,2],'near-equivalent':[2,2,1,1],
  'improve-on-blunder':[2,2,2,2],'repeat-original-error':[2,2,2,2],'find-preferred':first}))
  select('variation.'+id, picks, 'comparison', {consumer:'experiment'});
for (const id of ['advantage','reversal','equaliser']) select('narrative.'+id,id==='reversal'?Array(4).fill([1,2]):first,'turn',{consumer:'summary',scope:'engine-supported'});
for (const [id,picks] of Object.entries({balanced:[6,6,6,1], reversals:first, comeback:[4,4,1,4],
  'failed-conversion':[6,0,6,4], 'endgame-transition':[5,5,5,5]}))
  select('narrative.'+id,picks,'character',{consumer:'summary'});
select('narrative.short-mate',[3,3,3,3],'finish',{consumer:'summary'});
export const enabled = [...new Set(Object.keys(sidecar.variants).map(id => variants.get(id).scenario))].sort();
export function stage() {
  const artifact = compileBank(bank, sidecar, {testOnly:true});
  const missing = artifact.records.filter(r=>sidecar.variants[r.id] && r.reasons.some(s=>s!=='pending approval'));
  if (missing.length || artifact.compiled.length !== Object.keys(sidecar.variants).length) throw Error(JSON.stringify(missing));
  return {...artifact,fileHash};
}
export const resolverFor = (artifact, allow = enabled) => createResolver(artifact,{mode:'test-only',enabled:allow});

// Pure receipt inputs. These proposed bytes never enter a build until an
// independent reviewer supplies a matching per-ID receipt and route decision.
export function proposal(id, guards = sidecar, catalogue=variants) {
  const v = catalogue.get(id), g = guards.variants[id];
  if (!g) throw Error('No reviewed technical use for ' + id);
  const variant = {...v,approved:true};
  const guard = {...g,fingerprint:fingerprint(variant),decision:'approved'};
  return {variant,guard,key:approvalKey(variant,guard)};
}

// No approval file is distributed. Require a separate allowlist and exact
// independently issued receipts. This function never writes the derivative.
export function reviewedArtifact({authorisations,allowlist}, source=sidecar, routes=enabled, input=bank, catalogue=variants) {
  if (!Array.isArray(authorisations) || !authorisations.length || !Array.isArray(allowlist) ||
      !allowlist.length || allowlist.some(route=>!routes.includes(route))) throw Error('No approved routes');
  const chosen = new Map(), receipts = new Set();
  for (const {id,receipt,reviewer,date} of authorisations) {
    const proposed = proposal(id,source,catalogue);
    if (chosen.has(id) || !allowlist.includes(proposed.variant.scenario) || !reviewer?.trim() ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) || proposed.key !== receipt) throw Error('Missing or stale review for '+id);
    chosen.set(id,proposed);
    receipts.add(receipt);
  }
  const derivative = {...input,variants:input.variants.map(v=>chosen.get(v.id)?.variant ?? v)};
  const guards = {...source,variants:Object.fromEntries([...chosen].map(([id,p])=>[id,p.guard]))};
  const artifact = compileBank(derivative,guards,{receipts});
  if (artifact.compiled.length!==chosen.size || allowlist.some(route=>!artifact.compiled.some(v=>v.scenario===route)))
    throw Error('Incomplete approval set');
  return artifact;
}
