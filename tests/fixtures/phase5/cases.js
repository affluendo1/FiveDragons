import { readFileSync } from 'node:fs';
import { River } from '../../../pavilion/hand.js';
import { coachPreview, branchCoach, coachSummary, planCoachReview } from '../../../pavilion/coach-dialogue.js';
import { entryTactics, finalReview } from '../../../pavilion/review-results.js';
import { handPhase } from '../../../pavilion/ledger.js';
import { Chess } from 'chess.js';
import cages from '../intelligence/phase3-development.json' with {type:'json'};
import lines from '../intelligence/phase4-lines.json' with {type:'json'};

export const line = (codes,value=0) => ({depth:18, rank:1, pv:codes.split(' '), score:{type:'cp',value}});
export const nd = () => River.fromPGN(readFileSync(new URL('../intelligence/nd3.pgn',import.meta.url),'utf8'));
export function play(fen, codes) {
  const g = new River(fen);
  for (const code of codes.split(' ').filter(Boolean)) g.play(code);
  return g;
}
export const readings = g => g.tiles.map((m,i)=>({index:i+1,move:m.san,color:m.color,label:'Good',phase:handPhase(new Chess(m.before))}));
export const tests = new Map();
function review(id, fixture) {
  tests.set(id, positive => {
    const [g,index,raw=readings(g)] = fixture(positive);
    const entries = finalReview(raw,g.headers,g.tiles).entries;
    return {g, index, entries, run:(r,v,lens)=>planCoachReview(entries,g.tiles,g.headers,lens,v,null,r).messages[index]};
  });
}
function board(id,fen,yes,no) {
  review(id, ok=>{
    const g = play(fen,ok?yes:no);
    const next = g.hand.moves({verbose:true})[0];
    if (next) g.play(next.lan);
    return [g,0];
  });
}
// Replay the original six Phase 2 controls through the normal coach too.
// The two home-rank positions differ in how the king is confined.
export const finishes = [...cages.mate,
  ['ladder-mate', '7k/R7/8/8/8/8/8/1R4K1 w - - 0 1', 'b1b8', 'b1b5'],
  ['arabian-mate', '7k/R7/5N2/8/8/8/8/6K1 w - - 0 1', 'a7h7', 'a7g7'],
  ['anastasia-mate', '8/8/4N1pk/8/8/8/8/1K3R2 w - - 0 1', 'f1h1', 'f1f2'],
  ['epaulette-mate', '3rkr2/8/3Q4/8/8/8/8/6K1 w - - 0 1', 'd6e6', 'd6c6'],
  ['dovetail-mate', '8/8/5K2/6Q1/2pk4/3p4/8/8 w - - 0 1', 'g5e5', 'g5g6'],
  ['boden-mate', '2kr4/3p4/3B4/1B6/8/8/8/7K w - - 0 1', 'b5a6', 'b5a4'],
  ['back-rank-mate','6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1','a1a8','a1a7'],
  ['smothered-mate','6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1','e5f7','e5g6'],
];
for (const [name,fen,yes,no] of finishes) board('mate.'+name,fen,yes,no);
for (const [key,args] of Object.entries({
  'tactical.fork':['4k3/5q2/8/8/2N5/8/8/4K3 w - - 0 1','c4d6','c4d2'],
  'tactical.absolute-pin':['4k3/4n3/8/8/8/8/8/R5K1 w - - 0 1','a1e1','a1b1'],
  'tactical.relative-pin':['4q2k/4n3/8/8/8/8/8/R5K1 w - - 0 1','a1e1','a1b1'],
  'tactical.skewer':['4r2k/4q3/8/8/8/8/8/R5K1 w - - 0 1','a1e1','a1b1'],
  'tactical.discovered-check':['4k3/8/8/8/8/8/4B3/4R1K1 w - - 0 1','e2d3','g1h1'],
  'tactical.double-check':['4k3/8/8/8/8/8/4B3/4R1K1 w - - 0 1','e2b5','e2d3'],
  'promotion.promotion':['7k/P7/8/8/8/8/6p1/3K4 w - - 0 1','a7a8q','a7a8n'],
  'promotion.underpromotion':['7k/P7/8/8/8/8/6p1/3K4 w - - 0 1','a7a8n','a7a8q'],
  'promotion.en-passant':['7k/8/8/3pP3/8/8/8/3K4 w - d6 0 2','e5d6','e5e6'],
  'defence.stalemate':['7k/5K2/8/8/8/8/6Q1/8 w - - 0 1','g2g6','g2g3'],
  'defence.insufficient-material':['7k/8/8/8/8/8/2r5/1K6 w - - 0 1','b1c2','b1a1'],
  'position.isolated-pawn':['7k/8/8/8/8/8/2P5/1K6 w - - 0 1','c2c3','b1a1'],
  'position.pawn-chain':['7k/8/8/8/8/8/2PP4/1K6 w - - 0 1','c2c3','c2c4'],
  'position.outpost':['7k/8/8/8/2P5/2N5/8/1K6 w - - 0 1','c3d5','c3e2'],
  'position.doubled-pawns':['7k/8/8/8/3p4/2P5/3P4/1K6 w - - 0 1','c3d4','c3c4'],
  'position.open-file':['7k/8/8/8/8/8/P7/R5K1 w - - 0 1','a1c1','g1f1'],
  'position.semi-open-file':['7k/2p5/8/8/8/8/P7/R5K1 w - - 0 1','a1c1','a1b1'],
  'position.seventh-rank':['7k/8/8/8/8/8/8/R4K2 w - - 0 1','a1a7','a1a6'],
  'endgame.opposition':['8/8/8/4k3/8/8/P3K3/8 w - - 0 1','e2e3','e2d3'],
})) board(key,...args);

