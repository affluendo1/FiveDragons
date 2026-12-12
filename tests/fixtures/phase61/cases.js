import {play,readings,line,tests} from '../phase5/cases.js';
import {fixture} from '../phase6/cases.js';
import {finalReview} from '../../../pavilion/review-results.js';
import {planCoachReview} from '../../../pavilion/coach-dialogue.js';
import {explainReview} from '../../../pavilion/coach-explain.js';
import {additions} from '../../../scripts/phase6-candidate.mjs';
const fen='4k3/5q2/8/8/2N5/8/8/4K3 w - - 0 1';
export function example(key,ok) {
  if(key==='fork-line'){
    const g=play(fen,'c4d6 e8d8');
    const raw=readings(g);
    raw[0].played=raw[0].best=line(ok?'c4d6 e8f8 d6f7':'c4d6 e8f8 d6c4');
    raw[0].pointLoss=0;
    const entries=finalReview(raw,g.headers,g.tiles).entries;
    return {g,entries,index:0,run:(r,v,l)=>explainReview(entries,g.tiles,g.headers,0,l,v,r).dialogue};
  }
  if(key.startsWith('grade.')){
    // Bind frozen classification inputs, without asking a detector to
    // promote the move. Same legal board with a provisional label is barred.
    const g=play(fen,"c4d6 e8d8");
    const entries=readings(g);
    entries[0].label=key[6].toUpperCase()+key.slice(7);
    entries[0].provisional=!ok;
    return {g,entries,index:0,run:(r,v,l)=>planCoachReview(entries,g.tiles,g.headers,l,v,null,r).messages[0]};
  }
  return additions[key]?fixture(key,ok):tests.get(key)(ok);
}
