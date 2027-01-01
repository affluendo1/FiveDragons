import { Jade } from '../jade.js';
let cache;
export async function study(root,codes,ratings,signal,progress){
 const key=JSON.stringify([root,codes,ratings]);
 if(cache?.key===key)return cache.rows;
 const engine=new Jade('jade/stockfish-18-lite-single.js');
 let proof;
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
  const search=async()=>{
   await engine.ready;
   for(let i=0;i<codes.length;i++){
    signal.throwIfAborted();
    const position={root,tiles:codes.slice(0,i)},opts={position,hash:24,signal};
    let lines=await engine.search({...opts,count:3,depth:13,time:115});
    if(!lines.length)throw Error('Stockfish returned no candidates.');
    const strong=lines.some(l=>l.score.type==='mate')||!lines.some(l=>l.pv[0]===codes[i])||
     Math.abs(lines[0].score.value-lines[1]?.score.value)>100;
    if(strong&&lines[0].depth<13){
     const deeper=await engine.search({...opts,count:3,depth:15,time:230});
     if(deeper[0]?.depth>=lines[0].depth)lines=deeper;
    }
    let playedLine;
    if(!lines.some(l=>l.pv[0]===codes[i])){
     [playedLine]=await engine.search({...opts,roots:[codes[i]],count:1,depth:14,time:145});
    }
    rows.push({lines,playedLine});
    proof.postMessage({i,lines,playedLine,rating:ratings[i%2]});
   }
  };
  await Promise.all([complete,search()]);
  cache={key,rows};return rows;
 }finally{engine.worker.terminate();proof?.terminate();}
}