for (const id of ['opening.identified','opening.variation']) review(id, ok=>{
  const g = ok ? River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6') :
    play('7k/8/8/8/8/8/4P3/4K3 w - - 0 1','e2e4 h8g7');
  return [g,ok && id.endsWith('variation') ? 3:0];
});

const offer = {best:line('f2g4 h3g4 c5g1',417),played:line('f2d3 f1d3 c5g1',344),pointLoss:.05};
for (const key of ['recorded','payoff']) review(key, ok=>{
  const g=nd();
  if (!ok) {g.seek(22);g.play('e1d1');g.play('c5g1');}
  if(key==='payoff') g.play(g.hand.moves({verbose:true})[0].lan);
  const raw=readings(g);
  Object.assign(raw[21],offer);
  return [g,key==='recorded'?21:23,raw];
});

function sequence(key, fen, codes, {setup='',alternative,loss=0}={}) {
  review(key, ok=>{
    const g=play(fen, (setup+' '+codes[0]).trim()), i=g.index-1;
    const next = g.hand.moves({verbose:true}).find(m=>m.lan!==codes[1]) ?? g.hand.moves({verbose:true})[0];
    g.play(key==='refuted'?'e7d6':next.lan);
    const raw=readings(g);
    Object.assign(raw[i],{best:line(alternative??codes[0],loss?120:0),
      played:line((ok||loss?codes:codes.slice(0,-1)).join(' '),loss?-270:0),
      pointLoss:ok?loss:.01,label:loss?'Blunder':'Good'});
    return [g,i,raw];
  });
}
for (const [id,fen,codes] of cages.line) {
  if (id==='decoy') continue;
  if (codes.length===1) {
    review('tactical.'+(id==='pin-break'?'break-pin':id), ok=>{
      const g = play(fen, ok?codes[0]:id==='pin-break'?'e1d1':'e1f1');
      g.play(g.hand.moves({verbose:true})[0].lan);
      const raw=readings(g);
      if (ok) Object.assign(raw[0],{played:line(codes[0]),best:line(codes[0]),pointLoss:0});
      return [g,0,raw];
    });
  } else sequence(id==='overloading'?'tactical.overloading':id,fen,codes);
}
for (const [id,fen,setup,pv,yes] of lines.development) if (yes) sequence(id,fen,pv.split(' '),{setup});
sequence('abandoned','4r3/7k/8/8/8/4N3/8/R3R1K1 w - - 0 1',['e1f1','e8e3'],{alternative:'a1a2 h7g6',loss:.27});
sequence('refuted','4k3/4bq2/8/8/2N5/8/8/4K3 w - - 0 1',['c4d6','e7d6'],{alternative:'c4d2',loss:.24});

