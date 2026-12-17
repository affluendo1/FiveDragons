import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { rateLedger, verificationCandidates } from '../pavilion/ledger-pass.js';
import { compareCoachingRoots, refinementFacts, refinementCopy } from '../pavilion/coach-refinement.js';
import { containsChessNotation } from '../pavilion/coach-language.js';
import { reviewMoveDialogue } from '../pavilion/review-screen.js';

const line = (rank, value, ...pv) => ({ rank, depth: 15, pv, score: { type: 'cp', value } });
const metadata = (board, san) => ({ move: board.move(san), legalMoves: 20, phase: 'Middlegame', index: 1 });

test('a significant pawn capture can earn Great without a fork or other tactical proof', () => {
  const start = new Chess('4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1');
  const legalMoves = start.moves().length;
  const meta = { ...metadata(start, 'exd5'), legalMoves };
  const options = [line(1, 182, 'e4d5', 'e8d7'), line(2, 22, 'e1d2', 'e8d7')];
  const entry = rateLedger(meta, options, null, true);
  assert.equal(entry.label, 'Great');
  assert.equal(entry.critical.pathway, 'important-pawn-capture');
  assert.equal(entry.resource, undefined);
  assert.equal(rateLedger(meta, options, null, true, false).label, 'Best');
  assert.equal(rateLedger(meta, options, null, true, true, 3).label, 'Best');
  assert.equal(rateLedger({ ...meta, previous: { to: meta.move.to, captured: 'n' } }, options, null, true).label, 'Best');
  const equivalent = [options[0], line(2, 170, 'e1d2')];
  assert.equal(rateLedger(meta, equivalent, null, true).label, 'Best');
  assert.equal(rateLedger({ ...meta, book: true }, options, null, true).label, 'Book');
});

test('Miss requires a surrendered opportunity, with fresh decisive losses still Blunders', () => {
  const board = new Chess('4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1');
  const meta = metadata(board, 'Kd2');
  const best = line(1, 370, 'e4d5', 'e8d7');
  const adequate = line(2, 348, 'e1d2', 'e8d7');
  const edge = line(2, 25, 'e1d2', 'e8d7');
  const collapse = line(2, -490, 'e1d2', 'e8d7');
  const missed = rateLedger(meta, [best, edge], null, true, false);
  assert.equal(missed.label, 'Miss');
  assert.equal(missed.critical.pathway, 'missed-advantage');
  assert.notEqual(rateLedger(meta, [best, adequate], null, true).label, 'Miss');
  assert.equal(rateLedger(meta, [best, collapse], null, true).label, 'Blunder');
  assert.notEqual(rateLedger(meta, [best, { ...edge, depth: 12 }], null, true).label, 'Miss');
  const facts = refinementFacts(meta.move, missed);
  assert.equal(facts.comparison.alternative.color, 'w');
  assert.equal(facts.comparison.scope, 'paired-search');
  assert.equal(compareCoachingRoots(meta.move, { ...missed, color: 'b' }), null);
  assert.equal(compareCoachingRoots(meta.move, { ...missed, played: { ...missed.played, pv: ['e1d2','a8b8'] } }), null);
  assert.equal(containsChessNotation(refinementCopy(meta.move, missed, facts, 'both', 'analytical').explain), false);
});

test('actual promotion and named mate witnesses supply distinct ordinary and Explain facts', () => {
  const hand = new Chess('8/5P2/8/8/8/P3Q3/2k3PP/6K1 w - - 1 37');
  const meta = { ...metadata(hand, 'f8=R'), phase: 'Endgame' };
  const mate = (rank, value, pv) => ({ rank, depth: 18, score: { type: 'mate', value }, pv });
  const field = [mate(1, 3, ['f7f8q','c2b2','f8f2','b2a1','e3c1']),
    mate(2, 4, ['f7f8r','c2d1','f8f1','d1c2','f1f2','c2d1','e3d2'])];
  const entry = rateLedger(meta, field, undefined, true, false);
  const promotion = refinementCopy(meta.move, entry, refinementFacts(meta.move, entry), 'both', 'analytical');
  assert.match(promotion.ordinary, /underpromotion/);
  assert.match(promotion.explain, /mate in 3 with a queen.*mate in 4 with the rook/);
  const shallow = { ...entry, played: { ...entry.played, depth: 12 } };
  assert.doesNotMatch(refinementCopy(meta.move, shallow, refinementFacts(meta.move, shallow), 'both', 'analytical').explain,
    /mate in/);
  for (const [fen, san, name, detail] of [
    ['3k4/Q7/1R6/8/8/P7/6PP/6K1 w - - 19 47', 'Rb8#', /Ladder mate/, /parallel line/],
    ['3Q2rk/p1p4p/1p2PN2/8/6P1/7p/PPP2P1P/R3R1K1 w - - 5 27', 'Qxg8#', /Queen-and-knight/, /protects the checking queen/],
  ]) {
    const move = new Chess(fen).move(san);
    const facts = refinementFacts(move, { label: 'Best', terminal: 'mate' });
    const excited = refinementCopy(move, {}, facts, 'both', 'enthusiastic');
    const analytical = refinementCopy(move, {}, facts, 'both', 'analytical');
    assert.match(excited.ordinary, name);
    assert.match(analytical.ordinary, name);
    assert.notEqual(excited.ordinary, analytical.ordinary);
    assert.equal(excited.explain, analytical.explain);
    assert.match(excited.explain, detail);
    assert.equal(containsChessNotation(excited.explain), false);
  }
});

