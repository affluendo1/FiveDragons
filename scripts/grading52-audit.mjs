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
const scoreSets = [scoreFile, extraFile].map(file => JSON.parse(readFileSync(file)));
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
const supplied = groups.filter(group => !group.name.startsWith('holdout-'));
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
    conservative: { pawn: [120,.14], material: [150,.16], choice: [175,.19], contender: [.49,.70] },
    selected: opportunityThresholds,
    wider: { pawn: [90,.10], material: [105,.11], choice: [110,.12], contender: [.38,.81],
      conversion: [150,.13] },
  };
  const greatSensitivity = Object.fromEntries(Object.entries(thresholds).map(([name, profile]) => [name, cases.reduce((total, { input }, index) => {
    const [meta, field, , verified, unrestricted, requested = field.length] = input;
    const entry = baseline.entries[index];
    const context = { verified: verified && entry.matched && !entry.exact && !entry.immediateMate,
      unrestricted, requested, decided: entry.decided, resource: entry.resource };
    return total + Number(entry.label === 'Great' ||
      criticalOpportunity(meta, field, entry, context, profile).label === 'Great');
  }, 0)]));
  return { greatSensitivity, preProof: { ...counts(preProof.entries), milliseconds: preProof.milliseconds },
    grading51: { ...counts(baseline.entries), milliseconds: baseline.milliseconds },
    grading52: { ...counts(next.entries), milliseconds: next.milliseconds }, transitions, changed };
}

function coaching({ name, game, inputs }) {
  const run = finalReview(inputs.map(input => rateLedger(...input)), game.headers, game.tiles);
  const render = voice => {
    const plan = planCoachReview(run.entries, game.tiles, game.headers, 'both', voice);
    const summary = { identical: 0, missing: 0, notation: 0, kinds: {} };
    const examples = [];
    for (const [index, move] of game.tiles.entries()) {
      const entry = run.entries[index];
      const context = { viewer: 'both', previous: game.tiles[index - 1], history: game.tiles.slice(0, index) };
      const ordinary = reviewMoveDialogue(entry, move, null, plan.messages[index], context);
      const frame = recordedExplanation(game, run.entries, index, 'both', voice, null);
      const notes = frame.moves.map((tile, i) => reviewMoveDialogue(entry, move, 'explain', frame.dialogue,
        { ...context, ordinary, explicit: true, explanation: { ...frame, step: i + 1 } }));
      const step = frame.recordedExchange ? notes.length - 1 : 0;
      if (notes[step]?.text && ordinary?.text === notes[step].text) summary.identical++;
      if (!notes.some(note => note.text)) summary.missing++;
      if ([ordinary, ...notes].some(note => containsChessNotation(note?.text))) summary.notation++;
      for (const message of [ordinary, ...notes]) if (message?.refinementKind)
        summary.kinds[message.refinementKind] = (summary.kinds[message.refinementKind] ?? 0) + 1;
      examples.push({ ply: index + 1, move: move.san, grade: entry.label, ordinary: ordinary?.text,
        explain: notes.map(note => note.text).filter(Boolean), kinds: [ordinary?.refinementKind, ...notes.map(note => note.refinementKind)] });
    }
    return { ...summary, examples };
  };
  const enthusiastic = render('enthusiastic');
  const spectator = render('uninterested-but-interested');
  const analytical = render('analytical');
  const uninterested = render('uninterested');
  return { name, gameSize: game.tiles.length, enthusiastic, spectator, analytical, uninterested,
    matchingOrdinary: enthusiastic.examples.filter(({ ordinary }, i) =>
      ordinary && ordinary === spectator.examples[i].ordinary).length };
}

const probeRows = process.env.BESTMOVE_PROBES ? JSON.parse(readFileSync(process.env.BESTMOVE_PROBES)).rows : [];
const namedProbes = probeRows.map(row => {
  const group = supplied.find(group => group.name === row.name);
  const [meta] = group.inputs[row.ply - 1];
  assert.equal(row.fen, meta.move.before);
  const field = row.compared ?? row.field;
  const entry = rateLedger(meta, field, undefined, true, !row.compared);
  return { game: group.name, ply: row.ply, move: meta.move.san, grade: entry.label,
    best: entry.best.score, played: entry.played.score, critical: entry.critical };
});
console.log(JSON.stringify({ ledgerMethod, namedProbes, searches: scoreSets.map(({ rows, ...info }) => ({ ...info, rows: rows.length })),
  historical: compare([...frozen, ...outside]), freshSupplied: compare(supplied),
  freshHeldOut: compare(holdout), coaching: supplied.map(coaching) }, null, 2));
