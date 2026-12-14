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

import {sidecar,variants,proposal} from '../scripts/release-candidate.mjs';
import {digest,fingerprint} from '../scripts/coach-compiler.mjs';
import {releaseExample} from './fixtures/release-cases.js';
import {resolverFor,packetIdentity} from '../scripts/phase62-release.mjs';
import {signature,similar} from '../pavilion/coach-diversity.js';

test('nominations bind wording, use, reviewed bytes and fixtures, with no default authorisation',()=>{
  const packet = JSON.parse(readFileSync('docs/release/recommendations.json'));
  const policy = JSON.parse(readFileSync('release/2.0.0-policy.json'));
  assert.equal(packet.packageHash,digest(JSON.stringify(packet.identity)));
  assert.equal(packet.packageHash,policy.packageHash);
  assert.equal(policy.packageHash,'74e664c06f0a95bfe3717615f8deefd85d31a75a8beb824751afc19615fcf8c2');
  assert.equal(packageHash,digest(JSON.stringify(packetIdentity())));
  assert.notEqual(packet.packageHash,packageHash);
  assert.throws(()=>approved(policy),/stale approval package/);
  assert.deepEqual(packet.allowlist,enabled);
  assert.equal(packet.rows.length,artifact.compiled.length);
  const editorial=JSON.parse(readFileSync('release/editorial.json'));
  for(const {id,input,template} of packet.rows){
    assert.equal(template,variants.get(id).template);
    const candidateKey = proposal(id).key;
    assert.notEqual(input,candidateKey); // Runtime proof changed. A new receipt is required.
    assert.equal(sidecar.variants[id].fingerprint,fingerprint(variants.get(id)));
    assert.equal(sidecar.variants[id].decision,'test-only');
    assert.equal(variants.get(id).approved,false);
    if(!editorial[id].use) continue;
    assert.equal(editorial[id].sibling,undefined);
    const v=variants.get(id);
    for(const other of artifact.compiled) if(other.id!==id && other.voice===v.voice && other.scenario===v.scenario)
      assert.ok(!similar(signature(template),signature(other.template)),id+' echoes '+other.id);
  }
  assert.throws(()=>approved({mode:'approved',packageHash:'stale',authorisations:[{}],allowlist:enabled}),/stale/);
});

test('a verified missed chance keeps its cause with or without an optional reaction',()=>{
  const c=releaseExample('grade.miss',true);
  for(const r of [resolverFor(artifact),resolverFor(artifact,enabled.filter(x=>x!=='grade.miss'))]){
    const a=c.run(r,'analytical','both');
    assert.match(a.text,/Qd8#/);
    assert.match(a.text,/Bxc6\+/);
    assert.equal(c.run(r,'analytical','both').text,a.text);
  }
});

test('real grade bands and adverse proof stay compatible in the paired examples',()=>{
  for (const [fixture,label] of [['grade.mistake','Mistake'],['grade.blunder','Blunder']]){
    const sample=releaseExample(fixture,true),entry=sample.entries[0];
    assert.equal(entry.label,label);
    assert.ok(entry.pointLoss>=.12);
    const m=sample.run(resolverFor(artifact),'analytical','both');
    assert.match(m.text,/Bxd6/);
    assert.ok(m.components[0].route==='lifecycle.refuted');
    assert.equal(m.components.at(-1).route,fixture);
  }
  assert.ok(!enabled.includes('grade.inaccuracy'));
});

test('substantive release total excludes field-only renderers and identical wording across routes',()=>{
  const templates=new Set();
  for(const v of artifact.compiled) {
    const text=v.template.replace(/\s+/g,' ').trim().toLowerCase();
    if(!/\p{L}/u.test(text.replace(/\{\w+\}/g,''))) continue;
    assert.ok(!templates.has(text),v.id);
    templates.add(text);
  }
  assert.equal(templates.size,1500);
});
