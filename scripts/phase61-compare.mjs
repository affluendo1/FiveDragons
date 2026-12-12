// Run the same measurement code against the real historical runtime. Avoid
// treating today's resolver with yesterday's catalogue as a baseline.
import {execFileSync} from 'node:child_process';
import {copyFileSync,mkdtempSync,mkdirSync,symlinkSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';

const base='069ee025463c1e29753afb3b78ec70c495ef15f8';
const old=mkdtempSync(join(tmpdir(),'bestmove-'));
try{
  execFileSync('git',['archive','--output',join(old,'base.tar'),base,
    'pavilion','scripts','tests','coach-dialogue','package.json','docs/phase6']);
  execFileSync('tar',['xf','base.tar'],{cwd:old});
  mkdirSync(join(old,'public'));
  for(const path of ['public/openings.json','scripts/phase61-benchmark.mjs','pavilion/coach-diversity.js'])
    copyFileSync(path,join(old,path));
  symlinkSync(resolve('node_modules'),join(old,'node_modules'),'junction');
  for(const cwd of [old,process.cwd()]){
    execFileSync(process.execPath,['--expose-gc','scripts/phase61-benchmark.mjs',join(old,'baseline.json'),
      ...(cwd===old?['--prior']:[])],{cwd,stdio:'inherit'});
  }
}finally{
  rmSync(old,{recursive:true,force:true});
}
