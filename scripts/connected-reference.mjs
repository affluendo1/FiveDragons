// Deterministic independent Full NNUE analysis for the six diagnostic decisions.
// JSON on stdout. Reuse baseline script for the historical grade corpus.
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { hash32 } from '../pavilion/coach-timeline.js';
import { readJade } from '../pavilion/jade.js';

const engine = 'node_modules/stockfish/src/stockfish-18-single.js';
const hashes = Object.fromEntries([engine, engine.replace(/\.js$/, '.wasm')].map(file =>
  [file, createHash('sha256').update(readFileSync(file)).digest('hex')]));
assert.deepEqual(Object.values(hashes), [
  '0c745dded6825d54a925095aa2698b38d95895b02e4c3560e9dc4e2af36163af',
  'f611ac05ddb248fe975a4f180ac9fec7f7fb650f8f17f5fe4230fcc0fe6419c7',
], 'Reference engine assets changed');
const baseline = readFileSync('tests/fixtures/connected-coach/comparative.pgn', 'utf8');
const game = new Chess();
game.loadPgn(baseline, { strict: true });
const moves = game.history({ verbose: true });
assert.equal(moves.length, 40);
const worker = spawn(process.execPath, [engine], { stdio: ['pipe', 'pipe', 'inherit'] });
const stream = createInterface({ input: worker.stdout })[Symbol.asyncIterator]();
const amendments = process.argv.includes('--amendments');
const watchdog = setTimeout(() => worker.kill(), amendments ? 900000 : 180000);

async function request(commands, until, collect) {
  worker.stdin.write(commands.join('\n') + '\n');
  while (true) {
    const next = await stream.next();
    if (next.done) throw new Error('Reference engine stopped');
    if (next.value.startsWith(until)) return;
    collect?.(next.value);
  }
}

async function search(position, limit, count, roots) {
  await request(['ucinewgame', 'setoption name Clear Hash', 'setoption name MultiPV value ' + count, 'isready'], 'readyok');
  const iterations = new Map();
  let lower = 0, upper = 0;
  await request([position, 'go ' + limit + (roots ? ' searchmoves ' + roots.join(' ') : '')], 'bestmove', line => {
    if (line.startsWith('info ')) {
      if (/\blowerbound\b/.test(line)) lower++;
      if (/\bupperbound\b/.test(line)) upper++;
    }
    const row = readJade(line);
    if (!row || row.rank < 1 || row.rank > count) return;
    if (!iterations.has(row.depth)) iterations.set(row.depth, new Map());
    iterations.get(row.depth).set(row.rank, row);
  });
  const round = [...iterations.entries()].sort((a, b) => b[0] - a[0]).find(([, lines]) => lines.size === count);
  assert.ok(round, 'Reference engine did not reach a complete iteration');
  if (limit.startsWith('depth ')) assert.equal(round[0], Number(limit.split(' ')[1]));
  return { roots: roots ?? null, boundLines: { lower, upper },
    lines: [...round[1].values()].sort((a, b) => a.rank - b.rank) };
}

try {
  let engineId;
  await request(['uci'], 'uciok', line => {
    if (line.startsWith('id name ')) engineId = line.slice(8);
  });
  await request(['setoption name Threads value 1', 'setoption name Hash value 32',
    'setoption name UCI_ShowWDL value true', 'isready'], 'readyok');
  const rows = [];
  const cases = amendments ? JSON.parse(readFileSync('tests/fixtures/connected-coach/amendment-probes.json')) :
    [27, 28, 34, 35, 36, 37].map(ply => ({ ply }));
  for (const probe of cases) {
    const { ply } = probe;
    let sequence = moves;
    if (probe.game) {
      const board = new Chess();
      board.loadPgn(readFileSync('tests/fixtures/' + probe.game + '.pgn', 'utf8'));
      sequence = board.history({ verbose: true });
    } else if (probe.root) sequence = [new Chess(probe.root).move(probe.move)];
    const move = sequence[(ply ?? 1) - 1];
    const root = sequence[0].before;
    const prefixMoves = sequence.slice(0, (ply ?? 1) - 1).map(tile => tile.lan);
    const path = prefixMoves.join(' ');
    const prefix = hash32(path).toString(16);
    const position = 'position fen ' + root + (path ? ' moves ' + path : '');
    for (const limit of amendments ? ['depth 18', 'nodes 1500000'] : ['depth 18', 'nodes 500000', 'nodes 1500000']) {
      const unrestricted = await search(position, limit, 3);
      const preferred = unrestricted.lines[0].pv[0];
      const compared = unrestricted.lines.some(row => row.pv[0] === move.lan) ? unrestricted
        : await search(position, limit, 2, [preferred, move.lan]);
      // The restricted comparison reports its achieved depth separately.
      rows.push({ ...(amendments && { name: probe.game ?? probe.name }), ply, move: move.san, perspective: move.color, fen: move.before, root, prefix, prefixMoves, limit, unrestricted, compared });
    }
  }
  console.log(JSON.stringify({ engineId, hashes, threads: 1, hashMB: 32, rows }, null, 2));
} finally {
  clearTimeout(watchdog);
  worker.kill();
}
