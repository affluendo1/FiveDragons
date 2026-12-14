import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { readFileSync } from 'node:fs';
import { rateLedger, confirmMatingRuns } from '../pavilion/ledger-pass.js';
import { coherentJadeRound } from '../pavilion/jade.js';
import { conversationalCoach, conversationalExplanation, safeProse } from '../pavilion/coach-language.js';
import { hash32 } from '../pavilion/coach-timeline.js';
import probes from './fixtures/connected-coach/amendment-probes.json' with { type: 'json' };
import reference from './fixtures/connected-coach/amendment-reference.json' with { type: 'json' };

function replay(row) {
  const board = new Chess(row.root);
  let previous;
  for (const code of row.prefixMoves) previous = board.move(code);
  assert.equal(board.fen(), row.fen);
  assert.equal(board.turn(), row.perspective);
  assert.equal(hash32(row.prefixMoves.join(' ')).toString(16), row.prefix);
  const legalMoves = board.moves().length;
  const move = board.move(row.move);
  const { roots, lines } = row.compared;
  assert.ok(coherentJadeRound(row.unrestricted.lines, 3));
  assert.ok(coherentJadeRound(lines, roots ? 2 : 3, roots));
  assert.ok(lines.some(line => line.pv[0] === move.lan));
  return [{ move, previous, legalMoves, rating: 1200 }, lines, undefined, true, !roots];
}

const results = name => reference.rows.filter(row => row.name === name);
test('Full Stockfish grading probes preserve actual root, prefix, mover and comparison width', () => {
  assert.equal(reference.rows.length, probes.length * 2);
  for (const probe of probes) {
    const rows = results(probe.game ?? probe.name).filter(row => row.ply === probe.ply);
    assert.deepEqual(rows.map(row => row.limit), ['depth 18','nodes 1500000']);
    for (const row of rows) {
      const [{move}] = replay(row);
      if (!probe.game) {
        assert.equal(probe.root, move.before);
        assert.equal(move.lan, probe.move);
        continue;
      }
      const game = new Chess();
      game.loadPgn(readFileSync('tests/fixtures/' + probe.game + '.pgn', 'utf8'));
      const moves = game.history({verbose:true});
      assert.equal(row.root, moves[0].before);
      assert.deepEqual(row.prefixMoves, moves.slice(0,probe.ply-1).map(m => m.lan));
      assert.equal(move.lan, moves[probe.ply-1].lan);
    }
  }
});

test('both independent budgets support decoy and discovery, reject unsound, routine and ambiguous alternatives', () => {
  for (const [name, label] of Object.entries({
    decoy:'Brilliant', 'other-mating-line':'Best', 'king-escape':'Miss', 'holding-net':'Blunder',
    'double-attack':'Great', 'connected-coach/comparative':'Great', recapturable:'Great',
    'winning-alternative':'Best', 'analysis-benchmark':'Best', 'intelligence/nd3':'Good',
  })) for (const row of results(name)) {
    const args = replay(row);
    const result = rateLedger(...args);
    assert.equal(result.label, label, name);
    if (name === 'recapturable') {
      assert.equal(result.critical.pathway, 'important-choice');
      assert.equal(result.resource, undefined);
    }
    if (!['Great','Brilliant'].includes(label)) continue;
    const [meta, field] = args;
    const board = new Chess(row.fen);
    const flip = code => code.replace(/[1-8]/gu, digit => 9 - Number(digit));
    const mirror = new Chess(board.fen().split(' ')[0].split('/').reverse().join('/')
      .replace(/[a-z]/giu, ch => ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase()) + ' b - - 0 1');
    const flipped = field.map(line => ({ ...line, pv:line.pv.map(flip) }));
    assert.equal(rateLedger({legalMoves:mirror.moves().length, move:mirror.move(flip(meta.move.lan))}, flipped, null, true).label, label);
    for (const changed of [{ depth: 14 }, { partial:true }, { bound:true }, { rank: 3 }, { pv:['a1a8'] }]) {
      const lines = field.map((line,i) => i === 1 ? {...line,...changed} : line);
      assert.notEqual(rateLedger(meta,lines,null,true).label, label);
    }
    const shallower = rateLedger(meta,field.map(l=>({...l,depth:14})),null,true);
    if (label === 'Brilliant') assert.notEqual(shallower.label, label);
    else if (shallower.label === 'Great') {
      assert.ok(['important-material', 'important-pawn-capture', 'important-choice', 'only-saving'].includes(shallower.critical.pathway));
      assert.notEqual(shallower.resource, 'capture-and-discovered-threat');
    }
    assert.notEqual(rateLedger(meta,field.slice(0,2),null,true,true,3).label, label);
    assert.notEqual(rateLedger(meta,field,null,true,false).label, label);
    assert.notEqual(rateLedger(meta,field,null,false).label, label);
    assert.equal(rateLedger({...meta,legalMoves:1},field,null,true).label,'Forced');
    if (label === 'Great') assert.notEqual(rateLedger({...meta,previous:{captured:'p',to:meta.move.to}},field,null,true).label,label);
  }
});

test('king decoy is a real sacrifice with one compulsory capture and a replayed mate in every view', () => {
  const args = replay(results('decoy')[0]), entry = rateLedger(...args), {move} = args[0];
  const board = new Chess(move.after);
  assert.deepEqual(board.moves(), ['Kxh7']);
  assert.equal(board.move('Kxh7').captured, 'q');
  board.move('Rh3#');
  assert.ok(board.isCheckmate());
  for (const viewer of ['both','w','b']) for (const personality of ['analytical','enthusiastic','uninterested','uninterested-but-interested']) {
    const context = { viewer, entry, move, explicit:true };
    const dialogue = { text:move.san, personality, trace:{} };
    const ordinary = conversationalCoach(dialogue, context);
    assert.match(ordinary.text, /queen draws the king/);
    const detail = conversationalExplanation(dialogue,{source:'recorded',moves:[move],step:1},context);
    assert.match(detail.text, /king has to take the queen.*rook can give checkmate/);
    assert.ok(safeProse(ordinary.text) && safeProse(detail.text));
  }
});

test('lost baselines keep legal mate evidence without a second collapse, viable alternatives still qualify', () => {
  for (const row of [...results('phase62/qe6'), ...results('analysis-stress'), ...results('analysis-cases/fools-mate')]) {
    const grade = rateLedger(...replay(row));
    if (row.name === 'analysis-cases/fools-mate' || row.ply === 18) {
      assert.equal(grade.label,'Catastrophe');
    } else {
      assert.notEqual(grade.label,'Catastrophe');
      if (grade.best.score.type === 'cp') {
        assert.equal(grade.label,'Blunder');
        assert.ok(grade.immediateMate);
      }
    }
  }
  const mate = value => ({score:{type:'mate',value}});
  const run = [{ color:'b',label:'Blunder',best:{score:{type:'cp',value:-50}},played:mate(-2) },
    { color:'w',label:'Good',best:mate(2),played:mate(2) },{ color:'b',label:'Forced' },
    { color:'w',label:'Best',best:mate(1),played:mate(1),terminal:'mate' }];
  for (const invalid of [{beforeChance:.04},{provisional:true},{matched:false}])
    assert.equal(confirmMatingRuns([{...run[0],...invalid},...run.slice(1)])[0].label,'Blunder');
});
