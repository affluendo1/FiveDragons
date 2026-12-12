// Writer examples are prompts, never sources of scores, causes or endings.
// Use short legal reconstructions and counterexamples where the author's
// stipulated intent, victory, second episode or assessment is not established.
import {River} from '../../../pavilion/hand.js';
import {readings,tests,line,play} from './cases.js';
import {finalReview} from '../../../pavilion/review-results.js';
import {reviewNarrative} from '../../../pavilion/review-narrative.js';
import {coachSummary} from '../../../pavilion/coach-dialogue.js';
import titles from '../../../coach-dialogue/phase5/summary-cases.json' with {type:'json'};

const endings = {
  11:['0-1','White lost on time'],16:['1-0','Black abandoned'],17:['0-1','Adjudication'],
  21:['1/2-1/2','Draw by agreement'],25:['1/2-1/2','Threefold repetition claimed'],
  35:['1-0','Black flagged'],37:['1/2-1/2','Draw agreed'],
};
const fixtures = {
  2:'narrative.comeback',3:'narrative.reversals',4:'narrative.failed-conversion',5:'narrative.advantage',
  6:'refuted',7:'tactical.interposition',8:'narrative.short-mate',10:'defence.stalemate',
  12:'narrative.short-mate',13:'narrative.balanced',18:'narrative.balanced',19:'promotion.underpromotion',
  23:'defence.insufficient-material',26:'recorded',27:'recorded',28:'abandoned',29:'refuted',30:'recorded',
  31:'tactical.interposition',32:'narrative.endgame-transition',34:'mate.hook-mate',
  35:'narrative.equaliser',36:'narrative.short-mate',
};
const plain=()=>River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 *');
export function summaryCases(){
  return titles.map((title,i)=>{
    const id=i+1;
    let {g,entries}=fixtures[id]?tests.get(fixtures[id])(true):{g:plain()};
    if (id===9 || id===15) g=play('8/4k3/8/8/8/8/4PK2/8 w - - 0 1','f2e3 e7e6 e3e4 e6d6 e4f5 d6d5 e2e4 d5d6 f5f6 d6d7 e4e5 d7e8 f6e6');
    if (id===22 || id===25) g=play(undefined,'g1f3 g8f6 f3g1 f6g8 '.repeat(id===22?4:2));
    if (id===24) g=play('7k/8/8/8/8/8/R7/1K6 w - - 149 81','a2a3');
    if (id===33) g=play('8/6k1/5p2/3Q4/8/8/5R2/6K1 w - - 0 1','d5g8 g7g8 f2f6');
    if (id===37) g=play('7k/8/7P/8/8/1B6/8/K7 w - - 0 1','b3c4');
    if (id===28) {
      const first={...entries[0],best:line('a1a2 h7g6',650),played:line('e1f1 e8e3',-650),pointLoss:.5};
      g=play(g.root,'e1f1 e8e3');
      entries=readings(g);entries[0]=first;
      entries=finalReview(entries,{},g.tiles).entries;
    }
    if(id===20||id===21) g.headers.BestMoveDrawEvents='2:Black:offer,'+(id===20?'3:White:decline':'8:White:accept');
    if(endings[id]) [g.headers.Result,g.headers.Termination]=endings[id];
    else if([1,14,19,31].includes(id)) g.headers.Result='1-0';
    else if(id===12) g.headers.Result='0-1';
    else if(id===36) g.headers.Termination='Black resigned';
    else if([18,32].includes(id)) g.headers.Result='*';
    entries??=readings(g);
    // Controlled mover-relative scores isolate trajectory from move grading.
    if([1,11,14,15].includes(id)) {
      entries.forEach((e,j)=>{
        const sign=e.color==='w'?1:-1;
        let before=600,after=600;
        if(id===14 && j<2) {before=0;after=j?600:0;}
        if(id===15) {before=j?0:600;after=0;}
        e.best=line(before===after?g.tiles[j].lan:id===15?'f2g3':'c7c5',before*sign);
        e.played=line(g.tiles[j].lan,after*sign);
      });
    }
    const n=reviewNarrative(entries,g.tiles,g.headers);
    return {id,title,n,g,entries,run:(voice,r)=>coachSummary(entries,g.headers,g.tiles,voice,r)};
  });
}
