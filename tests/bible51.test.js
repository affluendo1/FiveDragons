import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { coachProposition, naturalCoachArguments } from '../pavilion/coach-semantics.js';
import { conversationalCoach, containsChessNotation } from '../pavilion/coach-language.js';
import { inspectBible51Exchange, prepareBible51Preview, renderBible51Fixture } from '../scripts/bible51-candidate.mjs';

const capabilities = JSON.parse(readFileSync(new URL('../docs/bible51-capabilities.json', import.meta.url)));
const fixture = (scenario = 'tactical.fork', surface = 'ordinary') => {
  const route = capabilities.routes.find(row => row.scenario === scenario && row.surface === surface);
  return { contract: capabilities.contract, source_commit: capabilities.source_commit, candidates: [{
    candidate_id: 'v5.1.test-only.fixture', source_ids: [], scenario, surface, slot: route.slot,
    voice: 'analytical', scope: route.scope, claims: route.claims, status: 'compatible', approved: false,
    required_slots: route.required, positive_fixtures: route.positiveFixtures, negative_fixtures: route.negativeFixtures,
    template: scenario === 'tactical.fork' ? '{attacker_np} attacks {targets_np}.' : '{' + route.required[0] + '}.',
    notes: 'Synthetic test fixture only',
  }] };
};

const inspect = exchange => inspectBible51Exchange(JSON.stringify(exchange));

test('a fixture-linked candidate remains inactive and fingerprint changes with the exact wording', () => {
  const envelope = fixture();
  const report = inspect(envelope);
  assert.equal(report.activation, 'disabled');
  assert.equal(report.rows[0].status, 'eligible-for-editorial-review');
  envelope.candidates[0].template += ' Clearly.';
  assert.notEqual(inspect(envelope).hash, report.hash);
  envelope.candidates[0].approved = true;
  assert.match(inspect(envelope).errors[0], /approved/);
});

test('invalid or mismatched writer records cannot qualify for editorial review', () => {
  for (const patch of [
    { template: '{attacker_np} attacks.' },
    { template: '{attacker_np} attacks {targets_np}. Try Qd4.' },
    { source_ids: ['v5.tactical.fork.enthusiastic.001'] },
    { scope: 'verified' },
    { claims: ['guaranteed-material-win'] },
  ]) {
    const envelope = fixture();
    Object.assign(envelope.candidates[0], patch);
    assert.equal(inspect(envelope).rows[0].status, 'rejected');
  }
  const envelope = fixture();
  envelope.candidates.push(envelope.candidates[0]);
  assert.equal(inspect(envelope).rows[1].status, 'rejected');
  assert.equal(inspectBible51Exchange('invalid').errors[0], 'invalid JSON');
});

test('unreviewed fixtures, unsupported surfaces and writer-held rows stay quarantined', () => {
  for (const patch of [
    { positive_fixtures: ['proposed:fixture'] }, { surface: 'summary' }, { status: 'adapter-needed' },
  ]) {
    const envelope = fixture();
    Object.assign(envelope.candidates[0], patch);
    assert.equal(inspect(envelope).rows[0].status, 'quarantined');
  }
});

