// Regenerate the independent human review packet without writing decisions.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {loadOpenings} from '../pavilion/openings.js';
import {exercise} from './release-render.mjs';
import {fixtures,variants,stage,enabled,proposal,packetIdentity} from './phase62-release.mjs';
import {sidecar} from './release-candidate.mjs';
import {digest,fingerprint} from './coach-compiler.mjs';
import {variants as original} from './phase5-candidate.mjs';
import {edits} from './phase61-candidate.mjs';
import editorial from '../release/editorial.json' with {type:'json'};
import ids from '../release/recommended.json' with {type:'json'};
import old from '../docs/phase6.2/review.json' with {type:'json'};
import audit from '../docs/phase6.1/audit.json' with {type:'json'};

await loadOpenings(JSON.parse(readFileSync('public/openings.json')));
const emit=(name,value)=>writeFileSync('docs/release/'+name+'.json',JSON.stringify(value,null,2)+'\n');
const artifact=stage(),renders=new Map(),before=new Map(old.rows.map(r=>[r.id,r.status]));
for(const [key,group] of Object.entries(fixtures)){
  for(const [id,row] of exercise(artifact,key,group,true))renders.set(id,{...row,key});
  exercise(artifact,key,group,false);
}
assert.equal(renders.size,ids.length);
const totals={},groups={};
const records=audit.records.map(({id,decision,blockers,evidence})=>{
  const ai=editorial[id],staged=renders.has(id);
  const result=staged?'proposed':ai?'editorial hold':decision;
  totals[result]=(totals[result]??0)+1;
  if(ai){
    const group=groups[before.get(id)??'new']??={};
    group[ai.decision]=(group[ai.decision]??0)+1;
  }
  return {id,result,reason:ai?.reason??blockers.join(', '),evidence};
});
assert.equal(records.length,4058);
emit('audit',{totals,groups,records:records.map(({id,result,reason})=>[id,result,reason])});
emit('sidecar',sidecar);
const rows=ids.map(id=>{
  const v=variants.get(id),{guard,key}=proposal(id);
  const g=sidecar.variants[id],render=renders.get(id),old=original.get(id);
  const edit=edits.find(e=>e.id===id),assessment=editorial[id];
  return {id,scenario:v.scenario,voice:v.voice,slot:v.slot,consumer:g.consumer,context:g.context??'any supported',
    template:v.template,render:render.render,partners:render.parts.filter(p=>p!==id).join(' '),
    scope:g.scope,tense:g.tense,claims:g.claims.join(' '),requires:g.requires?.join(' '),excludes:g.excludes?.join(' '),
    evidence:assessment.use ? assessment.reason : records.find(r=>r.id===id).evidence,positive:g.fixtures[0],negative:g.fixtures[1],
    earlier:before.get(id)??'new',AI:assessment.decision,reason:assessment.reason,
    original:old.template,priorRevision:edit?.revised,priorReason:edit?.reason,originalFingerprint:fingerprint(old),
    stagedFingerprint:g.fingerprint,proposedFingerprint:guard.fingerprint,input:key};
});
const quote=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const csv=[Object.keys(rows[0]),...rows.map(r=>Object.values(r))].map(row=>row.map(quote).join(',')).join('\n')+'\n';
writeFileSync('docs/release/review.csv',csv);
const identity=packetIdentity(),packageHash=digest(JSON.stringify(identity));
emit('recommendations',{packageHash,identity,allowlist:enabled,
  rows:rows.map(({id,template,input})=>({id,template,input}))});
console.log(totals,groups,enabled.length,packageHash);
