import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { coachProposition, naturalCoachArguments } from '../pavilion/coach-semantics.js';
import { conversationalCoach, containsChessNotation } from '../pavilion/coach-language.js';
import { inspectBible51Exchange, renderBible51Fixture } from '../scripts/bible51-candidate.mjs';

const capabilities = JSON.parse(readFileSync(new URL('../docs/bible51-capabilities.json', import.meta.url)));
const fixture = (scenario = 'tactical.fork', surface = 'ordinary') => {
  const route = capabilities.routes.find(row => row.scenario === scenario && row.surface === surface);
  return { contract: capabilities.contract, source_commit: capabilities.source_commit, candidates: [{
    candidate_id: 'v5.1.test-only.fixture', source_ids: [], scenario, surface, slot: route.slot,
    voice: 'analytical', scope: route.scope, claims: route.claims, status: 'compatible', approved: false,
    required_slots: route.required, positive_fixtures: route.positiveFixtures, negative_fixtures: route.negativeFixtures,
    template: scenario === 'tactical.fork' ? '{attacker_np} attacks {targets_np}.' : '{current_event_clause}.',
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
    assert.equal(renderBible51Fixture(row, { ...fact, branch: branch === 'recorded' ? 'experimental' : 'recorded' }, 'b'), null);
    assert.equal(renderBible51Fixture(row, { ...fact, scope: 'conditional' }, 'b'), null);
    assert.deepEqual(naturalCoachArguments(fact, 'b'), { attacker_np: 'your queen', targets_np: 'your opponent’s knight and rook' });
    assert.equal(naturalCoachArguments(coachProposition(game.tiles[27], { branch }), 'b'), null);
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
  assert.equal(render('analytical'), 'You captured the bishop and put your opponent’s queen under pressure.');
  assert.equal(render('uninterested'), 'You captured the bishop.');
  assert.equal(render('uninterested', { silent: true }), '');
  assert.equal(render('uninterested', { absence: 'return' }), 'Central control.');
  assert.doesNotMatch(render('enthusiastic'), /wins|free|double/);
});

test('ordinary output rejects notation hidden in markup, entities, events and fallbacks', () => {
  for (const text of ['<em>Qd4</em>', 'Q&#100;4', '♛', 'move 24', '24… wait']) {
    const out = conversationalCoach({ personality: 'analytical', text, events: [{ text }] });
    assert.match(out.text, /clear explanation/);
    assert.equal(containsChessNotation(out.text), false);
    assert.deepEqual(out.events, []);
  }
});