for (const branch of ['recorded', 'experimental']) {
  const surface = branch === 'recorded' ? 'ordinary' : branch;
  test(`fork-${surface}:positive and fork-${surface}:negative project geometric targets only`, () => {
    const pgn = readFileSync(new URL('fixtures/connected-coach/comparative.pgn', import.meta.url), 'utf8');
    const game = River.fromPGN(pgn);
    const move = new Chess(game.tiles[27].before).move('d8d4');
    const fact = coachProposition(move, { branch });
    assert.equal(fact.branch, branch);
    assert.equal(fact.scope, 'geometric');
    const row = fixture('tactical.fork', surface).candidates[0];
    assert.equal(renderBible51Fixture(row, fact, 'b'), 'Your queen attacks your opponent’s knight and rook.');
    assert.equal(renderBible51Fixture({ ...row, template: 'A fork! {attacker_np} attacks {targets_np}.' }, fact, 'b'),
      'A fork! Your queen attacks your opponent’s knight and rook.');
    assert.equal(renderBible51Fixture(row, { ...fact, branch: branch === 'recorded' ? 'experimental' : 'recorded' }, 'b'), null);
    assert.equal(renderBible51Fixture(row, { ...fact, scope: 'conditional' }, 'b'), null);
    assert.deepEqual(naturalCoachArguments(fact, 'b'), { attacker_np: 'your queen', targets_np: 'your opponent’s knight and rook' });
    assert.equal(renderBible51Fixture(row, coachProposition(game.tiles[27], { branch }), 'b'), null);
    assert.equal(naturalCoachArguments(coachProposition({ ...move, after: game.tiles[27].after }, { branch }), 'b'), null);
  });

  test(`mate-${surface}:positive and mate-${surface}:negative require completed mate on the exact board`, () => {
    const game = River.fromPGN('1. f3 e5 2. g4 Qh4# 0-1');
    const fact = coachProposition(game.tiles[3], { branch });
    assert.equal(fact.branch, branch);
    assert.equal(fact.scope, 'verified');
    assert.equal(renderBible51Fixture(fixture('mate.checkmate', surface).candidates[0], fact, 'w'),
      'Your opponent delivers checkmate.');
    assert.deepEqual(naturalCoachArguments(fact, 'w'), { current_event_clause: 'Your opponent delivers checkmate' });
    assert.equal(naturalCoachArguments(coachProposition(game.tiles[2], { branch }), 'w'), null);
  });
}

test('relevance wins over incidental notation-free commentary and voices may omit secondary facts', () => {
  const game = River.fromPGN(readFileSync(new URL('fixtures/connected-coach/comparative.pgn', import.meta.url), 'utf8'));
  const move = game.tiles[34];
  const render = (personality, context = {}) => conversationalCoach({ personality, text: 'Central control.', ...context }, { move, viewer: 'w' }).text;
  assert.equal(render('analytical'), 'You captured the bishop and created two new attacks on your opponent’s queen.');
  assert.equal(render('uninterested'), 'You captured the bishop.');
  assert.equal(render('uninterested', { silent: true }), '');
  assert.equal(render('uninterested', { absence: 'return' }), 'Central control.');
  assert.doesNotMatch(render('enthusiastic'), /wins|free|double/);
});

test('centre-ordinary:positive and centre-ordinary:negative require newly backed central coverage', () => {
  const accepted = new Chess().move('g1f3');
  const fact = coachProposition(accepted);
  const row = fixture('position.central-control').candidates[0];
  assert.equal(renderBible51Fixture(row, fact, 'w'), 'Your knight now covers new squares in the centre.');
  assert.equal(renderBible51Fixture(row, fact, 'b'), 'Your opponent’s knight now covers new squares in the centre.');
  assert.equal(renderBible51Fixture(row, fact, 'both'), 'The knight now covers new squares in the centre.');
  assert.equal(renderBible51Fixture(row, { ...fact, squares: ['a4', 'h5'] }, 'w'), null);
  assert.equal(renderBible51Fixture(row, coachProposition(new Chess().move('h2h3')), 'w'), null);
});

test('passer-ordinary:positive and passer-ordinary:negative distinguish a passer from an opposed pawn', () => {
  const advanced = new Chess('7k/8/4P3/8/8/8/8/K7 w - - 0 1').move('e6e7');
  const fact = coachProposition(advanced);
  const row = fixture('promotion.passed-pawn').candidates[0];
  assert.equal(renderBible51Fixture(row, fact, 'w'), 'You advanced your passed pawn.');
  assert.equal(renderBible51Fixture(row, { ...fact, alreadyPassed: false }, 'w'), null);
  const opposed = new Chess('7k/5p2/8/4P3/8/8/8/K7 w - - 0 1').move('e5e6');
  assert.equal(renderBible51Fixture(row, coachProposition(opposed), 'w'), null);
});

