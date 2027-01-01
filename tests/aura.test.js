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
  assert.deepEqual(squarePoint(0, 'w'), {x:386,y:125});
  assert.deepEqual(squarePoint(63, 'b'), {x:386,y:125});
  assert.deepEqual(squarePoint(0, 'b'), {x:1212,y:951});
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
