// This overlay is a technical proposal. Never set approved on writer records.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import * as prior from './phase61-candidate.mjs';
import {proposal as propose, reviewedArtifact as review} from './phase5-candidate.mjs';
import {compileBank,digest,fingerprint} from './coach-compiler.mjs';
import editorial from '../release/editorial.json' with {type:'json'};
import ids from '../release/recommended.json' with {type:'json'};

export const fileHash=prior.fileHash;
export const bank=structuredClone(prior.bank);
export const variants=new Map(bank.variants.map(v=>[v.id,v]));
export const proofHash=digest(Buffer.concat([Buffer.from(prior.proofHash),...[
  'scripts/release-candidate.mjs','scripts/phase62-editorial.mjs','scripts/phase62-release.mjs',
  'tests/release-candidate.test.js','tests/fixtures/release-cases.js','scripts/phase62-games.mjs','release/editorial.json','scripts/coach-compiler.mjs',
  'scripts/release-render.mjs','scripts/release-build.mjs','scripts/record-release-review.mjs'
].map(p=>readFileSync(new URL('../'+p,import.meta.url)))]));
export const sidecar={...prior.sidecar,variants:{}},fixtures={};
const fixtureOf=new Map(Object.entries(prior.fixtures).flatMap(([name,list])=>list.map(id=>[id,name])));
const shape=v=>[v.scenario,v.voice,v.slot,[...new Set(v.template.match(/\{\w+\}/g)??[])].sort()];
for(const id of fixtureOf.keys())assert.ok(editorial[id],id);
assert.deepEqual(ids,Object.keys(editorial).filter(id=>editorial[id].decision!=='hold').sort());
// Lock the entire 332e29f nomination overlay, including its 31 sibling
// associations. Structural matching alone cannot add another release ID.
const retained=Object.fromEntries(ids.filter(id=>!editorial[id].use).map(id=>[id,editorial[id]]));
assert.equal(digest(JSON.stringify(retained)),'ce79dbcc68f5e0f5f99aa5c8cfadbd2d455663dc6444cf4c74a0643dd07d168c');
for(const id of ids){
  const {sibling=id,decision,template,reason,use}=editorial[id],v=variants.get(id);
  assert.ok(reason && ['recommend','revise'].includes(decision));
  assert.equal(decision==='revise',!!template);
  if(template)v.template=template;
  // A new use has its own explicit proof, never a nearest-token match.
  // The previous review packet is the only source of legacy siblings.
  if(!use) assert.deepEqual(shape(v),shape(prior.variants.get(sibling)),id);
  if(use) {
    assert.equal(use.scenario,v.scenario,id);
    assert.equal(use.voice,v.voice,id);
    assert.equal(use.slot,v.slot,id);
    assert.equal(use.source,fingerprint(prior.variants.get(id)),id);
    assert.equal(use.wording,fingerprint(v),id);
    assert.equal(sibling,id);
  }
  const key=use?.fixture??fixtureOf.get(sibling);
  assert.ok(key,id);
  (fixtures[key]??=[]).push(id);
  sidecar.variants[id]={...(use?.guard??prior.sidecar.variants[sibling]),fingerprint:fingerprint(v),
    fixtures:['positive','negative'].map(sign=>'tests/release-candidate.test.js#'+key+'/'+sign+'@'+proofHash)};
}
const routes=[...new Set(ids.map(id=>variants.get(id).scenario))].sort();
const flags={expandedReview:true,diverse:true};
export function stage(){
  const a=compileBank(bank,sidecar,{testOnly:true});
  const failures=a.records.filter(r=>sidecar.variants[r.id]&&r.reasons.some(s=>s!=='pending approval'));
  assert.deepEqual(failures,[]);
  assert.equal(a.compiled.length,ids.length);
  return {...a,...flags,fileHash};
}
export const proposal=id=>propose(id,sidecar,variants);
export const reviewedArtifact=policy=>({...review(policy,sidecar,routes,bank,variants),...flags});