for (const key of ['preview','decoy']) tests.set(key,ok=>{
  const [,fen,pv]=cages.line[0];
  const g=key==='preview'?nd():play(fen,pv[0]);
  const index=key==='preview'?21:0;
  const path=index?offer.played.pv:pv;
  const best=line((ok?path:path.slice(0,-1)).join(' '),344);
  return {g,index,run:(r,v,lens)=>coachPreview(g.tiles[index],best,lens,v,{history:g.tiles.slice(0,index),resolver:r})};
});

for (const key of ['experiment','variation.stronger','variation.near-equivalent','variation.improve-on-blunder',
  'variation.find-preferred','variation.repeat-original-error']) tests.set(key,ok=>{
  const nd3=key==='experiment', repeated=key.endsWith('error'), improve=key.endsWith('blunder');
  const g=nd3?nd():play(undefined,'e2e4');
  if (nd3) g.seek(22);
  const index=g.index-1,m=g.tiles[index];
  const entry={...readings(g)[index],matched:true,played:line('e2e4',key.endsWith('equivalent')?20:50),
    label:improve||repeated?'Mistake':'Good',constrained:!key.endsWith('preferred'),best:line('e2e4',50)};
  if(nd3) {
    Object.assign(entry,offer);
    if (!ok) entry.played=line('f2d3 e1d1',344);
    entry.tactical=entryTactics(entry,m);
  }
  const original=nd3?null:{matched:true,color:'w',move:repeated?'e4':'d4',label:repeated||improve?'Blunder':'Good',
    played:{...line(repeated?'e2e4':'d2d4'),depth:ok?18:17}};
  const trial={game:g,start:index,origin:'retry',entries:[{state:'ready',entry}]};
  return {g,index,entries:[entry],run:(r,v)=>branchCoach(trial,v,()=>original,r)};
});

export function summaryGame(type,ok=true) {
  const g=type==='short-mate'?River.fromPGN('[SetUp "1"]\n[FEN "7k/8/6KQ/8/8/8/8/8 b - - 0 1"]\n[Result "1-0"]\n\n1... Kg8 2. Qg7# 1-0'):
    type==='endgame-transition'?play('3q2k1/8/8/8/8/8/3Q4/R4RK1 w - - 0 1','a1a2 g8h7 d2d8 h7g6 d8d6 g6g5 f1f2'):
    River.fromPGN('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6');
  const raw=readings(g);
  if(type==='short-mate') { if(!ok) g.headers.Result='0-1'; }
  else if(type==='endgame-transition') { if(!ok) raw.splice(4); else g.headers.Result='1-0'; }
  else {
    if(type==='failed-conversion'||type==='balanced') g.headers.Result='1/2-1/2';
    if(type==='comeback') g.headers.Result='1-0';
    const series=({advantage:[0,-600],equaliser:[600,0],reversal:[600,-600],
      reversals:[600,-600,600],comeback:[0,-600,600],'failed-conversion':[0,-600,0]})[type]??[0];
    raw.forEach((e,i)=>{
      const sign=e.color==='w'?1:-1;
      const before=series[i]??series.at(-1),after=series[i+1]??series.at(-1);
      const other=new Chess(g.tiles[i].before).moves({verbose:true}).find(m=>m.san!==e.move);
      e.best=line(before===after?g.tiles[i].lan:other.lan,before*sign);
      e.played=line(g.tiles[i].lan,after*sign);
      if(!ok) e.played.bound='upper';
    });
  }
  return {g,entries:raw,index:g.tiles.length-1,run:(r,v)=>coachSummary(raw,g.headers,g.tiles,v,r)};
}
for (const type of ['advantage','equaliser','reversal','reversals','comeback','failed-conversion','balanced','short-mate','endgame-transition'])
  tests.set('narrative.'+type,ok=>summaryGame(type,ok));
