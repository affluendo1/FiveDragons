// Re-run both historical classifiers and renderers from immutable archives.
// The same legal decisions and engine searches are supplied to all three.
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdtempSync,rmSync,symlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {review,names} from './phase62-games.mjs';
import {stage,resolverFor} from './phase62-release.mjs';
import {planCoachReview,coachSummary} from '../pavilion/coach-dialogue.js';
import {explainReview} from '../pavilion/coach-explain.js';
import {loadOpenings} from '../pavilion/openings.js';
import {manifest} from './coach-compiler.mjs';
import fixed from '../tests/fixtures/phase62/stockfish.json' with {type:'json'};

const openings=JSON.parse(readFileSync('public/openings.json'));
await loadOpenings(openings);
const tmp=mkdtempSync(tmpdir()+'/bestmove62-');
const prior={public:'ebc85135ca02fd0c2a33d052095681d2e368452f',phase61:'9229ee99466c862700193f118a1c68cc24eafed5'};
const output=(name,obj)=>writeFileSync('docs/phase6.2/'+name+'.json',JSON.stringify(obj,null,2)+'\n');
const resolver=resolverFor(stage()),current={planCoachReview,coachSummary,explainReview,resolver};
const inc=(obj,label)=>obj[label]=(obj[label]??0)+1;
const tally={public:{},phase61:{},candidate:{}},changed=[],all=[],examples=[],summary=[];
try{
  const sources={};
  for(const [version,ref] of Object.entries(prior)){
    const path=tmp+'/'+version;
    execFileSync('tar',['-x','-C',tmp],{input:execFileSync('git',['archive','--prefix='+version+'/',ref,'pavilion','package.json'],{maxBuffer:100000000})});
    symlinkSync(resolve('node_modules'),path+'/node_modules');
    const read=p=>import(path+'/pavilion/'+p+'.js');
    sources[version]={...await read('coach-dialogue'),...await read('ledger-pass'),...await read('review-results')};
    if(version==='phase61'){
      await (await read('openings')).loadOpenings(openings);
      sources[version].explainReview=(await read('coach-explain')).explainReview;
    }
  }
  sources.candidate=current;
  const tier=(name,focused)=>Object.fromEntries(Object.entries(sources).map(([k,s])=>[k,review(name,focused,s.rateLedger,s.finalReview)]));
  const compare=(name,set,i)=>{
    const e=set.candidate.entries[i],m=set.candidate.game.tiles[i];
    const grades=Object.fromEntries(Object.keys(set).map(k=>[k,set[k].entries[i].label]));
    return {name,ply:i+1,san:m.san,grades,depth:e.depth,best:e.best?.score,played:e.played?.score,witness:e.immediateMate??e.opportunity??e.resource??e.investment};
  };
  const corpus=[];
  for(const name of names){
    const set=tier(name,false);
    const size=set.candidate.entries.length;
    assert.equal(set.candidate.inputs.length,size);
    corpus.push({name,plies:size,depth:set.candidate.inputs[0][1][0].depth});
    for(let i=0;i<size;i++){
      const record=compare(name,set,i);
      for(const [key,label] of Object.entries(record.grades))inc(tally[key],label);
      if(new Set(Object.values(record.grades)).size>1)changed.push(record);
    }
  }
  for(const name of [...new Set(fixed.rows.map(r=>r.name))]){
    const set=tier(name,true);
    for(const r of fixed.rows.filter(r=>r.name===name))all.push(compare(name,set,r.ply-1));
    if(name.startsWith('intelligence'))continue;
    const plies=name.endsWith('qe6')?[18,19,20,21]:[22,23,24,30,31,33,39,40,41,44,65,74];
    for(const voice of manifest.voices){
      const story={name,voice};
      for(const [key,s] of Object.entries(sources)){
        const {entries,game:g}=set[key];
        story[key]=s.coachSummary(entries,g.headers,g.tiles,voice,s.resolver)?.text;
      }
      summary.push(story);
      for(const viewer of ['w','b','both']){
        const rows=plies.map(ply=>({name,voice,viewer,ply}));
        for(const [key,s] of Object.entries(sources)){
          const {entries,game:g}=set[key];
          const plan=s.planCoachReview(entries,g.tiles,g.headers,viewer,voice,null,s.resolver);
          for(const row of rows){
            const i=row.ply-1,m=plan.messages[i];
            const exp=s.explainReview?.(entries,g.tiles,g.headers,i,viewer,voice,s.resolver);
            row[key]={grade:entries[i].label,text:m.text,id:m.id,explain:exp?.dialogue.text,
              demonstration:exp?.moves.map(m=>m.san),source:exp?.source};
          }
        }
        examples.push(...rows);
      }
    }
  }
  output('classifications',{prior,corpus,tally,changed,focused:all});
  output('examples',{summary,examples});
  console.log(tally,changed.length,all.map(x=>x.san+' '+x.grades.phase61+' -> '+x.grades.candidate));
}finally{rmSync(tmp,{recursive:true,force:true})}
