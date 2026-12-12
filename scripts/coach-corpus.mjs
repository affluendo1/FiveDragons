import { readFileSync, readdirSync } from 'node:fs';
import { River } from '../pavilion/hand.js';
import { finalReview } from '../pavilion/review-results.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, import.meta.url));
export const files = [
  'tests/fixtures/analysis-benchmark.pgn', 'tests/fixtures/analysis-stress.pgn', 'tests/fixtures/intelligence/nd3.pgn',
  ...readdirSync(new URL('tests/fixtures/analysis-cases', root)).filter(file => file.endsWith('.pgn'))
    .map(file => 'tests/fixtures/analysis-cases/' + file),
];

export function replay(file, measured) {
  const river = River.fromPGN(read('../' + file).toString());
  let raw = file.endsWith('analysis-benchmark.pgn') && measured ? measured.moves : [];
  if (file.endsWith('nd3.pgn')) {
    raw = river.tiles.map((move, i) => ({ label: 'Good', index: i + 1, move: move.san, color: move.color }));
    // Frozen Phase 1 research comparison. The confirmed combination comes from the actual PGN.
    raw[21] = { ...raw[21], pointLoss: .05,
      played: { depth: 18, score: { type: 'cp', value: 344 }, pv: ['f2d3', 'f1d3', 'c5g1'] },
      best: { depth: 18, score: { type: 'cp', value: 417 }, pv: ['f2g4', 'h3g4', 'c5g1'] } };
  }
  const entries = finalReview(raw, river.headers, river.tiles).entries;
  return {river, entries};
}
