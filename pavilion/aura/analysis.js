import { Jade } from '../jade.js';
let cache;
export async function study(root,codes,ratings,signal,progress=()=>{},mobile=false,full=false){
 const key=JSON.stringify([root,codes,ratings]);
 if(cache?.key===key&&(!full||cache.full))return cache.rows;
 if(full)mobile=false;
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
    let lines=await engine.search({...opts,count:3,depth:mobile?11:13,time:full?115:mobile?55:85});
    if(!lines.length)throw Error('Stockfish returned no candidates.');
    const strong=lines.some(l=>l.score.type==='mate')||!lines.some(l=>l.pv[0]===codes[i])||
     Math.abs(lines[0].score.value-lines[1]?.score.value)>100;
    if(strong&&lines[0].depth<(mobile?11:13)){
     const deeper=await engine.search({...opts,count:3,depth:mobile?13:15,time:full?230:mobile?130:185});
     if(deeper[0]?.depth>=lines[0].depth)lines=deeper;
    }
    let playedLine;
    if(!lines.some(l=>l.pv[0]===codes[i])){
     [playedLine]=await engine.search({...opts,roots:[codes[i]],count:1,depth:14,time:full?145:mobile?85:120});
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
   },full?Math.max(35000,codes.length*900):mobile?18000:35000);
  });
  await Promise.race([Promise.all([complete,search()]),deadline]);
  cache={key,rows,full};return rows;
 }finally{stopped=true;clearTimeout(timer);engine.worker.terminate();proof?.terminate();}
}

