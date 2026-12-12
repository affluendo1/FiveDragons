import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, basename } from 'node:path';
import { createServer } from 'vite';

const [target = '.', output = '/tmp/bestmove-ledger.json', selection = 'both', mode = 'auto'] = process.argv.slice(2);
const workspace = resolve(target);
const pgn = await readFile(process.env.BESTMOVE_PGN ?? 'tests/fixtures/analysis-benchmark.pgn', 'utf8');
const server = await createServer({ root: workspace, server: { middlewareMode: true, watch: null }, logLevel: 'error' });
const workers = new Set();
let telemetry;

class CommandWorker extends EventTarget {
  constructor(url) {
    super();
    this.build = basename(url);
    const packagePath = this.build.startsWith('stockfish-19') ? 'stockfish-next/bin' : 'stockfish/src';
    this.child = spawn(process.execPath, [resolve(workspace, 'node_modules', packagePath, this.build)], {
      stdio: ['pipe', 'pipe', 'inherit'],
    });
    workers.add(this);
    this.child.stdin.on('error', () => this.dispatchEvent(new Event('error')));
    this.child.once('exit', () => { if (workers.delete(this)) this.dispatchEvent(new Event('error')); });
    createInterface({ input: this.child.stdout }).on('line', line => {
      if (line === 'uciok') telemetry.startupMs.push(performance.now() - this.start);
      if (line.startsWith('id name')) telemetry.ids.add(line.slice(8));
      if (line.startsWith('option name EvalFile')) telemetry.networks.add(line);
      if (line.startsWith('info string') && /NNUE|network/i.test(line)) telemetry.networks.add(line);
      if (this.run && line.startsWith('info ')) {
        const nodes = /\bnodes (\d+)/.exec(line);
        const depth = /\bdepth (\d+)/.exec(line);
        if (nodes) this.run.nodes = Math.max(this.run.nodes, +nodes[1]);
        if (depth) this.run.depth = Math.max(this.run.depth, +depth[1]);
      }
      if (this.run && line.startsWith('bestmove ')) {
        this.run.ms = performance.now() - this.run.start;
        this.run = null;
      }
      this.dispatchEvent(new MessageEvent('message', { data: line }));
    });
    this.start = performance.now();
  }
  postMessage(command) {
    if (command.startsWith('go ')) {
      this.run = { start: performance.now(), build: this.build, command, depth: 0, nodes: 0 };
      telemetry.searches.push(this.run);
    }
    if (command.startsWith('setoption ')) telemetry.settings.add(command);
    this.child.stdin.write(command + '\n');
  }
  terminate() {
    workers.delete(this);
    this.child.kill();
  }
}

