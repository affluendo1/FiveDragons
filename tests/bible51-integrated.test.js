import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { coachProposition } from '../pavilion/coach-semantics.js';
import { inspectMove } from '../pavilion/chess-evidence.js';
import { createPieceHistory } from '../pavilion/piece-history.js';
import { createEditorialSession, editorialArguments } from '../pavilion/coach-editorial.js';
import { conversationalCoach, conversationalExplanation, safeProse } from '../pavilion/coach-language.js';
import { buildBible51ReviewPreview } from '../scripts/bible51-review-preview.mjs';

const packet = buildBible51ReviewPreview();
const comparative = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
const standard = new Chess().fen();
const frameFor = (fen, code, { previous, entry, recapture, firstMove = true } = {}) => {
  const after = new Chess(fen), move = after.move(code), before = new Chess(fen);
  return { before, after, move, fact: coachProposition(move, { previous, entry }), recapture, firstMove,
    allowedQuiet: !['Mistake', 'Blunder', 'Miss'].includes(entry?.label), findings: () => inspectMove(move, before, after) };
};
const at = (ply, options) => {
  const move = comparative.tiles[ply - 1];
  const previous = comparative.tiles[ply - 2];
  const recapture = createPieceHistory(comparative.root, comparative.tiles).evidenceAt(ply).recaptureAt(ply);
  return frameFor(move.before, move.lan, { previous, recapture, ...options });
};
const irrelevant = frameFor(standard, 'h2h3', { entry: { label: 'Blunder' } });

const frames = {
  'defend-the-priest': () => ({ ...frameFor('8/7k/8/8/8/8/R7/4K3 w - - 0 1', 'a2a3'), acknowledge: true }),
  'fork': () => frameFor(comparative.tiles[27].before, 'd8d4'),
  'checkmate': () => frameFor(River.fromPGN('1. f3 e5 2. g4 *').hand.fen(), 'd8h4'),
  'passed-pawn': () => frameFor('7k/8/4P3/8/8/8/8/K7 w - - 0 1', 'e6e7'),
  'central-control': () => frameFor(standard, 'g1f3'),
  'central-pawn-advance': () => frameFor(standard, 'd2d4'),
  'knight-development': () => frameFor(standard, 'g1f3'),
  'absolute-pin': () => frameFor('4k3/4n3/8/8/8/8/8/3R3K w - - 0 1', 'd1e1'),
  'relative-pin': () => frameFor('4q2k/4n3/8/8/8/8/8/3R3K w - - 0 1', 'd1e1'),
  'skewer': () => frameFor('4n2k/4q3/8/8/8/8/8/3R3K w - - 0 1', 'd1e1'),
  'discovered-attack': () => frameFor('q6k/8/8/8/8/B7/8/R5K1 w - - 0 1', 'a3b4'),
  'discovered-check': () => frameFor('k7/8/8/8/8/B7/8/R6K w - - 0 1', 'a3b4'),
  'interposition': () => frameFor('k3r3/8/8/8/8/8/8/4KB2 w - - 0 1', 'f1e2'),
  'open-file': () => frameFor('7k/8/8/8/8/8/P7/R6K w - - 0 1', 'a1b1'),
  'semi-open-file': () => frameFor('7k/8/1p6/8/8/8/P7/R6K w - - 0 1', 'a1b1'),
  'rook-open-entry': () => frameFor('7k/8/8/8/8/8/P7/R6K w - - 0 1', 'a1b1'),
  'block-passer': () => frameFor('7k/8/8/8/1p6/7R/8/K7 w - - 0 1', 'h3b3'),
  'opposition': () => frameFor('k7/8/8/K7/8/8/7P/8 w - - 0 1', 'a5a6'),
  'stalemate': () => frameFor('7k/5K2/8/6Q1/8/8/8/8 w - - 0 1', 'g5g6'),
  'dead-material': () => frameFor('7k/8/8/8/3n4/2B5/8/K7 w - - 0 1', 'c3d4'),
  'castle': () => at(25),
  'knight-recapture-pawn': () => at(22),
  'bishop-recapture-knight': () => at(24),
  'knight-captures-queen': () => at(37),
  'capture-double-queen': () => at(35),
  'continued-queen-pressure': () => at(36),
  'opens-bishop': () => at(12),
  'bishop-access': () => at(12),
  'queen-abandons-bishop': () => at(34),
  'abandoned-defender': () => at(34),
  'recapture': () => at(22),
  'forced-king': () => frameFor('7r/8/8/8/8/5k2/8/7K w - - 0 1', 'h1g1'),
  'double-check': () => frameFor('k7/8/B7/8/8/8/8/R6K w - - 0 1', 'a6b7'),
  'double-check-mate': () => frameFor('kn6/8/BK6/8/8/8/8/R7 w - - 0 1', 'a6b7'),
  'promotion-check': () => frameFor('7k/4P3/8/8/8/8/8/K7 w - - 0 1', 'e7e8q'),
  'connected-rooks': () => frameFor('7k/7p/8/8/8/8/4R3/R6K w - - 0 1', 'e2e1'),
  'develops-and-defends-pawn': () => at(5),
  'extra-pawn-guard': () => at(17),
  'bishop-development': () => frameFor('7k/8/8/4P3/8/8/8/2B4K w - - 0 1', 'c1f4'),
  'king-support': () => frameFor('7k/8/8/8/4P3/8/3K4/8 w - - 0 1', 'd2d3'),
  'king-approaches-passer': () => frameFor('8/7k/8/4p3/8/8/2K5/8 w - - 0 1', 'c2d3'),
  'new-pawn-guard': () => frameFor('7k/8/8/4P3/8/3P4/8/7K w - - 0 1', 'd3d4'),
};