test('a major fork under discovered check can convert in a winning position', () => {
  const board = new Chess('r1b1r1k1/ppp2ppp/q7/1n1N4/P7/5P2/1P1B2PP/R2Q1K1R b - - 0 16');
  const meta = metadata(board, 'Nc3+');
  const field = [
    line(1, 842, 'b5c3','f1f2','c3d1','h1d1','c8e6','d5f6'),
    line(2, 460, 'b5d4','f1g1','c8f5'),
  ];
  const entry = rateLedger(meta, field, undefined, true);
  assert.equal(entry.label, 'Great');
  assert.equal(entry.critical.pathway, 'forcing-tactical-conversion');
  assert.notEqual(rateLedger(meta, field, undefined, true, false).label, 'Great');
  const nearTie = [field[0], { ...field[1], score: { type: 'cp', value: 817 } }];
  assert.equal(rateLedger(meta, nearTie, undefined, true).label, 'Best');
  const facts = refinementFacts(meta.move, entry);
  assert.deepEqual(facts.fork.targets.map(target => target.type).sort(), ['n','q']);
  assert.equal(facts.discoveredCheck.attackers[0].type, 'q');
  const enthusiastic = refinementCopy(meta.move, entry, facts, 'both', 'enthusiastic');
  const analytical = refinementCopy(meta.move, entry, facts, 'both', 'analytical');
  assert.equal(analytical.kind, 'fork-and-discovered-check');
  assert.match(analytical.explain, /deal with the check.*searched line.*takes the queen/);
  assert.notEqual(analytical.ordinary, enthusiastic.ordinary);

  const response = board.move('Kg1');
  const payoff = board.move('Nxd1');
  const actual = refinementFacts(payoff, { label: 'Best' }, [meta.move, response]);
  assert.equal(actual.payoff.capture.captured, 'q');
  assert.equal(actual.payoff.recapture.piece, 'r');
  assert.equal(refinementCopy(payoff, { label: 'Best' }, actual, 'both', 'analytical').kind, 'recorded-fork-payoff');
  assert.equal(refinementFacts(payoff, {}, [meta.move, { ...response, after: response.before }]).payoff, null);
});

test('bounded adverse comparisons distinguish play, alternative and unsettled material', () => {
  const board = new Chess('r1b1k2r/ppp2ppp/8/q7/3n1B2/2N2P2/PP4PP/R2QK2R b KQkq - 3 12');
  const meta = metadata(board, 'Nb5');
  const field = [
    line(1, 112, 'c7c5','e1g1','e8g8','c3e2','d4c6','d1e1'),
    line(2, -665, 'd4b5','d1e2','e8d8','e2b5','a5b5','c3b5'),
  ];
  const entry = rateLedger(meta, field, undefined, true, false);
  assert.equal(entry.label, 'Blunder');
  const facts = refinementFacts(meta.move, entry);
  assert.equal(facts.comparison.continuation.playedLine.material, -3);
  const copy = refinementCopy(meta.move, entry, facts, 'both', 'analytical');
  assert.equal(copy.kind, 'bounded-comparison');
  assert.match(copy.explain, /after the played move.*White gives check.*takes a knight.*queens come off.*3 points/);
  assert.doesNotMatch(copy.explain, /forced|permanent/);
});

test('the final check can advertise a mating sample without declaring a recorded mate', () => {
  const board = new Chess('r1b1r1k1/ppN2ppp/q7/8/P7/5P2/1P1B2PP/R2n2KR b - - 0 18');
  const meta = metadata(board, 'Qb6+');
  const entry = rateLedger(meta, [
    { ...line(1, 3, 'a6b6','d2e3','b6e3','g1f1','e3f2'), score:{ type:'mate',value:3 }},
    line(2, 1000, 'a6g6','h2h3'),
  ], undefined, true);
  assert.equal(board.isCheckmate(), false);
  const facts = refinementFacts(meta.move, entry);
  assert.equal(facts.matingSample.mate, true);
  const copy = refinementCopy(meta.move, entry, facts, 'both', 'analytical');
  assert.match(copy.ordinary, /mate-in-3 line in the engine search/);
  assert.match(copy.explain, /end of that line/);
  const truncated = { ...entry, played: { ...entry.played, pv: entry.played.pv.slice(0, -1) } };
  assert.equal(refinementFacts(meta.move, truncated).matingSample, null);
});


