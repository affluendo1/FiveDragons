// Synthetic lines exercise legal continuations, not engine strength.
import {Chess} from 'chess.js';
import {rateLedger} from '../../pavilion/ledger-pass.js';
import {play, readings, line, tests} from './phase5/cases.js';
import {example} from './phase61/cases.js';
import {finalReview} from '../../pavilion/review-results.js';
import {planCoachReview} from '../../pavilion/coach-dialogue.js';
import {review} from '../../scripts/phase62-games.mjs';

const rows={
  "review-decoy":["6r1/6k1/5q2/3Q4/8/5R2/8/6K1 w - - 0 1","","d5g8 g7g8 f3f6"],
  'remove-defender':['k7/8/4b3/3q4/8/8/8/3RR1K1 w - - 0 1','','e1e6 a8a7 d1d5'],
  deflection:['k7/8/4r3/3nr3/2B5/2n5/8/4R1K1 w - - 0 1','','c4d5 e5d5 e1e6'],
  zwischenzug:['6k1/8/8/3p4/q3P3/8/8/R3R1K1 b - - 0 1','d5e4','a1a4 g8f7 e1e4'],
  'square-clearance':['7k/8/8/8/8/8/4B2q/K3R3 w - - 0 1','','e2d3 h8g7 e1e2 g7h8 e2h2'],
}
export function releaseExample(key,ok) {
  const result=(g,index,entries)=>({g,index,entries,run:(r,v,lens)=>
    planCoachReview(entries,g.tiles,g.headers,lens,v,null,r).messages[index]});
  if(key.startsWith('ordinary-')) {
    const {g,index,entries}=example(key.slice(9),ok);
    return result(g,index,entries);
  }
  if (key==='grade.miss') {
    const {game,entries}=review('phase62/qe6');
    if(!ok) entries[18].opportunity=undefined;
    return result(game,18,entries);
  }
  if(key==='grade.mistake'||key==='grade.blunder'){
    const {g}=tests.get('refuted')(true), entries=readings(g), move=g.tiles[0];
    const alternative=line('c4d2',0);
    const played={...line('c4d6 e7d6',key==='grade.mistake'?-150:-300),rank:2};
    entries[0]=rateLedger({index:1,move,legalMoves:new Chess(move.before).moves().length,phase:entries[0].phase},
      [alternative,played],null,true);
    if(!ok)entries[0].provisional=true;
    return result(g,0,finalReview(entries,g.headers,g.tiles).entries);
  }
  if(!Object.hasOwn(rows,key))return example(key,ok);
  const [fen,setup,pv]=rows[key], codes=pv.split(' ');
  const g=play(fen,(setup+' '+codes[0]).trim()),index=g.index-1;
  g.play(g.hand.moves({verbose:true}).find(m=>m.lan!==codes[1]).lan);
  const raw=readings(g),candidate=line(ok?pv:codes.slice(0,2).join(' '));
  Object.assign(raw[index],{played:candidate,best:candidate,pointLoss:0});
  return result(g,index,finalReview(raw,g.headers,g.tiles).entries);
}
