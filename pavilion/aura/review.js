import { Chess } from 'chess.js';
import { tileCode } from '../hand.js';
import { tacticalEpisodes, reviewEpisodes } from '../chess-evidence.js';
import { expectedScore } from '../fortune.js';

// Keep the legal Move objects in the worker. Their methods are needed for
// recaptures, en passant, and reconstructing proven continuations.
let moves;
function summarize(e) {
 const motif=e.rootMotifs[0],link=e.connection;
 return {
  code:tileCode(e.move), stage:e.lifecycle, status:e.status,
  title:motif?.headline || (e.mate||e.engineMate?'Mating attack':link?.mechanism?.replaceAll('-',' ')||'Material gain'),
  detail:link?.detail||motif?.explanation||'',
  line:e.steps.slice(0,10).map(x=>x.move.san).join(' '),
  key:e.continuation.join(' '), target:link?.payoffSquare||motif?.targets?.[0]?.square
 };
}
export function review(i,lines,playedLine,rating){
 const m=moves[i],best=lines[0],played=lines.find(l=>l.pv[0]===tileCode(m))||playedLine;
 const pointLoss=best&&played?Math.max(0,expectedScore(best.score,rating)-expectedScore(played.score,rating)):undefined;
 const entry={best,played,runnerUp:lines[1],pointLoss};
 const evidence=reviewEpisodes(entry,m,moves.slice(i+1,i+9),moves[i-1]).map(summarize);
 const options=tacticalEpisodes(m.before,lines,[],[],moves[i-1]).map(summarize);
 const alternatives=options.filter(e=>e.code!==tileCode(m));
 // An engine branch is only a possibility. Never label a predicted payoff as played.
 const actual=evidence.find(e=>['executed','created'].includes(e.stage))||
  (pointLoss<=.07&&options.find(e=>e.code===tileCode(m)));
 const findings=evidence.length?evidence:actual?[actual]:[];
 return {findings,alternatives,actual:actual||null};
}
export function setup(root,codes){
 const chess=new Chess(root);
 moves=codes.map(code=>chess.move(code));
}
if(typeof self!=='undefined')self.onmessage=({data})=>{
 try{
  if(data.root){setup(data.root,data.codes);return;}
  self.postMessage({i:data.i,result:review(data.i,data.lines,data.playedLine,data.rating)});
 }catch(e){self.postMessage({error:e.message});}
};