test('editorial text selected by the evidence lens takes precedence on both surfaces', () => {
  const move = new Chess('3k4/Q7/1R6/8/8/P7/6PP/6K1 w - - 19 47').move('Rb8#');
  const entry = { label: 'Best', terminal: 'mate' };
  const editorial = { id:'test-fixture', scenario:'terminal.mate', text:'The two heavy pieces finish together.' };
  const dialogue = { personality:'analytical', text:'Checkmate.' };
  const context = { viewer:'both', editorial };
  assert.equal(reviewMoveDialogue(entry, move, null, dialogue, context).text, editorial.text);
  assert.equal(reviewMoveDialogue(entry, move, 'explain', dialogue, { ...context,
    explicit:true, explanation:{ source:'recorded', moves:[move], step:1 },
  }).text, editorial.text);
  const silent = reviewMoveDialogue(entry, move, null, { ...dialogue, silent:true }, context);
  assert.equal(silent.text, '');
});

test('verification retains its cap and reserves comparisons without displacing mate checks', () => {
  const entries = Array.from({ length: 32 }, () => ({ label:'Blunder' }));
  entries[0] = { label:'Blunder', verifyDanger:true };
  entries[30] = { label:'Best', verifyChoice:true, separation:.13 };
  entries[31] = { label:'Best', verifyChoice:true, separation:.25 };
  const verified = verificationCandidates(entries, .25);
  assert.equal(verified.length, 8);
  assert.deepEqual(verified.slice(0,3).map(row => row.index), [0,31,30]);
});

test('recorded forks, exchanges, and the conditional rook payoff preserve their scope', () => {
  const game = (fen, codes) => {
    const board = new Chess(fen);
    return codes.map(code => board.move(code));
  };
  const verify = (moves, expected) => {
    for (let index = 0; index < moves.length; index++) {
      const facts = refinementFacts(moves[index], {}, moves.slice(0, index), moves[index + 1]);
      if (index < moves.length - 1) assert.equal(facts.recordedExchange, null);
      else {
        const exchange = facts.recordedExchange;
        assert.equal(exchange.scope, 'recorded');
        assert.equal(exchange.actor === 'w' ? exchange.material : -exchange.material, expected);
        assert.equal(refinementCopy(moves[index], {}, facts, 'both', 'analytical').kind, 'recorded-square-exchange');
      }
    }
  };
  const fork = game('rnbqk2r/pppp1ppp/3n4/4N3/2B5/2P5/P1PP1PPP/R1BQK2R w KQkq - 2 7',
    ['e5f7','d6f7','c4f7','e8f7']);
  const entry = { played: line(1, -400, 'e5f7', 'd8e7') };
  const facts = refinementFacts(fork[0], entry, [], fork[1]);
  assert.equal(facts.forkCapture.lan, 'd6f7');
  const explanation = refinementCopy(fork[0], entry, facts, 'both', 'analytical');
  assert.match(explanation.explain, /In the game, Black took.*knight/);
  assert.match(explanation.explain, /different reply, a queen check/);
  verify(fork, -2);
  verify(game('r1bqr1k1/pppp2pp/8/n7/3P4/B1P5/P1P1QPPP/R3R1K1 b - - 2 13',
    ['e8e2','e1e2']), -4);
  const rook = game('r1bq2k1/pppp2pp/8/8/3P4/n1P5/P1P1RPPP/4R1K1 w - - 0 16',
    ['e2e8','d8e8','e1e8']);
  const resource = refinementFacts(rook[0], {}, [], rook[1]);
  assert.equal(resource.rookForQueen, true);
  assert.match(refinementCopy(rook[0], {}, resource, 'both', 'analytical').explain, /^If the queen takes/);
  assert.equal(refinementFacts(rook[0], {}, []).rookForQueen, false);
  verify(rook, 4);
});

test('queen and bishop geometry supplies a named mate explanation', () => {
  const move = new Chess('8/p1p2k1p/3pb2P/8/7K/8/n7/6q1 b - - 5 39').move('Qg4#');
  const facts = refinementFacts(move, {});
  assert.equal(facts.mate.id, 'queen-bishop-mate');
  const copy = refinementCopy(move, {}, facts, 'both', 'analytical');
  assert.match(copy.ordinary, /Queen-and-bishop/);
  assert.match(copy.explain, /bishop protects the checking queen/);
});
