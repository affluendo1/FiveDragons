import test from 'node:test';
import assert from 'node:assert/strict';
import { River } from '../pavilion/hand.js';
import { pgnClockDisplay, pgnTimeControl, readPgnClocks } from '../pavilion/pgn-clocks.js';

test('mainline clocks bind to exact ply and drop time observations from nested alternatives', () => {
  const game = River.fromPGN('1.e4 $1 {[%clk 0:01:10.250]} (1.d4 {[%clk 0:00:01]} (1.c4 {[%clk 0:00:02]})) ' +
    '1... e5 {[%clk 0:00:59]} 2. Nf3 {[%emt 0:00:04]} 2... Nc6 {[%clk 0:00:00]} *');
  assert.deepEqual(game.clocksAt(0), { w: null, b: null });
  assert.equal(game.clocksAt(1).w.remainingMs, 70_250);
  assert.equal(game.clocksAt(1).w.precisionMs, 1);
  assert.equal(pgnClockDisplay(game.clocksAt(1).w), '1:10.250');
  assert.equal(game.clocksAt(2).b.remainingMs, 59_000);
  assert.equal(game.clocksAt(3).w, null);
  assert.equal(game.elapsed[2].elapsedMs, 4000);
  assert.equal(game.elapsed[2].source, 'pgn-emt');
  assert.equal(game.clocksAt(4).b.remainingMs, 0);
  assert.deepEqual(River.fromPGN(game.pgn()).clocks, game.clocks);
  assert.deepEqual(River.fromPGN(game.pgn()).elapsed, game.elapsed);
  game.seek(1);
  const fork = game.fork(['c7c5'], 1);
  assert.equal(fork.clocksAt().b, null);
  assert.equal(fork.elapsed[2], undefined);
  assert.equal(game.clocksAt(2).b.remainingMs, 59_000);
  game.play('c7c5');
  assert.equal(game.clocksAt().b, null);
});

test('recorded elapsed values and staged increment metadata stay independent', () => {
  const game = River.fromPGN('[TimeControl "40/7200:20/3600:900+30"]\n\n' +
    '1. e4 {[%clk 2:00:00] [%emt 0:00:03.25]} e5 {[%clk 1:59:55]} ' +
    '2. Nc3 {[%emt 0:00:04] [%emt 0:00:08]} *');
  assert.deepEqual(game.timeControl, [{ moves: 40, seconds: 7200, incrementSeconds: 0 },
    { moves: 20, seconds: 3600, incrementSeconds: 0 }, { moves: null, seconds: 900, incrementSeconds: 30 }]);
  assert.equal(pgnTimeControl('300:120'), null);
  assert.equal(pgnTimeControl('*180'), null);
  assert.equal(pgnClockDisplay(game.elapsed[0]), '0:03.25');
  assert.equal(game.elapsed[1], undefined);
  assert.equal(game.elapsed[2], null);
  assert.equal(River.fromPGN(game.pgn()).headers.TimeControl, game.headers.TimeControl);
});

test('malformed, duplicate and unattached clock annotations fail closed, including custom Black starts', () => {
  const game = River.fromPGN('[SetUp "1"]\n[FEN "4k3/8/8/8/8/8/3P4/4K3 b - - 0 32"]\n\n' +
    '{[%clk 0:10:00]} 32... Kf7 {[%clk 0:10:02.5]} 33. d4 {[%clk 0:99:00]} ' +
    'Kf6 {[%clk 0:00:40] [%clk 0:00:45]} *');
  assert.equal(game.clocksAt(1).b.remainingMs, 602_500);
  assert.equal(game.clocksAt(1).b.precisionMs, 100);
  assert.equal(game.clocksAt(2).w, null);
  assert.equal(game.clocksAt(3).b, null);
  assert.deepEqual(readPgnClocks('32... Kf7 33. {[%clk 0:20:02]} d4 Kf6 *', game.tiles), []);
});
