import {tests, play, readings, line} from '../phase5/cases.js';
import {finalReview} from '../../../pavilion/review-results.js';
import {explainReview} from '../../../pavilion/coach-explain.js';
import {planCoachReview} from '../../../pavilion/coach-dialogue.js';

export const cases=new Map(tests);
function board(key,fen,yes,no) {
  cases.set(key,ok=>{
    const g=play(fen,ok?yes:no);
    const reply=g.hand.moves({verbose:true})[0];
    if (reply) g.play(reply.lan);
    return {g,index:0,entries:finalReview(readings(g),g.headers,g.tiles).entries};
  });
}
board('tactical.battery','7k/8/8/8/8/2K5/4R3/R6q w - - 0 1','e2e1','e2e3');
board('tactical.countercheck','8/8/8/7k/8/8/P3r3/3BK3 w - - 0 1','d1e2','e1e2');
board('mate.checkmate','7k/8/5KQ1/8/8/8/8/8 w - - 0 1','g6g7','g6g5');
board('promotion.passed-pawn','7k/8/8/4P3/8/8/8/K7 w - - 0 1','e5e6','a1b1');
board('promotion.protected-passer','7k/8/8/3PP3/8/8/8/K7 w - - 0 1','e5e6','a1b1');
board('promotion.connected-passers','7k/8/8/4P3/3P4/8/8/K7 w - - 0 1','e5e6','a1b1');
board('defence.blockade-passer','7k/8/8/4p3/R7/8/8/K7 w - - 0 1','a4e4','a4d4');
board('endgame.rook-behind-passer','7k/8/8/2P5/8/8/8/R5K1 w - - 0 1','a1c1','a1b1');
board('position.central-control','7k/8/8/8/8/8/P7/1K4N1 w - - 0 1','g1f3','g1h3');
board('position.doubled-rooks','7k/8/2R5/8/8/8/8/R5K1 w - - 0 1','a1c1','a1b1');
board('position.hanging-pawns','7k/8/8/8/4P3/3P4/8/1K6 w - - 0 1','d3d4','b1a1');
board('position.king-safety','r6k/8/8/8/8/8/3P1P2/4K3 w - - 0 1','e1f1','e1e2');
board('position.isolated-pawn','7k/2p5/8/8/8/8/2P5/1K6 w - - 0 1','c2c3','b1a1');
board('also-central-control','7k/8/8/8/8/5p2/P7/1K4N1 w - - 0 1','g1f3','g1h3');
board('also-pawn-chain','7k/8/8/8/3p4/3n4/2P1P3/6K1 w - - 0 1','c2d3','c2c4');
board('also-isolated-pawn','7k/8/8/3p4/8/3n4/2P5/6K1 w - - 0 1','c2d3','g1f1');
board('also-open-file','7k/8/8/8/8/8/P7/R1n3K1 w - - 0 1','a1c1','g1f1');
board('also-semi-open-file','7k/2p5/8/8/8/8/P7/R1n3K1 w - - 0 1','a1c1','g1f1');
board('also-seventh-rank','7k/n7/8/8/8/8/8/R5K1 w - - 0 1','a1a7','a1a6');
board('also-doubled-pawns','7k/8/8/8/3p4/2P5/3P4/1K6 w - - 0 1','c3d4','c3c4');
board('also-hanging-pawns','7k/8/8/8/3pP3/2P5/8/1K6 w - - 0 1','c3d4','b1a1');
board('also-king-safety','r6k/8/8/8/8/8/3P1P2/4Kn2 w - - 0 1','e1f1','e1e2');
board('also-doubled-rooks','7k/8/2R5/8/8/8/8/R1n3K1 w - - 0 1','a1c1','g1f1');
board('also-outpost','7k/8/8/3p4/2P5/2N5/8/1K6 w - - 0 1','c3d5','c3e2');
board('delivery.quiet-evidence','7k/8/8/8/8/8/7n/1K4N1 w - - 0 1','g1f3','b1a1');
board('delivery.first-move-purpose','7k/8/8/8/8/8/4p3/R3R1K1 w - - 0 1','e1e2','g1h1');
cases.set('checking-offer',tests.get('recorded'));
cases.set('delivery.alternative-line',ok=>{
  const g=play(undefined,'e2e4 e7e5'), raw=readings(g);
  Object.assign(raw[0],{best:{...line('d2d4 d7d5',85),depth:ok?18:17},played:line('e2e4 e7e5',25),
    matched:true,constrained:false,pointLoss:.04});
  return {g,index:0,entries:finalReview(raw,g.headers,g.tiles).entries};
});
export function fixture(key,ok) {
  const {g,index,entries}=cases.get(key)(ok);
  const detailed=!/^(position\.|opening\.|recorded$)/.test(key);
  const run=(r,v,lens)=>detailed ? explainReview(entries,g.tiles,g.headers,index,lens,v,r).dialogue :
    planCoachReview(entries,g.tiles,g.headers,lens,v,null,r).messages[index];
  return {g,index,entries,run};
}
