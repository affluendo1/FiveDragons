import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { readJade } from '../pavilion/jade.js';
import { displayFortune } from '../pavilion/fortune.js';
import { River, tileCode } from '../pavilion/hand.js';

const pgn = await readFile('tests/fixtures/analysis-benchmark.pgn', 'utf8');
const output = process.argv[2] ?? '/tmp/bestmove-reference.json';
const game = River.fromPGN(pgn);
const results = {};

for (const build of ['stockfish-18-lite-single.js', 'stockfish-18.js']) {
  const engine = spawn(process.execPath, [resolve('node_modules/stockfish/src', build)], { stdio: ['pipe', 'pipe', 'inherit'] });
  const stream = createInterface({ input: engine.stdout })[Symbol.asyncIterator]();
  const send = line => engine.stdin.write(line + '\n');
  const read = async (predicate, consume = () => {}) => {
    while (true) {
      const line = await stream.next();
      if (line.done) throw new Error('Stockfish ended early.');
      if (predicate(line.value)) return line.value;
      consume(line.value);
    }
  };
  const ready = async () => { send('isready'); await read(line => line === 'readyok'); };
  try {
    let id;
    send('uci');
    await read(line => line === 'uciok', line => { if (line.startsWith('id name ')) id = line.slice(8); });
    send('setoption name Threads value 1');
    send('setoption name Hash value 32');
    send('setoption name UCI_ShowWDL value true');
    const samples = [];
    for (const ply of [12, 14, 43, 48]) {
      const target = game.tiles[ply - 1];
      const position = game.position(ply);
      for (const pvCount of [1, 3]) {
        send('setoption name MultiPV value ' + pvCount);
        for (const depth of [10, 14, 18, 22]) {
          send('ucinewgame');
          await ready();
          send('position fen ' + game.root + ' moves ' + game.tiles.slice(0, ply).map(tileCode).join(' '));
          const start = performance.now();
          const rounds = new Map();
          send('go depth ' + depth + ' movetime 3500');
          const best = await read(line => line.startsWith('bestmove '), raw => {
            const line = readJade(raw);
            if (!line) return;
            if (!rounds.has(line.depth)) rounds.set(line.depth, new Map());
            rounds.get(line.depth).set(line.rank, { ...line, raw });
          });
          const reached = [...rounds.keys()].filter(at => rounds.get(at).size === pvCount).sort((a, b) => b - a)[0];
          const lines = reached ? [...rounds.get(reached).values()].sort((a, b) => a.rank - b.rank).map(line => ({
            ...line, white: displayFortune(line.score, position.fen.split(' ')[1] === 'w' ? 1 : -1),
          })) : [];
          samples.push({ ply, move: target.san, fen: position.fen, pvCount, depth, reached, best, lines,
            durationMs: Math.round(performance.now() - start) });
        }
      }
    }
    results[build] = { id, threads: 1, hash: 32, timeLimitMs: 3500, samples };
    await writeFile(output, JSON.stringify(results, null, 2) + '\n');
    console.log(build, samples.length, 'searches');
  } finally {
    send('quit');
    engine.kill();
  }
}
