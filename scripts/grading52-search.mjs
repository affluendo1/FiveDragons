// Generate comparable single-thread searches from completed-game PGNs.
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { Chess } from 'chess.js';
import { River } from '../pavilion/hand.js';
import { readJade, coherentJadeRound } from '../pavilion/jade.js';

const [depthArg, output, ...paths] = process.argv.slice(2);
const depth = Number(depthArg);
if (!output || !paths.length || !Number.isInteger(depth) || depth < 12 || depth > 20)
  throw Error('Usage: grading52-search.mjs DEPTH OUTPUT.json NAME=game.pgn ...');
const engines = {
  '18-lite': 'node_modules/stockfish/src/stockfish-18-lite-single.js',
  '19-full': 'node_modules/stockfish-next/bin/stockfish-19-single.js',
};
const engineProfile = process.env.BESTMOVE_SEARCH_ENGINE ?? '18-lite';
if (!Object.hasOwn(engines, engineProfile)) throw Error('Unknown search engine profile');
const worker = spawn(process.execPath, [engines[engineProfile]],
  { stdio: ['pipe', 'pipe', 'inherit'] });
const stream = createInterface({ input: worker.stdout })[Symbol.asyncIterator]();
async function run(commands, end, inspect) {
  worker.stdin.write(commands.join('\n') + '\n');
  for (;;) {
    const { done, value } = await stream.next();
    if (done) throw Error('Engine stopped');
    if (value.startsWith(end)) return;
    inspect?.(value);
  }
}
async function search(position, width, roots) {
  await run(['ucinewgame', 'setoption name Clear Hash', 'setoption name MultiPV value ' + width, 'isready'], 'readyok');
  const lines = [];
  await run([position, 'go depth ' + depth + (roots ? ' searchmoves ' + roots.join(' ') : '')], 'bestmove', value => {
    const line = readJade(value);
    if (line?.depth === depth) lines.push(line);
  });
  const field = lines.slice(-width);
  if (!coherentJadeRound(field, width, roots)) throw Error('Incomplete comparison');
  return field;
}
try {
  let engine;
  await run(['uci'], 'uciok', value => { if (value.startsWith('id name ')) engine = value.slice(8); });
  await run(['setoption name Threads value 1', 'setoption name Hash value 32',
    'setoption name UCI_ShowWDL value true', 'isready'], 'readyok');
  const rows = [];
  for (const arg of paths) {
    const split = arg.indexOf('=');
    const [name, positions] = arg.slice(0, split).split(':');
    const selected = positions?.split(',').map(Number);
    const game = River.fromPGN(readFileSync(arg.slice(split + 1), 'utf8'));
    for (const [index, move] of game.tiles.entries()) {
      if (selected && !selected.includes(index + 1)) continue;
      const prefix = game.tiles.slice(0, index).map(tile => tile.lan);
      const position = 'position fen ' + game.root + (prefix.length ? ' moves ' + prefix.join(' ') : '');
      const field = await search(position, Math.min(3, new Chess(move.before).moves().length));
      const compared = field.some(line => line.pv[0] === move.lan) ? null :
        await search(position, 2, [field[0].pv[0], move.lan]);
      rows.push({ name, ply: index + 1, root: game.root, prefix, fen: move.before, field, compared });
      writeFileSync(output, JSON.stringify({ engine, engineProfile, depth, threads: 1, hashMB: 32, rows }) + '\n');
    }
    console.error(name + ' · analysed ' + (selected?.length ?? game.tiles.length) + ' half-moves');
  }
} finally {
  worker.kill();
}
