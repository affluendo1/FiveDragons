import test from 'node:test';
import assert from 'node:assert/strict';
import { River } from '../pavilion/hand.js';
import { AuraChoreo } from '../pavilion/aura/choreo.js';
import { parse } from '../pavilion/aura/rules.js';
import { setup, review } from '../pavilion/aura/review.js';
import { chesscomGames, lichessGames } from '../pavilion/aura/providers.js';

const raw = '[White "North"]\n[Black "South"]\n[TimeControl "180+0"]\n\n1. f3 e5 {[%clk 0:02:58]} 2. g4 Qh4# 0-1';

test('AURA accepts a BestMove River export with names, clocks and checkmate', () => {
  const river = River.fromPGN(raw);
  const pgn = river.pgn();
  const game = AuraChoreo.annotate(pgn, parse(pgn));
  assert.equal(game.tags.Black, 'South');
  assert.equal(game.clock.rows[1].elapsed, 2000);
  setup(river.root, river.tiles.map(move => move.lan));
  const mate = review(3, [{depth:12, pv:['d8h4'], score:{type:'mate',value:1}}]);
  assert.equal(mate.actual.stage, 'executed');
  assert.equal(mate.actual.title, 'Checkmate');
});

test('AURA preserves clock data when requesting a Lichess game', async () => {
  const [row] = await lichessGames({url:'abcdefgh'},null,async (url, opts) => {
    assert.equal(new URL(url).searchParams.get('clocks'),'true');
    assert.equal(opts.credentials,'omit');
    return new Response(raw);
  });
  assert.equal(row.game.tiles.length,4);
});

test('AURA handles an empty Chess.com archive at a month boundary', async () => {
  const pages = [{archives:['a/2026/12','a/2027/01']},{games:[]},
    {games:[{url:'https://www.chess.com/game/live/123',rules:'chess',pgn:raw}]}];
  const [row] = await chesscomGames({username:'north'},null,async () => Response.json(pages.shift()));
  assert.equal(row.pgn,raw);
});

test('AURA animates the rook and king on both sides without modifying the game', async () => {
  const game = parse('1. d4 d5 2. Nc3 Nc6 3. Bf4 Bf5 4. Qd2 Qd7 5. O-O-O O-O-O');
  const point = n => ({x:80*(n%8), y:80*(n>>3)});
  const home = () => point(63);
  const opts = {side:'w',reference:true,reaction:500,think:1500,glide:180,anticipate:true,drag:true};
  const result = await AuraChoreo.analyse(game,opts,new AbortController().signal,()=>{});
  AuraChoreo.prepare(result,opts,point,home);
  for(const i of [8,9]){
    const scene = AuraChoreo.scene(result,i,1-150/result.durations[i],opts,point,home);
    assert.ok(scene.rook.pos.x>0 && scene.rook.pos.x<240);
    assert.ok((scene.held?.pos || scene.movepos).x<320);
    assert.equal(game.states[i].b[scene.rook.f].toLowerCase(),'r');
  }
});

import { clockLabel, scoresheet, squarePoint, S } from '../pavilion/aura/table.js';

test('Recording board and clocks match the 1080p desktop layout', () => {
  assert.deepEqual(squarePoint(0, 'w'), {x:435,y:153});
  assert.deepEqual(squarePoint(63, 'b'), {x:435,y:153});
  assert.deepEqual(squarePoint(0, 'b'), {x:1205,y:923});
  assert.equal(clockLabel(60000), '1:00');
  assert.equal(clockLabel(20000), '0:20');
  assert.equal(clockLabel(19999), '0:19.9');
  assert.equal(clockLabel(8010), '0:08.0');
  assert.equal(clockLabel(-5), '0:00.0');
});

test('AURA applies increment once, preserves recorded clock values, and recognises mate', () => {
  const input=raw.replace('180+0','180+1');
  const game=AuraChoreo.annotate(input, parse(input));
  const sheet=scoresheet(game,[700,3000,200,900],{side:'w',clocks:true});
  assert.deepEqual(sheet.times[2], {w:180300,b:178000});
  assert.deepEqual(sheet.times[4], {w:181100,b:178100});
  assert.equal(sheet.mate,true);
  assert.equal(sheet.result,'0-1');
});

