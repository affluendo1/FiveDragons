import test from 'node:test';
import assert from 'node:assert/strict';
import { River } from '../pavilion/hand.js';
import { pgnClockDisplay, readPgnClocks } from '../pavilion/pgn-clocks.js';

test('mainline clocks bind to exact ply and drop time observations from nested alternatives', () => {
  const game = River.fromPGN('1.e4 $1 {[%clk 0:01:10.250]} (1.d4 {[%clk 0:00:01]} (1.c4 {[%clk 0:00:02]})) ' +
    '1... e5 {[%clk 0:00:59]} 2. Nf3 {[%emt 0:00:04]} 2... Nc6 {[%clk 0:00:00]} *');
  assert.deepEqual(game.clocksAt(0), { w: null, b: null });
  assert.equal(game.clocksAt(1).w.remainingMs, 70_250);
  assert.equal(game.clocksAt(1).w.precisionMs, 1);
  assert.equal(pgnClockDisplay(game.clocksAt(1).w), '1:10.250');
  assert.equal(game.clocksAt(2).b.remainingMs, 59_000);
  assert.equal(game.clocksAt(3).w, null);
  assert.equal(game.clocksAt(4).b.remainingMs, 0);
  assert.deepEqual(River.fromPGN(game.pgn()).clocks, game.clocks);
  game.seek(1);
  const fork = game.fork(['c7c5'], 1);
  assert.equal(fork.clocksAt().b, null);
  assert.equal(game.clocksAt(2).b.remainingMs, 59_000);
  game.play('c7c5');
  assert.equal(game.clocksAt().b, null);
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
