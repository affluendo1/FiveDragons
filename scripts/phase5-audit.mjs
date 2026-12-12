// Complete join, including author-only and legacy-only rows. An empty guard
// means no claim has been authorised even if fields and slot fit.
import {readFileSync,writeFileSync} from 'node:fs';
import {manifest,manifestHash,fingerprint,compileBank,digest} from './coach-compiler.mjs';
import {routes,blockedState} from '../pavilion/coach-routes.js';
const current=process.argv.includes('--phase6');
const {bank,enabled,stage,fixtures,sidecar,proofHash,proposal,fileHash}=current
  ? await import('./phase6-candidate.mjs') : await import('./phase5-candidate.mjs');
const read = path => JSON.parse(readFileSync(path));
const data = current?'docs/phase6/':'docs/phase5/';
const archive=new Map(current?read('docs/phase5/audit.json').records.map(v=>[v.id,v.decision]):[]);
const json = (name,value) => writeFileSync(data+name+'.json',JSON.stringify(value,null,2)+'\n');
const csv = (name,rows) => {
  const keys=Object.keys(rows[0]);
  const quote = x => '"'+String(Array.isArray(x)?x.join(' '):x??'').replaceAll('"','""')+'"';
  writeFileSync(data+name+'.csv',[keys.join(','),...rows.map(r=>keys.map(k=>quote(r[k])).join(','))].join('\n')+'\n');
};
const editorial = new Map(read('coach-dialogue/phase5/editorial-index.json').map(row=>[row.id,row]));
const source = new Map(manifest.scenarios.map(row=>[row.id,row]));
const artifact=stage(), official=compileBank(bank,sidecar);
const uses=new Map(Object.entries(fixtures).flatMap(([key,ids])=>ids.map(id=>[id,key])));
const counts={},groups={};
const bump=(obj,key)=>obj[key]=(obj[key]??0)+1;
const queue=[];
const records=bank.variants.map((v,i)=>{
  const {id,scenario,voice,slot,template}=v, contract=source.get(scenario), rule=routes[scenario], g=sidecar.variants[id];
  const note=editorial.get(id), tokens=[...new Set([...template.matchAll(/\{(\w+)\}/g)].map(m=>m[1]))];
  const missing=tokens.filter(k=>!rule?.fields.includes(k));
  const reasons=official.records[i].reasons;
  const special=contract.runtime?.includes('analyse-position-plans');
  const diagonalError = scenario==='mate.dovetail-mate' && /diagonal/.test(template) &&
    !template.includes('diagonal queen check');
  const decision=g?'test-only, needs human review':contract.status==='legacy'?'preserve v4.2':
    special||blockedState[scenario]?'defer consumer':!rule||missing.length||!rule.slots.includes(slot)?'needs bridge':
      diagonalError||reasons.includes('claim review')||note.flags?'needs prose review':'needs use and fixture review';
  const blockers=[...reasons,...(diagonalError?['blocked flights are orthogonal to the king']:[]),...(note.flags?['technical vocabulary']:[]),...(!g?['no paired proof for this ID']:[])];
  const context=g?.context??(g?.consumer==='review'?'ordinary or explain':g?.consumer??'unassigned');
  if (g) {
    const {variant,guard,key}=proposal(id);
    queue.push({id,scenario,voice,slot,context,template,consumer:g.consumer,scope:g.scope,tense:g.tense,atoms:g.claims,
      fixture:uses.get(id),technicalFlags:note.flags,originalFingerprint:g.fingerprint,
      proposedFingerprint:fingerprint(variant),proposedGuardDigest:digest(JSON.stringify(guard)),
      approvalKeyInput:key,decision:'pending',reviewer:'',date:''});
  }
  bump(counts,decision);
  for (const [dim,label] of Object.entries({family:contract.family,voice,slot,route:scenario})) {
    const totals=((groups[dim]??={})[label]??={});
    for(const reason of ['total',decision,...blockers]) bump(totals,reason);
  }
  return {id,scenario,voice,slot,structural:true,status:contract.status,adapter:Boolean(rule),slotWired:!!rule?.slots.includes(slot),
    tokens,missing,consumers:rule?.consumers??[],scopes:rule?.scopes??[],consumer:g?.consumer??'',scope:g?.scope??'',
    ...(current && {phase5:archive.get(id),context,detector:contract.status,
      evidence:rule?.predicate??blockedState[scenario]??'no verified Review projection',
      use:g?g.claims.join(' '):'withhold',legacy:!g?'retain':'retain until approved'}),
    proof:uses.get(id)??'',claims:g?.claims??[],technicalFlags:note.flags,decision,blockers,
    migration:note.decision,fingerprint:fingerprint(v),oldFingerprint:note.old?fingerprint(note.old):note.decision==='unchanged'?fingerprint(v):''};
});
if (official.invalid||official.compiled.length||queue.length!==artifact.compiled.length) throw Error('Unexpected approval or incomplete audit');
json('sidecar',sidecar);
json('allowlist',{mode:'test-only',allowlist:enabled});
json('blockers',{fileHash,manifestHash,proofHash,guardHash:artifact.guardHash,sourceHash:artifact.sourceHash,
  test:artifact.counts,production:official.counts,technical:queue.length,humanReviewed:0,counts,groups});
csv('queue',queue);
csv('audit',records);
writeFileSync(data+'audit.json','{"version":5,"fileHash":"'+fileHash+'","records":[\n'+records.map(r=>JSON.stringify(r)).join(',\n')+'\n]}\n');
csv('migration',records.map(({id,migration,oldFingerprint,fingerprint,decision})=>({
  id,migration,oldFingerprint,fingerprint,writerReason:editorial.get(id).reason,decision,productionChange:'none'})));
console.log({counts,queued:queue.length,enabled:enabled.length,fixturePairs:Object.keys(fixtures).length});