test('Cursor follows the hand through each turn and only picks up played pieces', async () => {
  const game=parse('1. Nf3 e5 2. Nxe5 Nc6 3. Nxc6 dxc6 4. e4 Bc5');
  for(const side of ['w','b'])for(const reference of [true,false]){
    const opt={side,reference,reaction:reference?500:100,think:1500,glide:180,drag:true,anticipate:true,square:S};
    const point=n=>squarePoint(n,side),home=()=>({x:774,y:847});
    const result=AuraChoreo.prepare(await AuraChoreo.analyse(game,opt),opt,point,home);
    const sample=(i,t)=>AuraChoreo.scene(result,i,t,opt,point,home);
    let drags=0;
    for(const [i,m] of game.moves.entries()){
      if(i){
        const a=sample(i-1,1).cursor,b=sample(i,0).cursor;
        assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.01);
      }
      for(let k=0;k<60;k++){
        const frame=sample(i,k/60);
        assert.ok(Number.isFinite(frame.cursor.x+frame.cursor.y));
        if(!frame.held)continue;
        const played=m.c===side?m:game.moves[i+1];
        assert.equal(frame.held.f,played.f);
        assert.deepEqual(frame.held.pos,frame.cursor);
        assert.equal(frame.selection,played.f);
        drags++;
      }
    }
    assert.ok(drags>0);
  }
});

import {cueList,unpack} from '../pavilion/aura/sound.js';
import {readFileSync} from 'node:fs';

test('Recorded effects are isolated and timed against the scaled chess timeline',()=>{
 const file=readFileSync(new URL('../public/aura/game-sounds.pcm',import.meta.url));
 const clips=unpack(file.buffer.slice(file.byteOffset,file.byteOffset+file.length));
 for(const clip of Object.values(clips)){
  assert.ok(clip.some(v=>Math.abs(v)>.25));
  assert.ok(clip.length<=48000*.4);
 }
 const pgn='[TimeControl "11+0"]\n1. f3 e5 2. g4 Qh4# 0-1';
 const game=AuraChoreo.annotate(pgn,parse(pgn));
 const events=cueList(game,{side:'w'},[700,700,700,700],[0,700,1400,2100,2800],1480,.5);
 assert.deepEqual(events.map(e=>e.name),['start','self','opponent','warning','self','opponent','end']);
 assert.equal(events[0].ms,2960);
 assert.equal(events[3].ms,(1480+1400+300)*2);
 assert.equal(events.at(-1).ms,8635);
 const open=parse('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. O-O Bg4');
 const cues=cueList(open,{side:'w'},open.moves.map(()=>800),open.states.map((_,i)=>800*i),600,1);
 assert.deepEqual(cues.slice(-4).map(e=>e.name),['capture','capture','castle','opponent']);
 const check=parse('1. e4 d5 2. Bb5+');
 assert.equal(cueList(check,{side:'w'},[500,500,500],[0,500,1000,1500],600,1).at(-1).name,'check');
});

test('Premove ranks tactical replies, skips losses and keeps some moves manual',()=>{
 const game=parse('1. Nf3 e5 2. Nxe5 Nc6 3. Nxc6 dxc6 4. e4 Bc5 5. Bc4 b6 6. O-O Bg4 7. Qxg4 f5 8. Qxf5 Qd4');
 const codes=['g1f3','e7e5','f3e5','b8c6','e5c6','d7c6','e2e4','f8c5','f1c4','b7b6','e1g1','c8g4','d1g4','f7f5','g4f5','d8d4'];
 const plans=game.moves.map((m,i)=>({m,seed:i/16,lines:[{pv:[codes[i]]}],review:{playedLoss:i===11?350:0}}));
 plans[7].evidence={actual:{code:codes[7]}};
 const opts={side:'b',premove:true,anticipate:true};
 const ordinary=AuraChoreo.selectPremoves(game,plans,opts);
 const many=AuraChoreo.selectPremoves(game,plans,{...opts,frequent:true});
 assert.ok(ordinary.has(4));
 assert.ok(many.size>ordinary.size&&many.size<8);
 assert.ok(many.has(6)&&!many.has(10));
 for(const i of many){
  assert.equal(plans[i+1].m.c,'b');
  assert.ok(![2,4,6].every(offset=>many.has(i+offset)));
 }
 assert.equal(AuraChoreo.selectPremoves(game,plans,{...opts,premove:false}).size,0);
});

