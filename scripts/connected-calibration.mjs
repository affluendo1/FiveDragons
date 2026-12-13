// Compare trial rules on the frozen Phase 6.2 corpus and the independent reference.
import { readFileSync } from 'node:fs';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { rateLedger } from '../pavilion/ledger-pass.js';
import { reliable } from '../pavilion/decision-proof.js';
import { expectedScore } from '../pavilion/fortune.js';
import { review, names } from './phase62-games.mjs';
import { candidateLabel, quietFork } from './connected-candidate.mjs';

const frozen = names.flatMap(name => {
  const { entries, inputs } = review(name, false);
  return entries.map((entry, index) => ({ name, entry, meta: inputs[index]?.[0], field: inputs[index]?.[1] }));
});
const reference = process.argv[2] && JSON.parse(readFileSync(process.argv[2], 'utf8'));
const comparative = River.fromPGN(readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8'));
const probes = (reference?.rows ?? []).map(row => {
  const move = comparative.tiles[row.ply - 1];
  const meta = { move, index: row.ply, legalMoves: new Chess(move.before).moves().length,
    rating: Number(comparative.headers[move.color === 'w' ? 'WhiteElo' : 'BlackElo']) };
  const field = row.compared.lines;
  return { name: row.limit, entry: rateLedger(meta, field, undefined, true, !row.compared.roots), meta, field };
});
const trials = [];
for (const viable of [.08, .12, .16]) for (const separation of [125, 175, 225]) {
  const apply = rows => rows.flatMap(({ name, entry, meta, field }) => {
    const next = candidateLabel(entry, meta, field, { separation, viable });
    return next.label !== entry.label ? [{ name, ply: entry.index, move: entry.move, from: entry.label, ...next }] : [];
  });
  trials.push({ viable, separation, frozen: apply(frozen), comparative: apply(probes) });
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
console.log(JSON.stringify({ frozen: frozen.length, reference: probes.length, trials,
  adjudication: { comparableBest: bestQueue.length, topByExpectedScore: bestQueue.slice(0, 20),
    scope: 'Selection for human assessment. Rank separation supplies no tactical or instructional label.' },
  quietFork: qd6 ? quietFork(qd6.meta.move.before, qd6.field[0].pv[0]) : null }, null, 2));