test('every registered preview proof has a legal positive and a wrong-position rejection in each view', () => {
  assert.throws(() => buildBible51ReviewPreview(Buffer.from('{}')), /fingerprint/);
  for (const projection of new Set(packet.groups.map(group => group.projection))) {
    for (const viewer of ['both', 'w', 'b']) {
      const witness = frames[projection]();
      assert.ok(editorialArguments(projection, witness, viewer), projection + '/' + viewer);
      assert.equal(editorialArguments(projection, irrelevant, viewer), null, projection + '/' + viewer);
    }
  }
  assert.equal(editorialArguments('open-file', frames['semi-open-file'](), 'both'), null);
  assert.equal(editorialArguments('absolute-pin', frames['relative-pin'](), 'both'), null);
  assert.equal(editorialArguments('discovered-check', frames['discovered-attack'](), 'both'), null);
  assert.equal(editorialArguments('recapture', { ...at(22), recapture: null }, 'both'), null);
  assert.equal(editorialArguments('bishop-development', { ...frames['bishop-development'](), firstMove: false }, 'both'), null);
});

function session(game, voice, viewer, opts = {}) {
  return createEditorialSession(packet, { root: game.root, moves: game.tiles, voice, viewer,
    entries: game.tiles.map(() => ({ label: 'Good' })), messages: game.tiles.map(() => ({ personality: voice })), ...opts });
}

test('authored ordinary and Explain share exact evidence across lenses, seeks and restoration', () => {
  for (const voice of ['analytical', 'enthusiastic', 'uninterested', 'uninterested-but-interested'])
    for (const viewer of ['both', 'w', 'b']) {
      const first = session(comparative, voice, viewer);
      const explanation = first.explain(34), ordinary = first.at(34);
      assert.ok(explanation, voice + '/' + viewer);
      if (voice === 'enthusiastic' && viewer === 'b') {
        assert.equal(ordinary, null, 'Do not celebrate a threat to the viewer');
        assert.equal(explanation.ordinaryId, null);
        continue;
      }
      assert.ok(ordinary, voice + '/' + viewer);
      assert.equal(explanation.ordinaryId, ordinary.id);
      assert.equal(explanation.evidenceId, ordinary.evidenceId);
      assert.notEqual(explanation.text, ordinary.text);
      assert.ok(safeProse(explanation.text) && safeProse(ordinary.text));
      assert.equal(explanation.fingerprint, packet.fingerprint);
      assert.equal(explanation.arrows.length, 3);
      assert.deepEqual(session(comparative, voice, viewer).at(34), ordinary);
      first.at(12);
      assert.deepEqual(first.at(34), ordinary);
    }
});