test('Queues never extend a short recorded opponent turn or move a different piece',async()=>{
 const input='1. e4 d5 2. exd5 {[%emt 0:00:00.08]} Qxd5 3. Nc3 Qa5';
 const game=AuraChoreo.annotate(input,parse(input));
 const opts={side:'b',premove:true,anticipate:true,clocks:true,think:1500,reaction:300,glide:180,drag:true,square:S};
 const result=await AuraChoreo.analyse(game,opts);
 assert.equal(result.plans[2].queued,game.moves[3]);
 AuraChoreo.prepare(result,opts,n=>squarePoint(n,'b'),()=>({x:774,y:847}));
 assert.equal(result.durations[2],80);
 assert.equal(result.plans[3].prem,false);
});

const queenTrap='1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Ng5 h6 6. Nxf7 Kxf7 7. Bc4+ Ke8 8. Nf3 Bg4 9. O-O Nbd7 10. Bg5 hxg5 11. Ne5 Bxd1 12. Bf7# 1-0';
async function replayTrap(extra={},pgn=queenTrap){
 const game=AuraChoreo.annotate(pgn,parse(pgn));
 const opt={side:'w',anticipate:true,reference:true,arrows:true,premove:true,drag:true,glide:180,square:S,think:1500,reaction:500,...extra};
 const point=n=>squarePoint(n,opt.side),home=()=>({x:774,y:847});
 const result=AuraChoreo.prepare(await AuraChoreo.analyse(game,opt),opt,point,home);
 return {...result,game,at:(i,ms)=>AuraChoreo.scene(result,i,ms/result.durations[i],opt,point,home)};
}

test('AURA traces the bishop capture, marks the queen and queues the mating bishop in one turn',async()=>{
 for(const extra of [{},{reference:false,frequent:true,reaction:320,think:1650},{reference:false,hyper:true,think:650}]){
  const {game,plans,durations,at}=await replayTrap(extra);
  const move=plans[21],a=move.annotation,q=move.queue;
  assert.equal(move.trap,true);
  assert.equal(move.arrow,game.moves[21]);
  assert.equal(game.states[21].b[move.mark],'Q');
  assert.deepEqual([move.arrow.f,move.arrow.t],[38,59]); // g4 to d1
  const trace=at(21,a.approach+a.tracing*.5);
  assert.ok(Math.abs(trace.arrows[0].partial-.5)<.001);
  assert.equal(trace.held,null);
  assert.deepEqual(at(21,a.tap+5).marks,[59]);
  assert.ok(a.tap<q.begin&&q.begin<q.pickup&&q.finish+200<=durations[21]);
  const drag=at(21,(q.pickup+q.finish)/2);
  assert.equal(drag.held.f,34); // c4
  assert.deepEqual(drag.held.pos,drag.cursor);
  const queued=at(21,q.finish+40);
  assert.deepEqual(queued.marks,[59]);
  assert.equal(queued.arrows[0],move.arrow);
  assert.equal(queued.queued,game.moves[22]);
  assert.equal(queued.queued.t,13); // f7
  const taking=at(21,durations[21]-40);
  assert.deepEqual(taking.arrows,[]);
  assert.deepEqual(taking.marks,[]);
  assert.ok(taking.movepos);
  assert.equal(plans[22].prem,true);
  assert.equal(durations[22],100);
  assert.equal(at(22,50).queued.san,'Bf7#');
  for(const atMs of [a.approach,a.tap,q.begin,q.approach,q.pickup,q.finish]){
   const u=at(21,atMs-.1).cursor,v=at(21,atMs+.1).cursor;
   assert.ok(Math.hypot(v.x-u.x,v.y-u.y)<2);
  }
 }
});

