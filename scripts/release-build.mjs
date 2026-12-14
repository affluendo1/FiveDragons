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
  const {version}=JSON.parse(readFileSync('package.json'));
  if (version.startsWith('2.1.2-'))
    throw Error('BestMove 2.1.2 is an engineering preview. Production requires a separately approved Bible 5.2 release.');
  const connectedVersion=['2.1.0','2.1.1'].includes(version);
  if(mode==='release' && connectedVersion && policy.mode!=='connected-coach')
    throw Error('Missing or stale Connected Coach approval package');
  if (mode === 'release' && version === '2.1.2') {
    const {approveBible52} = await import('./bible52-approval.mjs');
    const packet = approveBible52(policy);
    await build({plugins:[{name:'approved-bible52',enforce:'pre',load(id){
      if (id.endsWith('/pavilion/coach-editorial-installation.js')) return ("import {createEditorial52Session as createEditorialSession} from './coach-editorial52.js';export const installedEditorialBank={createEditorialSession,packet:" +
        JSON.stringify(packet) + '};');
    }}]});
  } else if(mode==='release' && policy.mode==='legacy'){
    console.log('Explicit legacy rollback');
    await build();
  }else if(mode==='release' && policy.mode==='connected-coach'){
    const {approveEditorialRelease}=await import('./bible51-release.mjs');
    const packet=approveEditorialRelease(policy);
    if(!connectedVersion)throw Error('Unsupported Connected Coach release version');
    await build({plugins:[{name:'approved-connected-coach',enforce:'pre',load(id){
      if(id.endsWith('/pavilion/coach-editorial-installation.js'))return "import {createEditorialSession} from './coach-editorial.js';export const installedEditorialBank={createEditorialSession,packet:"+
        JSON.stringify(packet)+'};';
    }}]});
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
