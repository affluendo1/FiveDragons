// Compare three real classifier versions over identical engine search inputs.
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { River, handStatus } from '../pavilion/hand.js';
import { handPhase } from '../pavilion/ledger.js';
import { rateLedger, ledgerMethod } from '../pavilion/ledger-pass.js';
import { FlowerBook } from '../pavilion/flower-book.js';
import { finalReview } from '../pavilion/review-results.js';
import { names, review } from './phase62-games.mjs';
import { planCoachReview } from '../pavilion/coach-dialogue.js';
import { recordedExplanation, reviewMoveDialogue } from '../pavilion/review-screen.js';
import { criticalOpportunity, opportunityThresholds } from '../pavilion/critical-opportunity.js';
import { containsChessNotation } from '../pavilion/coach-language.js';

const [originalTree, productionTree, scoreFile, extraFile, ...inputs] = process.argv.slice(2);
if (!originalTree || !productionTree || !scoreFile || !extraFile || !inputs.length)
  throw Error('Usage: grading52-audit.mjs ORIGINAL_TREE PRODUCTION_TREE SCORES.json EXTRA.json NAME=game.pgn ...');
const original = (await import(resolve(originalTree, 'pavilion/ledger-pass.js'))).rateLedger;
const production = (await import(resolve(productionTree, 'pavilion/ledger-pass.js'))).rateLedger;
const book = new FlowerBook(readdirSync('pavilion/flowers').filter(name => name.endsWith('.json')).sort()
  .flatMap(name => JSON.parse(readFileSync('pavilion/flowers/' + name))));