test('Trap detection respects the chosen player, annotation and queue settings, and actual checkmate',async()=>{
 const noArrow=await replayTrap({arrows:false});
 assert.equal(noArrow.plans[21].annotation,undefined);
 assert.ok(noArrow.plans[22].prem);
 const manual=await replayTrap({premove:false});
 assert.ok(manual.plans[21].annotation);
 assert.equal(manual.plans[22].prem,false);
 const black=await replayTrap({side:'b'});
 assert.ok(!black.plans[21].trap);
 const quiet=await replayTrap({},queenTrap.replace('Bf7# 1-0','Raxd1 *'));
 assert.ok(!quiet.plans.some(p=>p.trap));
 const lan=await replayTrap({},queenTrap.replace('Bf7# 1-0','c4f7 *'));
 assert.ok(lan.plans[21].trap);
});

test('AURA simplifies the gesture instead of stretching recorded time on a trap',async()=>{
 for(const [ms,expected] of [[1900,'arrow'],[1500,'mark'],[950,'queue'],[100,'manual']]){
  const pgn=queenTrap.replace('Bxd1','Bxd1 {[%emt '+ms/1000+']}');
  const {plans,durations}=await replayTrap({clocks:true},pgn);
  const p=plans[21];
  assert.equal(durations[21],ms);
  assert.equal(p.annotation?p.highlightOnly?'mark':'arrow':p.queue?'queue':'manual',expected);
  assert.equal(plans[22].prem,expected!=='manual');
 }
});

async function ultraReplay(side,pgn=queenTrap){
 const game=AuraChoreo.annotate(pgn,parse(pgn)),snapshot=JSON.stringify(game);
 const opt={side,ultra:true,clocks:true,square:S,think:1350,glide:180,anticipate:false,premove:false,drag:false};
 const point=n=>squarePoint(n,side),home=()=>({x:774,y:847});
 const result=AuraChoreo.prepare(await AuraChoreo.analyse(game,opt),opt,point,home);
 const frame=(i,t)=>AuraChoreo.scene(result,i,t,opt,point,home);
 const preview=ms=>{
  const timeline=result.ultra.timeline;
  let i=0;
  while(i+1<game.moves.length&&ms>=timeline[i+1])i++;
  return frame(i,(ms-timeline[i])/result.durations[i]);
 };
 return {...result,game,opt,frame,preview,snapshot};
}

test('ULTRA stacks during live turns, clearing marks as the opponent plays',async()=>{
 for(const side of ['w','b']){
  const {game,plans,durations,ultra,frame,preview,snapshot}=await ultraReplay(side);
  assert.equal(ultra.lead,1480);
  assert.deepEqual(preview(0).marks,[]);
  assert.equal(preview(0).held,undefined);
  assert.deepEqual(ultra.entries.map(e=>e.m),game.moves.filter(m=>m.c===side&&!m.san.includes('#')));
  const firstRemote=side==='w'?1:0;
  assert.ok(ultra.entries.at(-1).drop>ultra.timeline[firstRemote+1]);
  assert.ok(frame(firstRemote,.99).movepos);
  for(const e of ultra.entries){
   assert.ok(e.at>=ultra.lead);
   const carrying=preview((e.drag+e.drop)/2);
   assert.equal(carrying.held.f,e.m.f);
   assert.deepEqual(carrying.cursor,carrying.held.pos);
   assert.equal(carrying.preview[e.m.f],game.states[e.ply].b[e.m.f]);
   if(!e.ply){
    assert.equal(e.drop,ultra.timeline[1]);
    assert.equal(plans[0].prem,false);
    continue;
   }
   assert.ok(e.drop<ultra.timeline[e.ply]);
   assert.equal(durations[e.ply],100);
   assert.ok(preview(e.drop+.01).marks.includes(e.m.t));
   assert.ok(frame(e.ply,.5).marks.includes(e.m.t));
  }
  for(const [i,p] of plans.entries()){
   const f=frame(i,.5);
   assert.ok(!f.pending&&!f.reset&&!f.trail);
   if(p.prem)assert.ok(!f.movepos);
   if(p.finale){
    assert.deepEqual(frame(i,999/durations[i]).cursor,ultra.park);
    assert.equal(frame(i,.98).held.f,p.m.f);
   }
  }
  assert.equal(JSON.stringify(game),snapshot);
 }
});