test('explicit Explain can speak during protected ordinary silence without advancing the delivery schedule', () => {
  const voice = 'uninterested';
  const moves = comparative.tiles;
  const messages = moves.map((_, i) => ({ personality: voice, ...(i >= 32 && i < 38 && { silent: true }) }));
  const review = session(comparative, voice, 'w', { messages });
  const silent = conversationalCoach(messages[34], { move: moves[34], viewer: 'w' });
  assert.equal(silent.text, '');
  assert.equal(review.at(34), null);
  const explain = review.explain(34);
  assert.ok(explain && explain.ordinaryId === null);
  const separate = conversationalExplanation({ ...messages[34], trace: {} },
    { source: 'recorded', moves: [moves[34]], step: 1 }, { viewer: 'w', explicit: true });
  assert.match(separate.text, /queen/);
  assert.equal(review.at(34), null);
  assert.deepEqual(review.at(39), session(comparative, voice, 'w', { messages }).at(39));
});

test('exact ancestry scopes experimental recaptures and rejects different game roots', () => {
  const game = River.fromPGN('1. e4 d5 2. exd5 Qxd5 *');
  const trial = session(game, 'analytical', 'both', { recordedThrough: 3 });
  assert.equal(trial.at(3)?.branch, 'experimental');
  assert.equal(trial.explain(3)?.branch, 'experimental');
  assert.equal(trial.explain(3)?.ordinaryId, trial.at(3)?.id);
  assert.throws(() => session({ ...game, root: comparative.tiles[4].before }, 'analytical', 'both'), /diverges/);
});

test('ply 24 keeps the current bishop, predecessor and experimental scope in both authoring paths', () => {
  const move = comparative.tiles[23], previous = comparative.tiles[22];
  assert.equal(move.piece, 'b');
  assert.equal(move.captured, 'n');
  assert.equal(previous.captured, 'n');
  for (const voice of ['analytical', 'enthusiastic', 'uninterested', 'uninterested-but-interested'])
    for (const viewer of ['both', 'w', 'b'])
      for (const branch of ['recorded', 'experimental']) {
        const line = session(comparative, voice, viewer, { recordedThrough: branch === 'recorded' ? 24 : 23 });
        const ordinary = line.at(23), explain = line.explain(23);
        assert.ok(ordinary && explain);
        assert.equal(ordinary.branch, branch);
        assert.equal(explain.ordinaryId, ordinary.id);
        assert.equal(explain.evidenceId, ordinary.evidenceId);
        assert.equal(explain.arrows[0].code, move.lan);
        if (branch === 'recorded') {
          assert.match(explain.text, /\bbishop takes\b/i);
          assert.match(explain.text, /\bknight\b/i);
        }
        else assert.match(explain.text, /(?:piece that (?:just|made)|capture gets answered)/i);

        const dialogue = { personality: voice, text: move.san, scenario: 'board-quiet', trace: {} };
        const context = { move, previous, viewer, branch };
        const fallback = conversationalCoach(dialogue, context);
        assert.match(fallback.text, /recaptur.*knight with .*bishop/i);
        assert.equal(fallback.trace.naturalProposition.branch, branch);
        const detail = conversationalExplanation(dialogue, { source: branch, moves: [move], step: 1 },
          { ...context, explicit: true });
        assert.match(detail.text, /bishop takes .*knight, which just captured .*knight/i);
        assert.match(detail.text, /no immediate recapture/);
        assert.notEqual(detail.text, fallback.text);
        assert.ok(safeProse(detail.text) && safeProse(fallback.text));
        const detached = conversationalExplanation(dialogue, { source: branch, moves: [move], step: 1 },
          { ...context, previous: comparative.tiles[21], explicit: true });
        assert.doesNotMatch(detached.text, /just captured/);
      }
});

const amendments = JSON.parse(readFileSync('coach-dialogue/bible-5.1-amendments/release.json'));
function isolated(group, move, voice, { viewer = 'both', label = 'Good', message, through = 1 } = {}) {
  return createEditorialSession({ ...packet, groups: [group] }, {
    root: move.before, moves: [move], viewer, voice, recordedThrough: through,
    entries: [{ label, move: move.san, color: move.color }],
    messages: [{ personality: voice, text: move.san, ...message }],
  });
}

