import { readFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { inspectLine, inspectMove, tacticalEpisodes } from '../pavilion/chess-evidence.js';
import { loadOpenings } from '../pavilion/openings.js';
import { planCoachReview, coachSummary } from '../pavilion/coach-dialogue.js';
import { finalReview } from '../pavilion/review-results.js';
import { isRedundantTemplate } from '../pavilion/coach-wording.js';

const read = path => readFileSync(new URL(path, import.meta.url));
const root = new URL('../', import.meta.url);
const source = JSON.parse(read('../coach-dialogue/dialogue-library-v4.2.json'));
const runtime = JSON.parse(read('../pavilion/coach-lines.json'));
const approvals = new Map(read('../coach-dialogue/approved-variants.txt').toString().split(/\r?\n/)
  .filter(row => row.trim() && !row.startsWith('#')).map(row => {
    const [pool, ...ids] = row.trim().split(/\s+/);
    return [pool, ids];
  }));
const compiled = new Set(Object.values(runtime.pools).flat().map(variant => variant[0]));
const approved = source.scenarios.flatMap(({ id, variants }) => {
  const keys = approvals.get(id) ?? [];
  return variants.filter(variant => keys.includes('*') || keys.includes(variant.id.slice(id.length + 1)));
});
const eligible = new Set();
const observed = new Set();
const called = new Set();
const summaries = new Set();
const perVoice = Object.fromEntries(source.personalities.map(voice => [voice, new Set()]));
const openingBuffer = read('../public/openings.json');
const openings = await loadOpenings(JSON.parse(openingBuffer));
const benchmarkFile = process.argv[2];
const measured = benchmarkFile ? Object.values(JSON.parse(readFileSync(benchmarkFile, 'utf8')))[0] : null;
const files = [
  'tests/fixtures/analysis-benchmark.pgn', 'tests/fixtures/analysis-stress.pgn', 'tests/fixtures/intelligence/nd3.pgn',
  ...readdirSync(new URL('tests/fixtures/analysis-cases', root)).filter(file => file.endsWith('.pgn'))
    .map(file => 'tests/fixtures/analysis-cases/' + file),
];
let rendered = 0;
let redundant = 0;
const redundancyExamples = new Map();
for (const file of files) {
  const river = River.fromPGN(read('../' + file).toString());
  const raw = file.endsWith('analysis-benchmark.pgn') && measured ? measured.moves : [];
  const entries = finalReview(raw, river.headers, river.tiles).entries;
  for (const voice of source.personalities) {
    for (const viewer of ['both', 'w', 'b']) {
      const plan = planCoachReview(entries, river.tiles, river.headers, viewer, voice, event => {
        called.add(event.scenario);
        event.eligible.forEach(variant => eligible.add(variant));
      });
      for (const message of [...plan.messages, ...plan.openingEvents].filter(item => !item.silent)) {
        rendered++;
        if (/\b(?:moves the .* from [a-h][1-8] to [a-h][1-8]|centipawns?|look at the numbers)\b/i.test(message.text)) {
          redundant++;
          if (!redundancyExamples.has(message.id)) redundancyExamples.set(message.id, message.text);
        }
        for (const variant of [message, message.note, ...message.events ?? []].filter(Boolean)) {
          observed.add(variant.id);
          perVoice[voice].add(variant.id);
        }
      }
    }
    const summary = coachSummary(entries, river.headers, river.tiles, voice);
    if (summary) summaries.add(summary.id + '/' + voice);
  }
}

const analyse = River.fromPGN(read('../tests/fixtures/intelligence/nd3.pgn').toString());
const rootMove = analyse.tiles[21];
const candidate = [{ depth: 18, score: { type: 'cp', value: 344 }, pv: ['f2d3', 'f1d3', 'c5g1', 'h2g2', 'g1d4'] }];
const coldTimes = [];
const samples = Math.min(1000, openings.entries.length);
let totalLookup = 0;
for (let i = 0; i < samples; i++) {
  const game = River.fromPGN(openings.entries[i].pgn);
  const start = performance.now();
  openings.identify(game.root, game.tiles);
  totalLookup += performance.now() - start;
  if (i >= 100) continue;
  const searchStart = performance.now();
  tacticalEpisodes(rootMove.before, candidate);
  coldTimes.push(performance.now() - searchStart);
}
coldTimes.sort((a, b) => a - b);
const plannedShapes = new Set(Object.values(runtime.pools).flat().filter(variant => isRedundantTemplate(variant[4], {
  id: variant[0].split('.')[0],
})).map(variant => variant[0]));
const heldOut = JSON.parse(read('../tests/fixtures/intelligence/held-out.json'));
const validation = {};
for (const { fen, san, present, absent } of heldOut) {
  const move = new Chess(fen).move(san);
  const ids = new Set(inspectMove(move).map(item => item.id));
  for (const [expected, motifs] of [[true, present], [false, absent]]) for (const motif of motifs) {
    const count = validation[motif] ??= { truePositive: 0, falsePositive: 0, trueNegative: 0, falseNegative: 0 };
    if (ids.has(motif)) count[expected ? 'truePositive' : 'falsePositive']++;
    else count[expected ? 'falseNegative' : 'trueNegative']++;
  }
}
for (const result of Object.values(validation)) {
  const { truePositive: tp, falsePositive: fp, falseNegative: fn } = result;
  result.precision = (tp + fp) ? tp / (tp + fp) : null;
  result.recall = (tp + fn) ? tp / (tp + fn) : null;
}
const sample = JSON.parse(read('../tests/fixtures/intelligence/puzzle-sample.json'));
const puzzleProbe = sample.samples.map(puzzle => {
  const [setup, ...pv] = puzzle.moves.split(' ');
  const hand = new Chess(puzzle.fen);
  hand.move(setup);
  const episode = inspectLine(hand.fen(), { pv });
  if (episode.continuation.length !== pv.length) throw new Error('Illegal puzzle sample ' + puzzle.id);
  return { id: puzzle.id, themes: puzzle.themes, detected: [...new Set(episode.motifs.map(item => item.id))] };
});
console.log(JSON.stringify({
  openings: { ...openings.totals, bytes: openingBuffer.length, gzipBytes: gzipSync(openingBuffer).length,
    meanColdLookupMs: totalLookup / samples },
  tactical: { p50Ms: coldTimes[Math.floor(coldTimes.length / 2)], p95Ms: coldTimes[Math.floor(coldTimes.length * .95)],
    heldOut: validation, puzzleProbe },
  dialogue: { games: files.length, rendered, authored: source.counts.variants, authoredPools: source.counts.pools,
    approved: approved.length, compiled: compiled.size, approvedButNotCompiled: approved.filter(item => !compiled.has(item.id)).length,
    compiledRedundantCandidates: plannedShapes.size, poolsEvaluated: called.size,
    compiledPoolsNeverEvaluatedInCorpus: Object.keys(runtime.pools).filter(pool => !called.has(pool)),
    eligibleCompiledInCorpus: [...eligible].filter(variant => compiled.has(variant)).length,
    observedCompiledInCorpus: [...observed].filter(variant => compiled.has(variant)).length,
    observedUniqueAll: observed.size, observedByVoice: Object.fromEntries(Object.entries(perVoice).map(([voice, items]) => [voice, items.size])),
    observedSummaryVoicePairs: summaries.size, possibleSummaryVoicePairs: runtime.gameSummaries.length * source.personalities.length,
    suspiciousRendered: redundant, redundancyExamples: [...redundancyExamples.entries()].slice(0, 12) },
  review: measured ? { plies: measured.plies, mode: measured.mode, durationMs: measured.durationMs, searches: measured.searchCount,
    cachedMs: measured.cachedMs } : null,
  processHeapBytes: process.memoryUsage().heapUsed,
}, null, 2));