test('Resignation is reflected in the scoresheet even with incomplete tags',()=>{
 for(const [input,result] of [['[Termination "Black resigned"]','1-0'],['[White "Jay"]\n[Termination "Jay won by resignation"]','1-0'],['[Termination "resignation"]\n[Result "0-1"]','0-1']]){
  const sheet=scoresheet(parse(input+'\n\n1. e4 e5'),[500,500],{side:'w'});
  assert.equal(sheet.result,result);
  assert.ok(sheet.resigned);
 }
});

test('ULTRA accounts for castling, en passant, and promotion in the separate queue board',async()=>{
 const replay=await ultraReplay('w');
 const castle=replay.ultra.entries.find(e=>e.m.castle);
 assert.ok(replay.preview(castle.drop+1).marks.includes(61));
 assert.ok(replay.preview((castle.drag+castle.drop)/2).rook);
 assert.equal(replay.frame(castle.ply,.5).rook,undefined);
 assert.equal(replay.frame(castle.ply,.5).preview[62],'K');
 assert.equal(replay.frame(castle.ply,.5).preview[61],'R');
 const blackReplay=await ultraReplay('b');
 assert.ok(blackReplay.frame(castle.ply,.99).rook);
 const ep=await ultraReplay('w','1. e4 a6 2. e5 d5 3. exd6');
 assert.ok(ep.ultra.entries.at(-1).m.ep);
 assert.equal(ep.frame(4,.5).preview[19],'P');
 const promoted=await ultraReplay('w','1. a4 h5 2. a5 h4 3. a6 h3 4. axb7 hxg2 5. bxa8=N');
 assert.equal(promoted.frame(8,.5).preview[0],'N');
 const empty=await ultraReplay('b','1. e4');
 assert.equal(empty.ultra.entries.length,0);
 assert.deepEqual(empty.preview(30).marks,[]);
});

test('ULTRA cues line up with drops, then game audio and recorded clocks start independently',async()=>{
 const {game,opt,durations,ultra}=await ultraReplay('w',raw);
 assert.equal(durations[1],2000);
 const sheet=scoresheet(game,durations,opt);
 assert.deepEqual(sheet.times[2],{w:179160,b:178000});
 assert.equal(sheet.times[4].w,179060);
 const timeline=[0];
 for(const ms of durations)timeline.push(timeline.at(-1)+ms);
 for(const rate of [1,.5]){
  const cues=cueList(game,opt,durations,timeline,ultra.lead,rate,ultra);
  assert.equal(cues[0].ms,ultra.start/rate);
  assert.deepEqual(cues.filter(c=>c.name==='queue').map(c=>c.ms),ultra.entries.filter(e=>e.ply).map(e=>e.drop/rate));
  assert.equal(cues.find(c=>c.name==='self').ms,(ultra.lead+840)/rate);
 }
});


import {legal,apply,alg} from '../pavilion/aura/rules.js';
test('Only a proven low-material mate triggers the full finishing run',async()=>{
 const b=Array(64).fill(null);b[0]='k';b[18]='K';b[11]='Q';
 const game={states:[{b,turn:'b',rights:'',ep:-1}],moves:[],tags:{}};
 for(const code of 'a8b8 d7e8 b8a7 e8f8 a7a6 f8a3'.split(' ')){
  const s=game.states.at(-1);
  const m=legal(s).find(m=>alg(m.f)+alg(m.t)===code);
  game.moves.push({...m,c:s.turn,san:code});
  game.states.push(apply(s,m));
 }
 for(const hyper of [false,true]){
  const opt={side:'w',frequent:!hyper,hyper,anticipate:true,premove:true,square:S,glide:180,think:650,reaction:150};
  const point=n=>squarePoint(n,'w'),home=()=>point(44);
  const r=AuraChoreo.prepare(await AuraChoreo.analyse(game,opt),opt,point,home);
  assert.equal(r.solvedFrom,0);
  assert.equal(r.plans.filter(p=>p.prem).length,hyper?2:3);
  const opening=await replayTrap(opt);
  assert.equal(opening.solvedFrom,Infinity);
  assert.ok(opening.plans.slice(-10).some(p=>p.m.c==='w'&&!p.prem));
 }
});

test('Regular replays can stack two development moves while the clock runs',async()=>{
 const r=await replayTrap({},'1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5');
 assert.equal(r.plans[1].stack.entries.length,2);
 assert.equal(r.durations[2]+r.durations[4],200);
});