const priorPath = process.env.BESTMOVE_PREVIOUS;
const earlier = priorPath && (await import(resolve(priorPath, 'pavilion/ledger-pass.js'))).rateLedger;
const earlierScreen = priorPath && await import(resolve(priorPath, 'pavilion/review-screen.js'));
const earlierPlan = priorPath && (await import(resolve(priorPath, 'pavilion/coach-dialogue.js'))).planCoachReview;
const supplementFile = process.env.BESTMOVE_SUPPLEMENT;
const additionalFile = process.env.BESTMOVE_ADDITIONAL_HOLDOUT;
const scoreSets = [scoreFile, extraFile, supplementFile, additionalFile].filter(Boolean).map(file => JSON.parse(readFileSync(file)));
const rows = scoreSets.flatMap(set => set.rows);
const captured = (file, name) => {
  const game = River.fromPGN(readFileSync(file, 'utf8'));
  const board = new Chess(game.root);
  let inBook = true;
  const gameInputs = game.tiles.map((move, index) => {
    const legalMoves = board.moves().length;
    const phase = handPhase(board);
    inBook = inBook && book.find(board, move.lan);
    const material = board.board().flat().filter(Boolean);
    const sparse = material.length <= 4 && ['w','b'].some(side => material.filter(piece => piece.color === side).length === 1);
    board.move(move.lan);
    const outcome = handStatus(board);
    const terminal = outcome.ended ? board.isCheckmate() ? 'mate' : outcome.title.toLowerCase() : null;
    const row = rows.find(row => row.name === name && row.ply === index + 1);
    assert.ok(row && row.root === game.root && row.fen === move.before, 'Search root mismatch ' + name + ' ' + (index + 1));
    assert.deepEqual(row.prefix, game.tiles.slice(0, index).map(tile => tile.lan));
    const rating = Number(game.headers[move.color === 'w' ? 'WhiteElo' : 'BlackElo']);
    const field = row.compared ?? row.field;
    return [{ move, previous: game.tiles[index - 1], legalMoves, phase, book: inBook, terminal, sparse,
      rating, index: index + 1 }, field, undefined, true, !row.compared, field.length];
  });
  return { name, game, inputs: gameInputs };
};
const groups = inputs.map(arg => captured(arg.slice(arg.indexOf('=') + 1), arg.slice(0, arg.indexOf('='))));
const frozen = names.map(name => ({ name, inputs: review(name, false, production, (entries) => ({ entries })).inputs.filter(Boolean) }));
const additional = groups.find(group => group.name === 'owner-holdout');
const supplied = groups.filter(group => group !== additional && !group.name.startsWith('holdout-'));
const outside = groups.filter(group => group.name.startsWith('holdout-'));
function sharesGamePrefix(candidate, reference) {
  const first = candidate.game.tiles, second = reference.game.tiles;
  const length = Math.min(first.length, second.length);
  return length >= 8 && candidate.game.root === reference.game.root &&
    first.slice(0, length).every((move, index) => move.lan === second[index].lan);
}
const holdout = outside.filter(candidate => !supplied.some(reference => sharesGamePrefix(candidate, reference)));
function counts(entries) {
  const total = entries.length, categories = {};
  for (const { label } of entries) categories[label] = (categories[label] ?? 0) + 1;
  return { total, counts: categories,
    percent: Object.fromEntries(Object.entries(categories).map(([label, count]) => [label, +(count * 100 / total).toFixed(2)])) };
}
function compare(games) {
  const cases = games.flatMap(group => group.inputs.map(input => ({ name: group.name, input })));
  const runs = [original, production, rateLedger].map(rate => {
    const start = performance.now();
    const entries = cases.map(({ input }) => rate(...input));
    return { entries, milliseconds: Math.round(performance.now() - start) };
  });
  const [preProof, baseline, next] = runs;
  const transitions = {};
  const changed = cases.flatMap(({ name, input: [meta] }, index) => {
    const a = baseline.entries[index], b = next.entries[index];
    assert.equal(b.pointLoss, a.pointLoss, 'Grading changed point loss at ' + name + ' ' + meta.index);
    if (a.label === b.label) return [];
    const key = a.label + ' → ' + b.label;
    transitions[key] = (transitions[key] ?? 0) + 1;
    return [{ name, ply: meta.index, move: meta.move.san, previous: a.label, grade: b.label,
      evidence: b.critical, best: b.best?.score, played: b.played?.score, decided: b.decided }];
  });
  const thresholds = {
    'old-both-gaps': { pawn: [105,.11], material: [120,.12], choice: [130,.13], contender: [.43,.78],
      conversion: [175,.15] },
    'either-gap': { ...opportunityThresholds, tactical: false },
    selected: opportunityThresholds,
    'lower-centipawn-floor': { ...opportunityThresholds, choice: [85,.145] },
    'competitive-band-expanded': { ...opportunityThresholds, contender: [.32,.92], choice: [95,.13] },
    'wider-without-tactics': { ...opportunityThresholds, contender: [.32,.92], choice: [80,.115], tactical: false },
  };
  const greatSensitivity = Object.fromEntries(Object.entries(thresholds).map(([name, profile]) => [name, cases.reduce((total, { input }, index) => {
    const [meta, field, , verified, unrestricted, requested = field.length] = input;
    const entry = baseline.entries[index];
    const context = { verified: verified && entry.matched && !entry.exact && !entry.immediateMate,
      unrestricted, requested, decided: entry.decided, resource: entry.resource };
    return total + Number(entry.label === 'Great' ||
      criticalOpportunity(meta, field, entry, context, profile).label === 'Great');
  }, 0)]));
  const firstPreview = earlier && counts(cases.map(({ input }) => earlier(...input)));
  return { greatSensitivity, firstPreview, preProof: { ...counts(preProof.entries), milliseconds: preProof.milliseconds },
    grading51: { ...counts(baseline.entries), milliseconds: baseline.milliseconds },
    grading52: { ...counts(next.entries), milliseconds: next.milliseconds }, transitions, changed };
}