const snapshot = () => ({ startupMs: [], ids: new Set(), networks: new Set(), settings: new Set(), searches: [] });
const marks = [1, 2, 12, 13, 14, 15, 26, 27, 29, 30, 31, 33, 37, 39, 40, 43, 44, 45, 48, 49, 51, 56, 57, 64, 67, 80, 82, 108, 109, 128, 148];
globalThis.Worker = CommandWorker;
globalThis.crossOriginIsolated = true;
Object.defineProperty(globalThis, 'navigator', { value: { hardwareConcurrency: Number(process.env.BESTMOVE_CPUS ?? 8), deviceMemory: Number(process.env.BESTMOVE_RAM ?? 8) }, configurable: true });
const results = {};
try {
  const { FourWinds } = await server.ssrLoadModule('/pavilion/four-winds.js');
  const { River } = await server.ssrLoadModule('/pavilion/hand.js');
  const { openPavilion } = await server.ssrLoadModule('/pavilion/pavilion.js');
  const { ledgerAccuracy, ledgerPerformance, gradeReason } = await server.ssrLoadModule('/pavilion/ledger.js');
  let game = River.fromPGN(pgn);
  const length = Number(process.env.BESTMOVE_PLIES);
  if (Number.isInteger(length) && length > 0 && length < game.tiles.length) {
    const truncated = new River(game.root, [], { ...game.headers, Result: '*' });
    for (const move of game.tiles.slice(0, length)) truncated.play(move.lan);
    game = truncated;
  }
  for (const engine of (selection === 'both' ? ['standard', 'full'] : [selection])) {
    globalThis.location = new URL('https://localhost/' + (engine === 'full' ? '?review-engine=full' : ''));
    const winds = new FourWinds(() => {});
    const config = { ...openPavilion(), mode, reviewMode: mode,
      ...(engine.startsWith('19-') ? { reviewEngine: engine } : {}) };
    telemetry = snapshot();
    let phaseAt;
    let finaliseAt;
    const start = performance.now();
    const run = () => new Promise((done, fail) => winds.review(game, config, report => {
      if (report.phase === 'verify' && phaseAt === undefined) phaseAt = performance.now() - start;
      if (report.phase === 'finalising' && finaliseAt === undefined) finaliseAt = performance.now() - start;
      if (report.done) report.error ? fail(new Error(report.error)) : done(report);
    }));
    const report = await run();
    const durationMs = performance.now() - start;
    const original = telemetry;
    let coaching;
    if (['phase5','release'].includes(process.env.BESTMOVE_COACH)) {
      const { stage, resolverFor } = await import(process.env.BESTMOVE_COACH==='release'?
        './phase62-release.mjs':'./phase5-candidate.mjs');
      const { planCoachReview, coachSummary } = await server.ssrLoadModule('/pavilion/coach-dialogue.js');
      const { loadOpenings } = await server.ssrLoadModule('/pavilion/openings.js');
      await loadOpenings(JSON.parse(await readFile(resolve(workspace,'public/openings.json'))));
      const resolver = resolverFor(stage());
      const initialSearches = original.searches.length;
      const runCoach = active => {
        const before = performance.now();
        const plan = planCoachReview(report.entries, game.tiles, game.headers,'both','analytical',()=>{},active);
        const summary = coachSummary(report.entries,game.headers,game.tiles,'analytical',active);
        return {ms:performance.now()-before,staged:plan.messages.filter(m=>m.components).length,summary:summary?.id};
      };
      coaching = {legacy:runCoach(undefined),testOnly:runCoach(resolver),additionalSearches:original.searches.length-initialSearches};
      if (coaching.additionalSearches) throw Error('Language started a search');
    }
    telemetry = snapshot();
    const warmStart = performance.now();
    await run();
    const cachedMs = performance.now() - warmStart;
    const bySide = ['w', 'b'].map((color, slot) => {
      const entries = report.entries.filter(entry => entry.color === color);
      const ratings = [Number(game.headers.WhiteElo), Number(game.headers.BlackElo)];
      if (report.sides) return report.sides[slot];
      return { accuracy: ledgerAccuracy(entries), competitive: ledgerAccuracy(entries, true), elo: ledgerPerformance(entries, ratings[1 - slot]), counts: Object.fromEntries(
        [...new Set(entries.map(entry => entry.label))].sort().map(label => [label, entries.filter(entry => entry.label === label).length])),
      };
    });
    const selected = report.entries.filter(entry => marks.includes(entry.index)).map(entry => ({
      ...entry, fen: game.tiles[entry.index - 1].before,
      explanation: gradeReason(entry, game.tiles[entry.index - 1]),
    }));
    results[engine] = { coaching, engine: report.engine, mode, plies: game.tiles.length, quickMs: phaseAt, durationMs, cachedMs,
      cachedSearches: telemetry.searches.length, verified: report.verified, bySide, selected,
      searchCount: original.searches.length, totalNodes: original.searches.reduce((sum, job) => sum + job.nodes, 0),
      averageDepth: original.searches.reduce((sum, job) => sum + job.depth, 0) / Math.max(1, original.searches.length),
      startupMs: original.startupMs, ids: [...original.ids], networks: [...original.networks], settings: [...original.settings],
      searches: original.searches,
      phase: report.phase, versions: report.versions, highlights: report.highlights,
      finaliseMs: finaliseAt === undefined ? null : durationMs - finaliseAt,
      moves: report.entries.map(({ index, move, color, best, played, label, pointLoss, conversionLoss, opportunity, depth }) =>
        ({ index, move, color, best, played, label, pointLoss, conversionLoss, opportunity, depth })),
      averageSearchMs: original.searches.reduce((sum, search) => sum + (search.ms ?? 0), 0) / Math.max(1, original.searches.length),
    };
    console.log(engine, Math.round(durationMs), original.searches.length, JSON.stringify(bySide));
    for (const worker of workers) worker.terminate();
    await writeFile(output, JSON.stringify(results, null, 2) + '\n');
  }
} finally {
  for (const worker of workers) worker.terminate();
  await server.close();
}
