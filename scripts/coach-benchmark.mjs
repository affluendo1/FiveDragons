// Replays the normal review planner, with and without a deliberately tiny TEST ONLY bank.
import { readFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';
import { files, replay } from './coach-corpus.mjs';
import { manifest, compileBank } from './coach-compiler.mjs';
import { planCoachReview, coachSummary } from '../pavilion/coach-dialogue.js';
import { loadOpenings } from '../pavilion/openings.js';
import legacy from '../pavilion/coach-lines.json' with {type:'json'};
import { samples, fixtureResolver } from '../tests/fixtures/intelligence/phase4-test-bank.js';
import scores from '../tests/fixtures/intelligence/phase4-scores.json' with {type:'json'};

await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const games = files.map(file => replay(file, scores.standard));
const fixture = samples();
const artifact = compileBank(fixture.bank, fixture.sidecar, {testOnly:true});
const staging = fixtureResolver(fixture);
const registry = new Map(Object.entries(legacy.pools).flatMap(([family, variants]) =>
  variants.map(row => [row[0], [family, row[6] ?? 'legacy']])));
for (const item of artifact.compiled) registry.set(item.id, [item.scenario.split('.')[0], item.slot]);

function counter() {
  const seen = new Set(), voice = {}, family = {}, slot = {};
  function add(group, key, id) { (group[key] ??= new Set()).add(id); }
  function counts(group) {
    return Object.fromEntries(Object.entries(group).map(([k,v]) => [k,v.size]));
  }
  return { add(id, speaker) {
    if (!registry.has(id)) return;
    const [name, position] = registry.get(id);
    seen.add(id);
    add(voice, speaker, id);
    add(family, name, id);
    add(slot, position, id);
  }, toJSON() { return {unique:seen.size, voice:counts(voice), family:counts(family), slot:counts(slot)}; } };
}

function audit(resolver) {
  const eligible = counter(), selected = counter(), tuples = new Set(), exclusions = {}, routes = new Set();
  let calls = 0, served = 0, multi = 0;
  const examples = {};
  for (const {river,entries} of games) for (const voice of manifest.voices) for (const viewer of ['both','w','b']) {
    const plan = planCoachReview(entries,river.tiles,river.headers,viewer,voice,e => {
      if (!resolver) e.eligible.forEach(id => eligible.add(id,voice));
      if (!e.decision) return;
      for (const {id} of e.decision.eligible) eligible.add(id,voice);
      for (const {reason} of e.decision.rejected) exclusions[reason] = (exclusions[reason] ?? 0) + 1;
    },resolver);
    for (const message of [...plan.messages,...plan.openingEvents]) {
      if (message.silent) continue;
      calls++;
      if (!resolver) {
        for (const item of [message,message.note,...message.events ?? []].filter(Boolean)) selected.add(item.id,voice);
      } else if (message.components) {
        served++;
        for (const item of message.components) { selected.add(item.id,voice); routes.add(item.route); }
        if (message.components.length > 1) {
          multi++;
          tuples.add(message.components.map(item => item.id).join('/'));
        }
      }
    }
    if (river.tiles[21]?.san === 'Nd3+' && viewer === 'both') {
      examples[voice] = {move:plan.messages[21].text, payoff:plan.messages[23].text,
        summary:coachSummary(entries,river.headers,river.tiles,voice,resolver)?.text};
    }
  }
  return {calls, eligible, selected, ...(resolver && {served, multi, actualTuples:tuples.size,
    fallback:calls-served, exclusions, selectedRoutes:[...routes]}), examples};
}

const production = audit();
const testOnly = audit(staging);
const nd = games[2];
function measure(iterations, observe, resolver) {
  const {river,entries} = nd;
  const run = () => planCoachReview(entries,river.tiles,river.headers,'both','analytical',observe,resolver);
  for(let i=0;i<4;i++) run();
  const samples = [];
  for(let i=0;i<iterations;i++) {
    const start = performance.now();
    run();
    samples.push(performance.now()-start);
  }
  samples.sort((a,b) => a-b);
  return {n:iterations, medianMs:samples[Math.floor(iterations/2)], p95Ms:samples[Math.floor(iterations*.95)]};
}
const time = {cached:measure(1000), rebuilt:measure(100,()=>{}), stagingWithTrace:measure(100,()=>{},staging)};
console.log(JSON.stringify({games:files.length, production, testOnly, fixture:artifact.counts, time,
  evidenceBytes:Buffer.byteLength(JSON.stringify(nd.entries)), heapBytes:process.memoryUsage().heapUsed}, null,2));