test('all three expressive Explain rows work as counterparts and standalone, only from a safe perspective', () => {
  const checked = new Set();
  for (const group of packet.groups) for (const row of group.explain.filter(r => r.template.includes('!'))) {
    const move = frames[group.projection]().move;
    const one = { ...group, explain: [row] };
    for (const viewer of ['both', move.color]) {
      const lens = isolated(one, move, row.voice, { viewer });
      assert.ok(lens.at(0));
      assert.equal(lens.explain(0).id, row.candidate_id);
      assert.equal(lens.explain(0).ordinaryId, lens.at(0).id);
      assert.equal(isolated(one, move, row.voice, { viewer, message: { silent: true } }).explain(0).id, row.candidate_id);
    }
    const losing = isolated(one, move, row.voice, { viewer: move.color === 'w' ? 'b' : 'w' });
    assert.equal(losing.at(0), null);
    assert.equal(losing.explain(0), null);
    checked.add(row.candidate_id);
  }
  assert.equal(checked.size, 3);
});

test('another guard must survive on the same pawn, first and replacement guards allow some support', () => {
  const group = packet.groups.find(g => g.projection === 'bishop-development');
  const get = (id, move) => isolated({ ...group, ordinary: group.ordinary.filter(r => r.candidate_id === id) }, move, 'analytical');
  const frame = ({ fen, move }) => frameFor(fen, move).move;
  const blocked = frameFor('7k/8/8/4P3/8/2BP4/8/7K w - - 0 1', 'd3d4');
  assert.equal(editorialArguments('extra-pawn-guard', blocked, 'both'), null);
  assert.ok(editorialArguments('new-pawn-guard', blocked, 'both'));
  const first = frame(amendments.fixtures['bishop-support'].positive);
  const added = frame(amendments.fixtures['bishop-additional'].positive);
  const replacement = frame(amendments.fixtures['bishop-additional'].negative);
  for (const move of [first, replacement, added]) {
    const lens = get(amendments.support.candidate_id, move);
    assert.match(lens.at(0).text, /some support/);
    assert.equal(lens.explain(0).ordinaryId, lens.at(0).id);
    assert.equal(Boolean(get(amendments.anotherGuard, move).at(0)), move === added);
  }
  for (const move of [frame(amendments.fixtures['bishop-support'].negative),
    frameFor('7k/8/8/4P3/8/8/8/2B4K w - - 0 1', 'c1d2').move,
    frameFor('7k/8/8/6P1/8/8/8/2B4K w - - 0 1', 'c1f4').move]) {
    for (const id of [amendments.anotherGuard, amendments.support.candidate_id]) assert.equal(get(id, move).at(0), null);
  }
});

test('king proximity stays geometric and declines an immediate promotion or ambiguous passer', () => {
  for (const fen of ['7k/8/8/8/8/8/4p3/K7 w - - 0 1', '7k/8/8/4pp2/8/8/8/K7 w - - 0 1'])
    assert.equal(editorialArguments('king-approaches-passer', frameFor(fen, 'a1b2'), 'both'), null);
  const group = packet.groups.find(g => g.projection === 'king-approaches-passer');
  const lens = isolated(group, frames[group.projection]().move, 'analytical');
  assert.match(lens.explain(0).text, /Whether it can stop promotion depends/);
});

test('80 distinct ordinary acknowledgements render on exact quiet replay only and leave Explain independent', () => {
  const group = packet.groups.find(g => g.fallback);
  assert.equal(group.ordinary.length, 80);
  const move = frames[group.projection]().move;
  for (const voice of ['analytical','enthusiastic','uninterested','uninterested-but-interested']) {
    const lines = group.ordinary.filter(row => row.voice === voice);
    assert.equal(lines.length, 20);
    for (const row of lines) for (const viewer of ['w','b','both']) {
      const lens = isolated({ ...group, ordinary: [row] }, move, voice, { viewer });
      const ordinary = lens.at(0);
      assert.equal(ordinary.id, row.candidate_id);
      assert.ok(safeProse(ordinary.text));
      assert.doesNotMatch(ordinary.text, /[{}!]|knight|bishop|pawn|queen|White/);
      assert.equal(lens.explain(0), null);
      assert.equal(lens.at(0), ordinary);
    }
    for (const options of [{ message: { text: 'The rook moves.' } }, { through: 0 }, { message: { silent: true } },
      { message: { absence: 'departure' } }, { message: { events: [{}] } },
      ...['Great','Brilliant','Catastrophe','Miss','Forced'].map(label => ({ label }))])
      assert.equal(isolated(group, move, voice, options).at(0), null);
    const negative = amendments.fixtures['defend-the-priest'].negative;
    assert.equal(isolated(group, frameFor(negative.fen, negative.move).move, voice).at(0), null);
    assert.equal(isolated(group, frames['central-control']().move, voice).at(0), null);
  }
});
