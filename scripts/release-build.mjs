import {readFileSync} from 'node:fs';
import {build} from 'vite';
import {createResolver} from '../pavilion/coach-compose.js';

const request=process.argv[2];
const pages=process.env.GITHUB_ACTIONS==='true' && process.env.GITHUB_REF==='refs/heads/main';
if(pages && request && request!=='release')throw Error('Only a release build can run on Pages');
const mode=pages?'release':request??'development';
if(mode==='development')await build();
else {
  const policy=JSON.parse(readFileSync('release/policy.json'));
  if(mode==='release' && policy.mode==='legacy'){
    console.log('Explicit legacy rollback');
    await build();
  }else{
    if(!['release','rehearsal'].includes(mode))throw Error('Invalid target');
    const rehearsal=mode==='rehearsal';
    const candidate=await import('./phase62-release.mjs');
    const artifact=rehearsal?candidate.stage():candidate.approved(policy);
    const config={mode:rehearsal?'test-only':'approved',enabled:rehearsal?candidate.enabled:policy.allowlist};
    const {records,counts,...compact}=artifact;
    compact.compiled=compact.compiled.map(({id,voice,scenario,slot,approved,template,tokens,guard})=>{
      const {fixtures,fingerprint,...rules}=guard;
      return {id,voice,scenario,slot,approved,template,tokens,guard:rules};
    });
    createResolver(compact,config);
    console.log(config.mode,compact.compiled.length,'components',Buffer.byteLength(JSON.stringify(compact)),'bytes');
    await build({build:{outDir:rehearsal?'test-results/rehearsal':'dist'},
      plugins:[{name:'authorised-coach',enforce:'pre',load(id){
        if(id.endsWith('/pavilion/coach-installation.js'))return "import {createResolver} from './coach-compose.js';export const installedCoach=createResolver("+
          JSON.stringify(compact)+','+JSON.stringify(config)+');';
      }}]});
  }
}
