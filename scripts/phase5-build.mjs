import { readFileSync } from 'node:fs';
import { build } from 'vite';
import { enabled, stage, reviewedArtifact } from './phase61-candidate.mjs';

const [mode, file] = process.argv.slice(2);
if (!['test-only','approved'].includes(mode)) throw Error('Explicit build mode required');
const decisions = file && JSON.parse(readFileSync(file));
const artifact = mode==='approved' ? reviewedArtifact(decisions) : stage();
const allow = decisions?.allowlist ?? enabled;
if (!Array.isArray(allow) || allow.some(id=>!enabled.includes(id))) throw Error('Unknown route');
const {records,counts,...compact} = artifact;
compact.compiled = compact.compiled.filter(v=>allow.includes(v.scenario)).map(v=>{
  const {fixtures,fingerprint,...guard} = v.guard;
  return {id:v.id,voice:v.voice,scenario:v.scenario,slot:v.slot,approved:v.approved,template:v.template,tokens:v.tokens,guard};
});
console.log(mode,compact.compiled.length,'components,',Buffer.byteLength(JSON.stringify(compact)),'bytes');
// Replaces one source module only inside this invocation. Never writes dist,
// changes the default build or emits the bank, developer receipts or reports.
await build({
  build:{outDir:'test-results/coach-'+mode},
  plugins:[{name:'local-coach-installation',enforce:'pre',load(id) {
    if (!id.endsWith('/pavilion/coach-installation.js')) return;
    return "import { createResolver } from './coach-compose.js';\nexport const installedCoach=createResolver(" +
      JSON.stringify(compact)+','+JSON.stringify({mode,enabled:allow})+');';
  }}],
});
