// This module never issues authorisations. A receipt binds a human decision
// to exact bytes and fixtures. Repository review authenticates its issuer.
import {readFileSync,existsSync} from 'node:fs';
import {digest,fingerprint} from './coach-compiler.mjs';
import {createResolver} from '../pavilion/coach-compose.js';
import * as source from './release-candidate.mjs';
import recommended from '../release/recommended.json' with {type:'json'};
export const {variants,fixtures,proposal}=source;
const selected=new Set(recommended);
if(!selected.size||selected.size!==recommended.length)throw Error('Invalid nomination list');
export const enabled=[...new Set(recommended.map(id=>proposal(id).variant.scenario))].sort();
const packet='docs/release/review.csv';
export const packetIdentity=()=>({
  review:digest(existsSync(packet)?readFileSync(packet):''),
  canonical:source.fileHash,manifest:source.sidecar.manifestHash,proof:source.proofHash,
  derivative:digest(JSON.stringify(source.bank)),guards:digest(JSON.stringify(source.sidecar)),
  recommendations:digest(JSON.stringify(recommended.map(id=>[id,proposal(id).key])))
});
export const identity=packetIdentity();
export const packageHash=digest(JSON.stringify(identity));
export const resolverFor=(a,allow=enabled)=>createResolver(a,{mode:'test-only',enabled:allow});
function limit(artifact,ids){
  const compiled=artifact.compiled.filter(v=>ids.has(v.id));
  if(compiled.length!==ids.size)throw Error('Incomplete selection');
  // Same deterministic seed for equivalent approved and rehearsal subsets.
  const sourceHash=digest(JSON.stringify(compiled.map(v=>[v.id,fingerprint(variants.get(v.id))])));
  return {...artifact,compiled,sourceHash,fileHash:source.fileHash};
}
export const stage=()=>limit(source.stage(),selected);
export function approved(policy){
  if(policy?.mode!=='approved'||policy.packageHash!==packageHash||
    !Array.isArray(policy.authorisations)||!policy.authorisations.length||
    !Array.isArray(policy.allowlist)||new Set(policy.allowlist).size!==policy.allowlist.length)
    throw Error('Missing or stale approval package');
  const ids=new Set();
  for(const {id,date,reviewer} of policy.authorisations){
    if(ids.has(id)||!selected.has(id)||typeof reviewer!=='string'||!reviewer.trim()||typeof date!=='string'||
       !/^\d{4}-\d\d-\d\d$/.test(date)||!Number.isFinite(Date.parse(date))||
       new Date(date).toISOString().slice(0,10)!==date||Date.parse(date)>Date.now())
      throw Error('Invalid authorisation for '+id);
    ids.add(id);
  }
  const snapshot=JSON.parse(readFileSync('docs/release/recommendations.json'));
  if(snapshot.packageHash!==packageHash||digest(JSON.stringify(snapshot.identity))!==packageHash||
    JSON.stringify(snapshot.allowlist)!==JSON.stringify(enabled)||
    digest(readFileSync(packet))!==identity.review||snapshot.rows.length!==selected.size||
    snapshot.rows.some(({id,template,input},i)=>id!==recommended[i]||template!==variants.get(id).template||input!==proposal(id).key))
    throw Error('Review package drift');
  return limit(source.reviewedArtifact(policy),ids);
}