test('the pawn-only central profile uses a new attack by that piece and preserves legacy arguments', () => {
  const row = { ...fixture('position.central-control').candidates[0], claims: ['pawn-gains-central-attack'],
    required_slots: ['piece_np'], template: 'New central attack from {piece_np}!',
    positive_fixtures: ['c2-central-pawn-advance:positive'], negative_fixtures: ['c2-central-pawn-advance:negative'] };
  const fact = coachProposition(new Chess().move('e2e4'));
  assert.equal(renderBible51Fixture(row, fact, 'w'), 'New central attack from your pawn!');
  assert.equal(renderBible51Fixture(row, fact, 'b'), 'New central attack from your opponent’s pawn!');
  assert.equal(renderBible51Fixture(row, fact, 'both'), 'New central attack from the pawn!');
  assert.equal(renderBible51Fixture(row, coachProposition(new Chess().move('g1f3')), 'w'), null);
  assert.equal(renderBible51Fixture(row, coachProposition(new Chess().move('h2h3')), 'w'), null);
  assert.equal(renderBible51Fixture({ ...row, template: 'Central pawn!', required_slots: [] }, fact, 'w'), null);
  assert.equal(renderBible51Fixture(row, fact, 'w', { entry: { label: 'Blunder' } }), null);
});

test('literal reactions use rooted recapture proof with zero substitutions and keep author punctuation', () => {
  const game = River.fromPGN('1. e4 d5 2. exd5 Qxd5 *');
  const context = { root: game.root, moves: game.tiles };
  const [previous, move] = game.tiles.slice(-2);
  const fact = coachProposition(move, { previous });
  const row = { ...fixture('delivery.first-move-purpose').candidates[0], template: 'Recaptured.', voice: 'uninterested' };
  const envelope = { ...fixture(), candidates: [row, { ...row, template: 'And back it goes!', candidate_id: row.candidate_id + '.2' }] };
  const select = prepareBible51Preview(JSON.stringify(envelope));
  const first = select(fact, 'b', row.voice, { context });
  assert.ok(envelope.candidates.some(line => line.template === first.text));
  assert.deepEqual(select(fact, 'b', row.voice, { context }), first);
  assert.notEqual(select(fact, 'b', row.voice, { context, recent: [first.text] }).id, first.id);
  assert.equal(select(fact, 'b', 'analytical', { context }), null);
  assert.equal(renderBible51Fixture(row, fact, 'both', context), 'Recaptured.');
  for (const template of ['nice!', 'Back already?', "Well, that's back.", 'Back! Your turn.'])
    assert.equal(renderBible51Fixture({ ...row, template }, fact, 'both', context), template);
  assert.equal(renderBible51Fixture(row, fact, 'both'), null);
  assert.equal(renderBible51Fixture(row, fact, 'both', { ...context, recordedThrough: 3 }), null);
  assert.equal(renderBible51Fixture(row, fact, 'both', { ...context, moves: [previous, move] }), null);
  assert.equal(renderBible51Fixture(row, coachProposition(previous, { previous: game.tiles[1] }), 'both', context), null);
  const experimental = coachProposition(move, { previous, branch: 'experimental' });
  const experimentRow = { ...fixture('delivery.first-move-purpose', 'experimental').candidates[0], template: 'Recaptured.' };
  assert.equal(renderBible51Fixture(experimentRow, experimental, 'both', { ...context, recordedThrough: 3 }), 'Recaptured.');
  assert.equal(renderBible51Fixture(experimentRow, experimental, 'both', context), null);
});

test('ordinary output rejects notation hidden in markup, entities, events and fallbacks', () => {
  for (const text of ['<em>Qd4</em>', 'Q&#100;4', '♛', 'move 24', '24… wait']) {
    const out = conversationalCoach({ personality: 'analytical', text, events: [{ text }] });
    assert.match(out.text, /clear explanation/);
    assert.equal(containsChessNotation(out.text), false);
    assert.deepEqual(out.events, []);
  }
});

