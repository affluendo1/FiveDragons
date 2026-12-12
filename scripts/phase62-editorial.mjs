import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {loadOpenings} from '../pavilion/openings.js';
import {example} from '../tests/fixtures/phase61/cases.js';
import {stage,fixtures,variants,sidecar,bank,resolverFor,edits,proposal} from './phase61-candidate.mjs';
import {identity,packageHash,enabled} from './phase62-release.mjs';
import recommended from '../release/recommended.json' with {type:'json'};
import legacy from '../pavilion/coach-lines.json' with {type:'json'};

await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const emit=(name,value)=>writeFileSync('docs/phase6.2/'+name+'.json',JSON.stringify(value,null,2)+'\n');
const artifact=stage();
const short=[3,13,26,38].map(i=>bank.variants[i].id);
const nominated=artifact.compiled.filter(v=>recommended.includes(v.id));
const review=new Map();
for(const [key,ids] of Object.entries(fixtures)){
  const c=example(key,true),negative=example(key,false);
  for(const id of ids){
    const v=variants.get(id), guard=sidecar.variants[id];
    const isolated=resolverFor({...artifact,compiled:(recommended.includes(id)?nominated:artifact.compiled).filter(x=>
      !recommended.includes(id)&&key.startsWith('grade.')&&x.scenario==='tactical.fork'?short.includes(x.id):
      x.id===id||x.scenario!==v.scenario||x.slot!==v.slot&&key==='checking-offer')});
    const message=c.run(isolated,v.voice,'both');
    const parts=message.components.map(x=>x.id);
    assert.ok(parts.includes(id),id);
    assert.ok(!negative.run(isolated,v.voice,'both')?.components?.some(x=>x.id===id));
    const revision=edits.find(e=>e.id===id);
    const issue=/geometr|diagnostic|exact theoretical|establish|prove|verified|bounded|automatically|calculation required/i.test(message.text);
    const status=recommended.includes(id)?'recommend':
      /^grade\.(brilliant|great)/.test(key)?'hold exceptional reactions pending grade review':
      issue?'hold for vocabulary and qualifications':
      guard.requires?.length||parts.length>1?'hold for wider composition review':
      'reserve outside initial scope';
    review.set(id,{id,scenario:v.scenario,voice:v.voice,slot:v.slot,template:v.template,revision,
      status,fixture:key,render:message.text,parts,guard});
  }
}
assert.equal(review.size,artifact.compiled.length);
emit('sidecar',sidecar);
emit('review',{identity,method:'Isolated fixture renders. Dependencies retained. No independent decisions.',rows:[...review.values()]});
emit('recommendations',{packageHash,identity,allowlist:enabled,rows:recommended.map(id=>{
  const {key,guard}=proposal(id);
  return {...review.get(id),proposedFingerprint:guard.fingerprint,input:key};
})});
emit('legacy-grades',Object.fromEntries(Object.entries(legacy.pools).filter(([k])=>/brilliant|great|miss|blunder|catastrophe/.test(k)).map(([k,pool])=>[k,{
  restriction:k==='catastrophe'?'Converted longer mate only. Immediate mate uses local proof.':
    /miss/.test(k)?'Verified Miss has priority via reconstructed opportunity. Other missed-event labels require their original specific evidence.':
    'Retain existing binding. Reactions confer no eligibility for a grade.',
  records:pool.map(([id,voice,actor,,text])=>({id,voice,actor,text}))}])));
console.log(review.size,recommended.length,enabled.length,packageHash);