test('ULTRA holds back a black mating move even without SAN check symbols',async()=>{
 const r=await ultraReplay('b','1. f3 e5 2. g4 Qh4');
 assert.equal(r.ultra.entries.length,1);
 assert.equal(r.plans.at(-1).finale,true);
 assert.deepEqual(r.frame(3,.6).cursor,r.ultra.park);
 assert.equal(r.frame(3,.96).held.f,3);
});

test('A declined two-move line clears both projected pieces at the reply',async()=>{
 const game=parse('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5');
 const opt={side:'w',anticipate:true,premove:true,drag:true,glide:180,square:S,think:1500,reaction:300};
 const r=await AuraChoreo.analyse(game,opt);
 const alt=parse('1. e4 c5 2. d4 d6 3. Nc3');
 Object.assign(r.plans[1],{failed:true,queued:alt.moves[2],follow:alt.moves[4]});
 r.durations[1]=2400;
 const point=n=>squarePoint(n,'w'),home=()=>point(44);
 AuraChoreo.prepare(r,opt,point,home);
 assert.equal(AuraChoreo.scene(r,1,.98,opt,point,home).marks.length,4);
 assert.equal(AuraChoreo.scene(r,1,1,opt,point,home).marks.length,0);
 assert.ok(r.plans[2].gesture&&!r.plans[2].prem);
});

test('A live stack can cross an opponent move with no break in cursor motion',async()=>{
 const r=await replayTrap({frequent:true,clocks:true},'1. e4 e5 {[%emt 0.55]} 2. Nf3 Nc6 3. Bc4 Bc5');
 assert.equal(r.durations[1],550);
 const a=r.at(1,550),b=r.at(2,0);
 assert.deepEqual(a.cursor,b.cursor);
 assert.deepEqual(a.marks,b.marks);
 assert.equal(b.preview[28],"p");
 assert.equal(a.preview[45],b.preview[45]);
 assert.ok(r.plans[1].stack.entries[1].finish>550);
});

test('Quiet king moves stack more often with only the kings remaining',async()=>{
 const game={tags:{},moves:[],states:[]};
 // Supply an isolated legal king walk to exercise the low-material policy.
 const squares=[60,51,42,33,32],other=[4,12,20,21,22];

 for(let i=0;i<=8;i++){
  const b=Array(64).fill(null),w=Math.ceil(i/2),k=Math.floor(i/2);
  b[squares[w]]='K';b[other[k]]='k';
  const turn=i%2?'b':'w';
  game.states.push({b,turn,rights:'',ep:-1});
  if(i<8){
   const path=i%2?other:squares;
   game.moves.push({c:turn,f:path[k],t:path[k+1],san:'K'});
  }
 }
 const opt={side:'b',anticipate:true,premove:true,drag:true,glide:180,square:S,think:1500,reaction:300};
 const point=n=>squarePoint(n,'b');
 const r=AuraChoreo.prepare(await AuraChoreo.analyse(game,opt),opt,point,()=>point(44));
 assert.equal(r.solvedFrom,Infinity);
 assert.equal(r.plans[0].stack.entries.length,3);
});

import {renderConfig} from '../pavilion/aura/encoder.js';
test('Only resolution and sampling rate change between render presets',()=>{
 const normal=renderConfig();
 assert.equal(normal.profile,'default');
 assert.equal(normal.bitrate,16000000);
 for(const [name,w,h,fps] of [['fast',1280,720,60],['default',1920,1080,60],['quality',2560,1440,120]]){
  const spec=renderConfig(name);
  assert.deepEqual(spec,{profile:name,width:w,height:h,fps,bitrate:normal.bitrate});
 }
});

import {portraitVisible} from '../pavilion/aura/table.js';
import {AuraEncoder} from '../pavilion/aura/encoder.js';
test('AURA detects a cleared backdrop or a blank player portrait',()=>{
 const blank=new Uint8ClampedArray(70*4);
 assert.equal(portraitVisible(blank),false);
 for(let i=0;i<blank.length;i+=4)blank.set([232,230,228,255],i);
 assert.equal(portraitVisible(blank),false);
 blank.set([90,82,72,255],100);
 assert.equal(portraitVisible(blank),true);
});

