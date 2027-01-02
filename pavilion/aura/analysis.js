import { Jade } from '../jade.js';
let cache;
export async function study(root,codes,ratings,signal,progress=()=>{}){
 // One tactical review per game, reusable across all render sizes.
 const key=JSON.stringify([root,codes,ratings]);
 if(cache?.key===key)return cache.rows;
 const depth=13,firstMs=115,deeperMs=230,playedMs=145;
 const engine=new Jade('jade/stockfish-18-lite-single.js');
 let proof,timer,idle,watch,stopped=false;
 try{
  proof=new Worker(new URL('./review.js',import.meta.url),{type:'module'});
  const rows=[];
  let finished=0;
  const complete=new Promise((resolve,reject)=>{
   proof.onerror=e=>reject(new Error(e.message||'Tactical review could not start.'));
   proof.onmessage=({data})=>{
    if(data.error)return reject(new Error(data.error));
    rows[data.i].evidence=data.result;
    watch();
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
    const position={root,tiles:codes.slice(0,i)},opts={position,hash:24,signal};
    let lines=await engine.search({...opts,count:3,depth,time:firstMs});
    if(!lines.length)throw Error('Stockfish returned no candidates.');
    const strong=lines.some(l=>l.score.type==='mate')||!lines.some(l=>l.pv[0]===codes[i])||
     Math.abs(lines[0].score.value-lines[1]?.score.value)>100;
    if(strong&&lines[0].depth<depth){
     const deeper=await engine.search({...opts,count:3,depth:15,time:deeperMs});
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
   const timeout=()=>{
    const err=Error('Analysis time limit reached');
    err.completed=rows.map(r=>r?.evidence?r:undefined);
    reject(err);
   };
   watch=()=>{clearTimeout(idle);idle=setTimeout(timeout,15000);};
   watch();
   timer=setTimeout(timeout,Math.max(35000,codes.length*700));
  });
  await Promise.race([Promise.all([complete,search()]),deadline]);
  cache={key,rows};return rows;
 }finally{stopped=true;clearTimeout(timer);clearTimeout(idle);engine.worker.terminate();proof?.terminate();}
}

