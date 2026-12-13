const stopError = () => new DOMException('Position changed', 'AbortError');

export function readJade(line) {
  if (!line.startsWith('info ') || /\b(?:lowerbound|upperbound)\b/.test(line)) return null;
  const depth = /\bdepth (\d+)/.exec(line)?.[1];
  const score = /\bscore (cp|mate) (-?\d+)/.exec(line);
  const pv = /\bpv ((?:[a-h][1-8][a-h][1-8][qrbn]?(?: |$))+)/.exec(line)?.[1];
  if (!depth || !score || !pv) return null;
  const wdl = /\bwdl (\d+) (\d+) (\d+)/.exec(line)?.slice(1).map(Number);
  const nodes = Number(/\bnodes (\d+)/.exec(line)?.[1]);
  return {
    depth: Number(depth),
    rank: Number(/\bmultipv (\d+)/.exec(line)?.[1] ?? 1),
    score: { type: score[1], value: Number(score[2]), ...(wdl?.reduce((a, b) => a + b, 0) === 1000 ? { wdl } : {}) },
    ...(Number.isFinite(nodes) ? { nodes } : {}),
    pv: pv.trim().split(' '),
  };
}

export function coherentJadeRound(lines, count, roots) {
  return lines?.length === count && new Set(lines.map(line => line.pv?.[0])).size === count &&
    lines.every((line, index) => line.rank === index + 1 && Number.isInteger(line.depth) && line.depth === lines[0].depth &&
      line.pv?.[0] && (!roots?.length || roots.includes(line.pv[0])) && !line.bound && !line.score?.bound &&
      ['cp', 'mate'].includes(line.score?.type) && Number.isFinite(line.score.value));
}

export class Jade {
  constructor(url, createWorker = source => new Worker(source), startupTime = 20000) {
    this.waiters = new Map();
    this.worker = createWorker(url);
    this.worker.addEventListener('message', event => this.read(event.data));
    this.worker.addEventListener('error', () => this.fail(new Error('The browser could not start Stockfish.')));
    this.ready = this.handshake('uci', 'uciok', startupTime).then(() => {
      this.worker.postMessage('setoption name UCI_ShowWDL value true');
    });
    this.ready.catch(() => {});
    this.hash = 16;
    this.multi = 1;
    this.threads = 1;
  }

  handshake(command, reply, time = 20000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => this.fail(new Error('Stockfish did not respond in time.')), time);
      this.waiters.set(reply, {
        resolve: () => { clearTimeout(timer); resolve(); },
        reject: error => { clearTimeout(timer); reject(error); },
      });
      this.worker.postMessage(command);
    });
  }

  read(payload) {
    if (typeof payload !== 'string') return;
    for (const line of payload.split(/\r?\n/)) {
      if (line.startsWith('id name ')) this.engineName = line.slice(8).trim();
      const waiter = this.waiters.get(line);
      if (waiter) {
        this.waiters.delete(line);
        waiter.resolve();
      } else if (this.searching) {
        this.searching.read(line);
      }
    }
  }

  fail(error) {
    if (this.failed) return;
    this.failed = error;
    this.worker.terminate();
    for (const waiter of this.waiters.values()) waiter.reject(error);
    this.waiters.clear();
    this.searching?.finish(error);
  }

  async search({ position, count, depth, time, hash, signal, roots, progress, inspect, threads = 1 }) {
    await this.ready;
    if (this.failed) throw this.failed;
    if (signal.aborted) throw stopError();

    if (this.threads !== threads) this.worker.postMessage('setoption name Threads value ' + threads);
    if (this.hash !== hash) this.worker.postMessage('setoption name Hash value ' + hash);
    if (this.multi !== count) this.worker.postMessage('setoption name MultiPV value ' + count);
    this.hash = hash;
    this.multi = count;
    this.threads = threads;
    await this.handshake('isready', 'readyok');
    if (signal.aborted) throw stopError();

    return new Promise((resolve, reject) => {
      let latest = [];
      let coherent = [];
      let pending = [];
      let deadline;
      let watchdog;
      let stopping = false;
      let bestMove;
      const measured = inspect && { started: performance.now(), boundLines: { lower: 0, upper: 0 } };
      const stop = () => {
        if (stopping) return;
        stopping = true;
        this.worker.postMessage('stop');
        watchdog = setTimeout(() => this.fail(new Error('Stockfish search could not be stopped.')), 4500);
      };

      this.searching = {
        read: line => {
          if (line.startsWith('bestmove ')) {
            if (measured) bestMove = line.split(' ')[1];
            this.searching.finish();
            return;
          }
          if (signal.aborted) return;
          if (measured && line.startsWith('info ')) {
            if (/\blowerbound\b/.test(line)) measured.boundLines.lower++;
            if (/\bupperbound\b/.test(line)) measured.boundLines.upper++;
          }
          const entry = readJade(line);
          if (!entry) {
            if (line.startsWith('info ') && /\bscore\b/.test(line)) pending = [];
            return;
          }
          if (entry.rank < 1 || entry.rank > count || roots?.length && !roots.includes(entry.pv[0])) return;
          // Start a new ordered iteration at rank 1. An incomplete, duplicate
          // or restarted iteration cannot inherit other ranks at that depth.
          if (entry.rank === 1) pending = [entry];
          else if (pending[0]?.depth === entry.depth && entry.rank === pending.length + 1 &&
              !pending.some(row => row.pv[0] === entry.pv[0])) pending.push(entry);
          else { pending = []; return; }
          if (pending.length === count && (!coherent.length || coherent[0].depth <= entry.depth)) {
            coherent = pending;
            latest = coherent;
            progress?.(coherent);
          } else if (entry.rank === 1 && !coherent.length && (!latest.length || latest[0].depth <= entry.depth)) {
            latest = [entry];
            progress?.(latest);
          }
        },
        finish: error => {
          clearTimeout(deadline);
          clearTimeout(watchdog);
          signal.removeEventListener('abort', stop);
          this.searching = null;
          if (measured) inspect({
            id: this.engineName, elapsedMs: performance.now() - measured.started,
            boundLines: measured.boundLines, coherent: coherent.length === count,
            bestMove, stop: signal.aborted ? 'cancelled' : error ? 'error' : stopping ? 'deadline' : 'bestmove',
          });
          if (error || signal.aborted) reject(error ?? stopError());
          else resolve(coherent.length ? coherent : latest);
        },
      };

      signal.addEventListener('abort', stop, { once: true });
      this.worker.postMessage('position fen ' + position.root + (position.tiles.length ? ' moves ' + position.tiles.join(' ') : ''));
      this.worker.postMessage('go depth ' + depth + ' movetime ' + Math.max(1, Math.round(time)) +
        (roots?.length ? ' searchmoves ' + roots.join(' ') : ''));
      deadline = setTimeout(stop, time + 200);
    });
  }
}
