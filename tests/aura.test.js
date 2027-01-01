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
