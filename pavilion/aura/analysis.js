import { Jade } from '../jade.js';
let cache;
export async function study(root,codes,ratings,signal,progress=()=>{},mobile=false,full=false,profile='default'){
 const fast=!full&&profile==='fast',quality=full||profile==='quality';
 const rank=quality?2:fast?0:1;
 const key=JSON.stringify([root,codes,ratings]);
 if(cache?.key===key&&cache.rank>=rank)return cache.rows;
 const depth=quality?13:fast?10:mobile?11:13;
 const firstMs=quality?115:fast?35:mobile?55:85;
 const deeperMs=quality?230:fast?95:mobile?130:185;
 const playedMs=quality?145:fast?60:mobile?85:120;
 const engine=new Jade('jade/stockfish-18-lite-single.js');
 let proof,timer,stopped=false;
 try{
  proof=new Worker(new URL('./review.js',import.meta.url),{type:'module'});
  const rows=[];
  let finished=0;
  const complete=new Promise((resolve,reject)=>{
   proof.onerror=e=>reject(new Error(e.message||'Tactical review could not start.'));
   proof.onmessage=({data})=>{
    if(data.error)return reject(new Error(data.error));
    rows[data.i].evidence=data.result;
    progress(++finished,codes.length,true);
    if(finished===codes.length)resolve();
   };
   signal.addEventListener('abort',()=>reject(signal.reason),{once:true});
  });
  proof.postMessage({root,codes});
  // Analyse the finishing sequence first so it survives a time-limited
  // review. The evidence worker indexes the full PGN by ply.
  const search=async()=>{
   await engine.ready;
   const split=Math.max(0,codes.length-16);
   for(let k=0;k<codes.length;k++){
    const i=(split+k)%codes.length;
    if(stopped)return;
    signal.throwIfAborted();
    const position={root,tiles:codes.slice(0,i)},opts={position,hash:mobile?12:24,signal};
    let lines=await engine.search({...opts,count:3,depth,time:firstMs});
    if(!lines.length)throw Error('Stockfish returned no candidates.');
    const strong=lines.some(l=>l.score.type==='mate')||!lines.some(l=>l.pv[0]===codes[i])||
     Math.abs(lines[0].score.value-lines[1]?.score.value)>100;
    // Spend Fast's second search only on mating lines and the finish.
    const critical=i>=split||lines.some(l=>l.score.type==='mate');
    if(strong&&(!fast||critical)&&lines[0].depth<depth){
     const deeper=await engine.search({...opts,count:3,depth:quality?15:depth+2,time:deeperMs});
     if(deeper[0]?.depth>=lines[0].depth)lines=deeper;
    }
    let playedLine;
    if(!lines.some(l=>l.pv[0]===codes[i])){
     [playedLine]=await engine.search({...opts,roots:[codes[i]],count:1,depth:14,time:playedMs});
    }
    rows[i]={lines,playedLine};
    proof.postMessage({i,lines,playedLine,rating:ratings[i%2]});
   }
  };
  // Never let an unresponsive engine or evidence worker block export.
  const deadline=new Promise((_,reject)=>{
   timer=setTimeout(()=>{
    const err=Error('Analysis time limit reached');
    err.completed=rows.map(r=>r?.evidence?r:undefined);
    reject(err);
   },quality?Math.max(35000,codes.length*700):fast?12000:mobile?18000:35000);
  });
  await Promise.race([Promise.all([complete,search()]),deadline]);
  cache={key,rows,rank};return rows;
 }finally{stopped=true;clearTimeout(timer);engine.worker.terminate();proof?.terminate();}
}

