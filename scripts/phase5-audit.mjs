// Complete join, including author-only and legacy-only rows. An empty guard
// means no claim has been authorised even if fields and slot fit.
import {readFileSync,writeFileSync} from 'node:fs';
import {manifest,manifestHash,fingerprint,compileBank,digest} from './coach-compiler.mjs';
import {routes,blockedState} from '../pavilion/coach-routes.js';
const latest=process.argv.includes("--phase61");
const current=latest||process.argv.includes('--phase6');
const {edits,bank,enabled,stage,fixtures,sidecar,proofHash,proposal,fileHash}=latest?await import('./phase61-candidate.mjs'):current
  ? await import('./phase6-candidate.mjs') : await import('./phase5-candidate.mjs');
const read = path => JSON.parse(readFileSync(path));
const data = latest?'docs/phase6.1/':current?'docs/phase6/':'docs/phase5/';
const previous=latest?read('docs/phase6/audit.json').records:[];
const revisions=new Map(edits?.map(e=>[e.id,e]));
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
  const revision=revisions.get(id),note=editorial.get(id), tokens=[...new Set([...template.matchAll(/\{(\w+)\}/g)].map(m=>m[1]))];
  const missing=tokens.filter(k=>!rule?.fields.includes(k));
  const reasons=official.records[i].reasons;
  const special=contract.runtime?.includes('analyse-position-plans');
  const diagonalError = scenario==='mate.dovetail-mate' && /diagonal/.test(template) &&
    !template.includes('diagonal queen check');
  const decision=g?'test-only, needs human review':contract.status==='legacy'?'preserve v4.2':
    special||blockedState[scenario]?'defer consumer':!rule||missing.length||!rule.slots.includes(slot)?'needs bridge':
      diagonalError||reasons.includes('claim review')||note.flags?'needs prose review':'needs use and fixture review';
  const blockers=[...reasons,...(diagonalError?['blocked flights are orthogonal to the king']:[]),...(!revision&&note.flags?['technical vocabulary']:[]),...(!g?['no paired proof for this ID']:[])];
  const context=g?.context??(g?.consumer==='review'?'ordinary or explain':g?.consumer??'unassigned');
  if (g) {
    const {variant,guard,key}=proposal(id);
    queue.push({id,scenario,voice,slot,context,template,consumer:g.consumer,scope:g.scope,tense:g.tense,atoms:g.claims,
      fixture:uses.get(id),technicalFlags:note.flags,originalFingerprint:revision?.originalFingerprint??g.fingerprint,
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
    ...(latest&&{phase6:previous[i].decision,revised:Boolean(revision)}),
    ...(current && {phase5:archive.get(id),context,detector:contract.status,
      evidence:rule?.predicate??blockedState[scenario]??'no verified Review projection',
      use:g?g.claims.join(' '):'withhold',legacy:!g?'retain':'retain until approved'}),
    proof:uses.get(id)??'',claims:g?.claims??[],technicalFlags:note.flags,decision,blockers,
    migration:revision?"Phase 6.1 editorial overlay":note.decision,fingerprint:fingerprint(v),oldFingerprint:revision?revision.originalFingerprint:note.old?fingerprint(note.old):note.decision==='unchanged'?fingerprint(v):''};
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
  id,migration,oldFingerprint,fingerprint,writerReason:revisions.get(id)?.reason??editorial.get(id).reason,decision,productionChange:'none'})));
console.log({counts,queued:queue.length,enabled:enabled.length,fixturePairs:Object.keys(fixtures).length});
if(latest){
  const cases=[];
  for(const [i,row] of previous.entries()){
    if(!((row.proof&&row.technicalFlags)||row.decision==='needs prose review'))continue;
    const revision=revisions.get(row.id);
    const finding=revision?.reason??
      ([1028,1030,1035].includes(i)?'Incorrect diagonal flights. Keep blocked.':
       [1721,1722,1874,1875,1929,1991,2051].includes(i)?'Legitimate terminology. Verify the pawn, target or entry advice for Explain separately.':
       [2665,2672,2677,2688].includes(i)?'Natural only after proving a single legal move. Preserve the dedicated handler.':
       [2467,2625].includes(i)?'Voice-appropriate but presumes a game phase or opening grade linkage.':
       [1489,1860,1899,2702,2704].includes(i)?'Potential overclaim about safety, magnitude or outcome.':
       [2339,2341,2344,2376,3294,3662,4013].includes(i)?'Internal proof vocabulary distracts from the concrete move or continuation.':
       'Abstract or diagnostic. Prefer concrete squares or the actual reason for the grade.');
    cases.push({id:row.id,original:revision?.original??bank.variants[i].template,previous:row.decision,
      finding,status:revision?.status??'withheld'});
  }
  json('editorial',cases);
  writeFileSync('coach-dialogue/v5-phase6-to-phase6.1-delta.json',JSON.stringify({
    canonical:fileHash,derivative:artifact.sourceHash,manifestHash,proofHash,guardHash:artifact.guardHash,
    contractsChanged:false,approvals:0,edits},null,2)+'\n');
}
