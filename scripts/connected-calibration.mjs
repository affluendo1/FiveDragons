// Compare trial rules on the frozen Phase 6.2 corpus and the independent reference.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { rateLedger } from '../pavilion/ledger-pass.js';
import { reliable } from '../pavilion/decision-proof.js';
import { expectedScore } from '../pavilion/fortune.js';
import { review, names } from './phase62-games.mjs';
import { candidateLabel, quietFork } from './connected-candidate.mjs';
import { coherentJadeRound } from '../pavilion/jade.js';
import { hash32 } from '../pavilion/coach-timeline.js';

function decisions(games, scores) {
  return games.flatMap(name => {
    const { entries, inputs } = review(name, false, undefined, undefined, scores);
    if (scores && !entries.every((_, index) => inputs[index])) throw Error('Incomplete holdout scores for ' + name);
    return entries.map((entry, index) => ({ name, entry, meta: inputs[index]?.[0], field: inputs[index]?.[1] }));
  });
}

const [referencePath, flag, holdoutPath] = process.argv.slice(2);
if (flag && (flag !== '--holdout' || !holdoutPath)) throw Error('Usage: node scripts/connected-calibration.mjs reference.json [--holdout holdout.json]');
const frozen = decisions(names);
const reference = referencePath && JSON.parse(readFileSync(referencePath, 'utf8'));
const holdoutScores = holdoutPath ? JSON.parse(readFileSync(holdoutPath, 'utf8')).rows : null;
const holdoutGames = holdoutScores && [...new Set(holdoutScores.map(row => row.name))];
if (holdoutGames?.some(name => names.includes(name))) throw Error('The classification holdout shares a frozen game');
const holdout = holdoutGames ? decisions(holdoutGames, holdoutScores) : [];
if (holdoutScores && holdout.length !== holdoutScores.length) throw Error('Unexpected or duplicate holdout results');
const comparative = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
const probes = (reference?.rows ?? []).map(row => {
  const move = comparative.tiles[row.ply - 1];
  const prefix = comparative.tiles.slice(0, row.ply - 1).map(tile => tile.lan);
  assert.ok(move?.before === row.fen && move.san === row.move && move.color === row.perspective && row.root === comparative.root,
    'Reference root or mover differs at ply ' + row.ply);
  assert.deepEqual(row.prefixMoves, prefix, 'Reference path differs at ply ' + row.ply);
  assert.equal(row.prefix, hash32(prefix.join(' ')).toString(16));
  const meta = { move, index: row.ply, legalMoves: new Chess(move.before).moves().length,
    rating: Number(comparative.headers[move.color === 'w' ? 'WhiteElo' : 'BlackElo']) };
  const field = row.compared.lines;
  assert.ok(coherentJadeRound(row.unrestricted.lines, 3) &&
    coherentJadeRound(field, row.compared.roots ? 2 : 3, row.compared.roots) && field.some(line => line.pv[0] === move.lan));
  return { name: row.limit, entry: rateLedger(meta, field, undefined, true, !row.compared.roots), meta, field };
});
const trials = [];
for (const viable of [.08, .12, .16]) for (const separation of [125, 175, 225]) {
  const apply = rows => rows.flatMap(({ name, entry, meta, field }) => {
    const next = candidateLabel(entry, meta, field, { separation, viable });
    return next.label !== entry.label ? [{ name, ply: entry.index, move: entry.move, from: entry.label, ...next }] : [];
  });
  trials.push({ viable, separation, frozen: apply(frozen), comparative: apply(probes), ...(holdoutScores && { holdout: apply(holdout) }) });
}
// Build the blinded-adjudication queue from identical, comparable scores.
const bestQueue = frozen.flatMap(({ name, entry, meta, field }) => {
  if (entry.label !== 'Best' || entry.exact || entry.terminal || entry.provisional ||
      entry.constrained !== false || !entry.matched || !meta || !field) return [];
  const [first, second] = field;
  if (!reliable(first, 14) || !reliable(second, 14) || first.rank !== 1 || second.rank !== 2 ||
      first.depth !== second.depth || first.pv[0] !== meta.move.lan ||
      second.pv[0] === meta.move.lan || first.score.type !== 'cp' || second.score.type !== 'cp') return [];
  return [{
    name, ply: entry.index, move: meta.move.san, mover: meta.move.color, depth: first.depth,
    separationCP: first.score.value - second.score.value,
    separationExpected: expectedScore(first.score, meta.rating) - expectedScore(second.score, meta.rating),
    first: first.pv, second: second.pv,
  }];
}).sort((a, b) => b.separationExpected - a.separationExpected || b.separationCP - a.separationCP);
const qd6 = probes.find(({ entry, name }) => entry.index === 28 && name === 'depth 18');
console.log(JSON.stringify({ frozen: frozen.length, reference: probes.length, ...(holdoutScores && { holdout: holdout.length, holdoutGames }), trials,
  adjudication: { comparableBest: bestQueue.length, topByExpectedScore: bestQueue.slice(0, 20),
    scope: 'Selection for human assessment. Rank separation supplies no tactical or instructional label.' },
  quietFork: qd6 ? quietFork(qd6.meta.move.before, qd6.field[0].pv[0]) : null }, null, 2));
