// Convert an independently supplied, reviewed decision into the existing
// per-record format. No default identity, date, route or positive decision.
// This is transcription only. Authenticate the reviewer in repository review.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {approved,packageHash,proposal,enabled} from './phase62-release.mjs';
import ids from '../release/recommended.json' with {type:'json'};

const [file,output]=process.argv.slice(2);
if(!file||!output)throw Error('Expected reviewer decision file and new output path');
const decision=JSON.parse(readFileSync(file));
const {reviewer,date,allowlist}=decision;
assert.equal(decision.packageHash,packageHash,'Wrong review packet');
assert.ok(Array.isArray(allowlist)&&allowlist.length);
let chosen;
if(decision.decision==='approve-exact-package'){
  assert.deepEqual(allowlist,enabled);
  assert.equal(decision.ids,undefined);
  chosen=ids;
}else{
  assert.equal(decision.decision,'approve-listed-ids');
  assert.ok(Array.isArray(decision.ids)&&decision.ids.length);
  chosen=decision.ids;
}
const policy={mode:'approved',packageHash,allowlist,authorisations:chosen.map(id=>({
  id,receipt:proposal(id).key,reviewer,date
}))};
approved(policy);
writeFileSync(output,JSON.stringify(policy,null,2)+'\n',{flag:'wx'});