test('required route arguments cannot be omitted even when the template declares matching tokens', () => {
  for (const patch of [
    { required_slots: ['attacker_np'], template: '{attacker_np} forks two pieces.' },
    { required_slots: [], template: 'A fork.' },
  ]) {
    const envelope = fixture();
    Object.assign(envelope.candidates[0], patch);
    const result = inspect(envelope).rows[0];
    assert.equal(result.status, 'rejected');
    assert.ok(result.errors.includes('missing required natural slots for the route'));
  }
});

test('fork phrases retain all distinct targets and multiplicity without inventing material gain', () => {
  const fact = { kind: 'fork', scope: 'geometric', actor: 'b', attacker: { role: 'q', color: 'b' },
    targets: ['n', 'r', 'b', 'n'].map(role => ({ role, color: 'w' })) };
  assert.equal(naturalCoachArguments(fact, 'b').targets_np, 'your opponent’s 2 knights, rook and bishop');
  assert.equal(naturalCoachArguments(fact, 'both').targets_np, 'White’s 2 knights, rook and bishop');
  assert.equal(naturalCoachArguments({ ...fact, targets: [{ role: 'n', color: 'b' }, ...fact.targets] }, 'b'), null);
  assert.equal(naturalCoachArguments({ ...fact, targets: [] }, 'b'), null);
});

test('fixture renderer rebuilds the board fact and rejects forged actor, target and basis', () => {
  const game = River.fromPGN(readFileSync(new URL('fixtures/connected-coach/comparative.pgn', import.meta.url), 'utf8'));
  const move = new Chess(game.tiles[27].before).move('d8d4');
  const fact = coachProposition(move);
  const row = fixture().candidates[0];
  assert.ok(renderBible51Fixture(row, fact, 'b'));
  assert.equal(renderBible51Fixture(row, { ...fact, actor: 'w' }, 'b'), null);
  assert.equal(renderBible51Fixture(row, { ...fact, targets: [{ role: 'q', color: 'w' }, { role: 'r', color: 'w' }] }, 'b'), null);
  assert.equal(renderBible51Fixture(row, { ...fact, basis: { ...fact.basis, move: game.tiles[27].lan } }, 'b'), null);
  assert.equal(renderBible51Fixture(row, { ...fact, basis: undefined }, 'b'), null);
});

test('ordinary notation gate catches lower-case moves, numbered prose and bidi-obscured moves', () => {
  for (const token of ['qd4', '1. consider this', 'Q\u202ed4', 'Q\u2066d4']) {
    assert.equal(containsChessNotation(token), true);
  }
  for (const prose of ['The queen can retreat.', 'A pawn can advance.', 'The player has 2 options.']) {
    assert.equal(containsChessNotation(prose), false);
  }
});

test('comparative bishop capture keeps the two new geometric queen attacks separate from payoff', () => {
  const game = River.fromPGN(readFileSync(new URL('fixtures/connected-coach/comparative.pgn', import.meta.url), 'utf8'));
  const move = game.tiles[34];
  const fact = coachProposition(move);
  assert.equal(fact.kind, 'capture');
  assert.equal(fact.captured.role, 'b');
  assert.equal(fact.queenPressure.scope, 'geometric');
  assert.equal(fact.queenPressure.target.square, 'd7');
  assert.deepEqual(fact.queenPressure.attackers.map(({ square, relation }) => [square, relation]).sort(),
    [['c5', 'direct'], ['d1', 'discovered']]);
  assert.equal(Object.hasOwn(fact.queenPressure, 'netGain'), false);
  const prose = ['enthusiastic', 'analytical', 'uninterested', 'uninterested-but-interested'].map(personality =>
    conversationalCoach({ personality, text: 'Central control.' }, { move, viewer: 'w' }).text);
  assert.equal(new Set(prose).size, 4);
  assert.ok(prose.every(text => !containsChessNotation(text)));
});
