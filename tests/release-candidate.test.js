import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {loadOpenings} from '../pavilion/openings.js';
import {stage,fixtures,approved,enabled,packageHash} from '../scripts/phase62-release.mjs';
import {exercise} from '../scripts/release-render.mjs';

await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const artifact=stage();
for(const [key,ids] of Object.entries(fixtures))
  for(const ok of [true,false])test(key+(ok?'/positive':'/negative'),()=>exercise(artifact,key,ids,ok));

test('fail closed on malformed, duplicate, unreviewed and out-of-scope authorisations',()=>{
  const id=artifact.compiled[0].id;
  const invalid={id,receipt:'invalid',date:'2025-01-01',reviewer:'invalid test input'};
  for(const authorisations of [[null],[invalid],[invalid,invalid],[{...invalid,date:'2026-02-29'}],
    [{...invalid,id:'outside'}],[{...invalid,reviewer:' '}]]){
    assert.throws(()=>approved({mode:'approved',packageHash,allowlist:enabled,authorisations}));
  }
  assert.throws(()=>approved({mode:'approved',packageHash,allowlist:[...enabled,enabled[0]],authorisations:[invalid]}));
});