const negative = new Set(['Inaccuracy','Mistake','Miss','Blunder','Catastrophe']);
function coaching({ name, game, inputs }) {
  const render = (voice, viewer, prior = false) => {
    const rate = prior ? earlier : rateLedger;
    const planning = prior ? earlierPlan : planCoachReview;
    const frameFor = prior ? earlierScreen.recordedExplanation : recordedExplanation;
    const dialogueFor = prior ? earlierScreen.reviewMoveDialogue : reviewMoveDialogue;
    const run = finalReview(inputs.map(input => rate(...input)), game.headers, game.tiles);
    const plan = planning(run.entries, game.tiles, game.headers, viewer, voice);
    const summary = { viewer, voice, exact: 0, missing: 0, notation: 0, semantic: {}, adverse: {}, routeCounts: {} };
    const examples = [];
    const normal = text => text?.toLowerCase().replace(/[^\p{L}\d ]/gu, '').replace(/\s+/gu, ' ').trim();
    for (const [index, move] of game.tiles.entries()) {
      const entry = run.entries[index];
      const context = { viewer, previous: game.tiles[index - 1], history: game.tiles.slice(0, index), following: game.tiles[index + 1] };
      const ordinary = dialogueFor(entry, move, null, plan.messages[index], context);
      const frame = frameFor(game, run.entries, index, viewer, voice, null);
      const notes = frame.moves.map((tile, i) => dialogueFor(entry, move, 'explain', frame.dialogue,
        { ...context, ordinary, explicit: true, explanation: { ...frame, step: i + 1 } }));
      const step = frame.recordedExchange ? notes.length - 1 : 0;
      const note = notes[step], text = note?.text ?? '';
      const exact = Boolean(text && ordinary?.text === text);
      const uncertainty = /reason is (?:still )?unclear|does not establish a more specific|needs more evidence|no clear tactical or positional|can’t verify/i.test(text);
      const sameFact = exact || text && normal(text) === normal(ordinary?.text) ||
        ordinary?.semantic?.kind && ordinary.semantic.kind === note?.trace?.naturalProposition?.kind &&
        !note?.semanticQuality && !['immediate-recapture','recorded-queen-exchange'].includes(note?.trace?.explanationProof);
      const generic = /A fork creates multiple threats|That is a legal reply|Play through the line to see how/i.test(text);
      const provenGradeCause = ['bounded-comparison'].includes(note?.refinementKind) ||
        ['allows-mate','missed-immediate-mate','missed-material','escape-contrast','lost-defence']
          .includes(note?.trace?.naturalProposition?.kind) && !uncertainty;
      const semantic = uncertainty ? 'uncertainty' : sameFact ? 'repetition' : generic ? 'generic' :
        note?.semanticQuality === 'specific' || note?.trace?.explanationProof ? 'specific-witness' : 'unadjudicated';
      summary.exact += Number(exact);
      summary.missing += Number(!notes.some(note => note?.text));
      summary.notation += Number([ordinary, ...notes].some(note => containsChessNotation(note?.text)));
      summary.semantic[semantic] = (summary.semantic[semantic] ?? 0) + 1;
      if (negative.has(entry.label)) {
        const kind = provenGradeCause ? 'specific-contrast' : note?.refinementKind === 'bounded-played-exchange' ||
          note?.refinementKind === 'sampled-mate' ? 'verified-consequence' : uncertainty ? 'explicit-limit' : 'not-demonstrated';
        summary.adverse[kind] = (summary.adverse[kind] ?? 0) + 1;
      }
      for (const message of [ordinary, ...notes]) if (message?.refinementKind)
        summary.routeCounts[message.refinementKind] = (summary.routeCounts[message.refinementKind] ?? 0) + 1;
      examples.push({ ply: index + 1, move: move.san, grade: entry.label, ordinary: ordinary?.text,
        explain: notes.map(note => note?.text).filter(Boolean), semantic,
        ordinaryEvents: ordinary?.events?.map(event => event.text),
        kinds: [ordinary?.refinementKind, ...notes.map(note => note?.refinementKind)] });
    }
    return { ...summary, examples };
  };
  const voices = ['enthusiastic','uninterested-but-interested','analytical','uninterested'];
  const viewers = ['supplement','owner-holdout'].includes(name) ? ['both','w','b'] : ['both'];
  const renders = viewers.flatMap(viewer => voices.map(voice => render(voice, viewer)));
  const [enthusiastic,spectator] = renders;
  return { name, gameSize: game.tiles.length, renders,
    previous: earlier && render('enthusiastic', 'both', true),
    matchingOrdinary: enthusiastic.examples.filter(({ ordinary }, i) =>
      ordinary && ordinary === spectator.examples[i].ordinary).length };
}

const probeFiles = [process.env.BESTMOVE_PROBES, process.env.BESTMOVE_DEEP_PROBES, process.env.BESTMOVE_LITE_PROBES].filter(Boolean);
const probeRows = probeFiles.flatMap(file => {
  const { engine, depth, rows } = JSON.parse(readFileSync(file));
  return rows.map(row => ({ ...row, engine, depth }));
});
const namedProbes = probeRows.map(row => {
  const group = groups.find(group => group.name === row.name);
  const [meta] = group.inputs[row.ply - 1];
  assert.equal(row.fen, meta.move.before);
  const field = row.compared ?? row.field;
  const entry = rateLedger(meta, field, undefined, true, !row.compared);
  return { game: group.name, ply: row.ply, move: meta.move.san, engine: row.engine, depth: row.depth,
    grade: entry.label, best: entry.best.score, played: entry.played.score, runner: row.field[1]?.score, critical: entry.critical };
});
console.log(JSON.stringify({ ledgerMethod, namedProbes, searches: scoreSets.map(({ rows, ...info }) => ({ ...info, rows: rows.length })),
  historical: compare([...frozen, ...outside]), freshSupplied: compare(supplied),
  freshHeldOut: compare(holdout), additionalHoldout: additional && compare([additional]), coaching: [...supplied, ...(additional ? [additional] : [])].map(coaching) }, null, 2));