test('MP4 previews can read the index first and locate both media tracks',async()=>{
 const data=Uint8Array.of(17,18,19);
 const blob=AuraEncoder.muxMP4([{key:true,data}],1280,720,60,Uint8Array.of(1,2,3,4),
  {packets:[{data:Uint8Array.of(21,22)}]});
 const file=Buffer.from(await blob.arrayBuffer());
 assert.ok(file.indexOf('moov')<file.indexOf('mdat'));
 const video=file.indexOf('stco'),sound=file.indexOf('stco',video+4);
 assert.equal(file.readUInt32BE(video+12),file.indexOf('mdat')+4);
 assert.equal(file.readUInt32BE(sound+12),file.indexOf('mdat')+7);
 assert.deepEqual([...file.subarray(-5)],[17,18,19,21,22]);
});

test('Hyperbullet and Premove queue both promotions through ladder mate against a bare king',async()=>{
 const moves=('e4 e5 f4 Nc6 fxe5 Nxe5 Nf3 f6 Nxe5 fxe5 g4 Bc5 g5 h6 Bh3 hxg5 Bxd7+ Bxd7 d4 Bxd4 Nc3 Bxc3+ bxc3 Bb5 Qxd8+ Kxd8 Bf4 exf4 h4 gxh4 Rf1 g5 Rf2 f3 Rxf3 Kc8 Rf8+ Kd7 Rxa8 Nf6 Rxh8 Nxe4 Rxh4 gxh4 Rb1 Nxc3 Rxb5 Nxb5 c3 Nxc3 a4 Na2 a5 b6 axb6 axb6 Ke2 c5 Kf3 c4 Kg2 c3 Kf2 c2 Ke1 c1=Q+ Ke2 b5 Kf3 b4 Kg4 b3 Kxh4 b2 Kh5 b1=Q Kg4 Qc6 Kf4 Qbb5 Ke3 Qcc4 Kd2 Qbb3 Ke1 Qcc2 Kf1 Qbb1#').split(' ');
 const clocks=[59.5,59.3,58.2,59.1,57,58.4,54.8,57.2,53.4,56.4,51.6,55.6,50.5,54.5,49.2,52.7,48.1,51.7,46.2,48.9,45,47.4,44.2,45.7,41.6,44.5,39.4,43.4,38.2,42.5,36.8,40.9,34.7,38.5,33.8,36,32.3,34.4,29.6,31.6,27.9,30.1,26.4,28.9,24.4,27.8,23.2,25.8,22.1,25,21,24.9,19.5,24.1,18.7,24,17.5,23.8,16.6,23.2,15.5,22.9,14.3,22.6,13.3,21.5,11.9,21,10,20.9,7.9,20.8,7.5,20.2,7.4,19.4,5.8,19,4.6,18.9,3.7,18.1,2.5,17.4,1.1,16.8,.5,16.7];
 const pgn='[TimeControl "60"]\n\n'+moves.map((m,i)=>Math.ceil((i+1)/2)+(i%2?'... ':'. ')+m+' {[%clk 0:00:'+clocks[i]+']}').join(' ')+' 0-1';
 const game=AuraChoreo.annotate(pgn,parse(pgn));
 const point=n=>squarePoint(n,'b'),home=()=>point(44);
 for(const hyper of [true,false]){
  const opt={side:'b',hyper,frequent:!hyper,clocks:true,premove:true,anticipate:true,think:hyper?650:1650,reaction:hyper?170:320,square:S,glide:180};
  const r=AuraChoreo.prepare(await AuraChoreo.analyse(game,opt),opt,point,home);
  assert.equal(r.promotionFrom,56);
  const entries=r.plans[56].stack.entries;
  assert.deepEqual(entries.map(e=>e.m.san),moves.slice(57).filter((_,i)=>i%2===0));
  for(const e of entries){
   const p=r.plans[e.ply];
   assert.ok(p.prem&&p.stack.entries===entries&&e.finish<p.stack.elapsed);
   assert.equal(r.durations[e.ply],100);
   assert.equal(r.durations[e.ply-1],game.clock.rows[e.ply-1].elapsed);
  }
  const final=AuraChoreo.scene(r,87,.99,opt,point,home);
  assert.deepEqual(final.preview,game.states[88].b);
 }
});
