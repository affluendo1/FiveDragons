import packageInfo from '../package.json' with { type: 'json' };
import { Chess } from 'chess.js';
import { coherentJadeRound, Jade } from './jade.js';
import { fiveDragons, fortuneLoss, fortuneValue, heavenlyHand, readField } from './fortune.js';
import { handStatus, tileCode } from './hand.js';
import { accuracyMethod, handPhase, ratingMethod } from './ledger.js';
import { ledgerBudget, verificationAllowance, verificationCandidates, verificationMethod, rateLedger, ledgerMethod } from './ledger-pass.js';
import { visibleLines, windBudget } from './pavilion.js';
import { drawDoors, drawWind, windPlans } from './open-wall.js';
import { offerRoots, offeredTile, judgeOffer } from './tile-offers.js';
import { positionFeatures } from './position-evidence.js';
import { FlowerBook } from './flower-book.js';
import { finalReview, entryTactics } from './review-results.js';
import { readReview, saveReview } from './review-cache.js';
import { createPieceHistory } from './piece-history.js';
import { reviewDiagnostics, reviewSearchDetails, reviewDecisionDetails, scoreDetails } from './review-diagnostics.js';
import { fullJadeRequested, jadeThreads } from './jade-review.js';

const jadeUrl = import.meta.env.BASE_URL + 'jade/stockfish-18-lite-single.js';
const fullJadeUrl = import.meta.env.BASE_URL + 'jade/stockfish-18.js';
const nextJade = {
  '19-lite': { file: 'stockfish-19-lite-single.js', name: 'Stockfish 19 Lite' },
  '19-full': { file: 'stockfish-19-single.js', name: 'Stockfish 19 Full' },
};
const flowerRows = import.meta.glob('./flowers/*.json', { eager: true, import: 'default' });
const flowerBook = new FlowerBook(Object.values(flowerRows).flat());

function keep(cache, key, value, limit = 64) {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  if (cache.size > limit) cache.delete(cache.keys().next().value);
}

function immediateTactics(fen, entries, opportunity = heavenlyHand(fen, entries)) {
  const best = entries[0]?.score;
  const discoveries = entries
    .filter(entry => entry.score.type === 'mate' && entry.score.value < 0 && entry.pv.length >= 2 &&
      (best?.type !== 'mate' || best.value >= 0 || fortuneLoss(best, entry.score) >= 36))
    .slice(0, 3)
    .map(entry => ({
      code: entry.pv[0], entry: { ...entry, score: { type: 'mate', value: -entry.score.value },
        pv: entry.pv.slice(1) }, provisional: true,
    }));
  return { opportunity, discoveries, checked: 0, working: true };
}

function reviewConfig(pavilion) {
  const full = fullJadeRequested() && globalThis.crossOriginIsolated && jadeThreads() > 1;
  const next = !full && nextJade[pavilion.reviewEngine];
  const blocked = fullJadeRequested() && !full;
  const engineUrl = full ? fullJadeUrl : next ? import.meta.env.BASE_URL + 'jade/' + next.file : jadeUrl;
  const options = { ...pavilion, mode: pavilion.reviewMode ?? pavilion.mode };
  const depth = Math.max(full ? 16 : 14, Math.min(full || next ? 24 : 22, windBudget(options).depth));
  const budget = ledgerBudget(options);
  const threads = full ? jadeThreads() : 1;
  const hash = full || pavilion.reviewEngine === '19-full' ? Math.max(32, pavilion.hash) : pavilion.hash;
  const engineVersion = packageInfo.dependencies[next ? 'stockfish-next' : 'stockfish'];
  return { full, next, blocked, engineUrl, engineVersion, threads, hash, depth, budget };
}

export function reviewSettingsKey(pavilion) {
  const { full, next, blocked, engineVersion, threads, hash, depth, budget } = reviewConfig(pavilion);
  return JSON.stringify([blocked ? 'unavailable' : full ? '18-full' : next ? pavilion.reviewEngine : '18-lite',
    engineVersion, threads, hash, depth, budget]);
}

export class FourWinds {
  constructor(publish) {
    this.publish = publish;
    this.cache = new Map();
    this.reviewCache = new Map();
    this.reviewDrafts = new Map();
    this.reviewWorkers = new Map();
    this.previewCache = new Map();
    this.variationCache = new Map();
  }

  start(river, pavilion, ended, spectrumDeep = false) {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    const hand = river.hand;
    const latest = river.tiles[river.index - 1];
    const position = river.position();
    const legal = hand.moves({ verbose: true }).map(tileCode);
    const budget = windBudget(pavilion);
    const count = Math.max(visibleLines(pavilion), pavilion.tactics ? 2 : 1);
    const signature = [pavilion.mode, budget.depth, budget.time, count, pavilion.hash, pavilion.tactics].join('/');
    const base = signature + '|' + position.key;
    const key = (spectrumDeep ? 'spectrum|' : '') + base;
    const cached = this.cache.get(key);
    const baseResult = spectrumDeep ? this.cache.get(base) : undefined;
    const preview = this.previewCache.get(key) ?? baseResult ?? (spectrumDeep ? this.previewCache.get(base) : undefined);
    const tacticsHand = pavilion.tactics ? river.replay(river.index) : null;
    const view = {
      status: ended ? 'Complete' : cached ? 'Ready' : preview ? 'Refining' : this.jade ? 'Searching' : 'Starting Stockfish',
      lines: cached?.lines ?? preview?.lines ?? [], spectrum: cached?.spectrum ??
        (spectrumDeep && !ended ? { ...preview?.spectrum, working: true } : preview?.spectrum ?? null),
      tactics: cached?.tactics ?? null,
      offers: cached?.offers ?? null,
      plans: tacticsHand && !ended ? windPlans(tacticsHand) : [],
      draws: tacticsHand ? cached?.draws ?? preview?.draws ?? drawDoors(tacticsHand) : null,
      features: tacticsHand && !ended ? positionFeatures(tacticsHand) : [],
      legalCount: legal.length, ended, error: null, spectrumDeep,
    };

    const update = patch => {
      if (controller.signal.aborted) return;
      Object.assign(view, patch);
      this.publish({ ...view });
    };
    update({});
    if (ended || cached) return;

    const job = async () => {
      if (!this.jade || this.jade.failed) this.jade = new Jade(jadeUrl);
      const search = (where, n, depth, time, options = {}) => this.jade.search({
        position: where, count: n, depth, time, hash: pavilion.hash,
        signal: controller.signal, ...options,
      });

      const retainPreview = () => keep(this.previewCache, key, { lines: view.lines, spectrum: view.spectrum, draws: view.draws });
      const scanSpectrum = async (depth, time) => {
        const legalRoots = new Set(legal);
        const show = entries => {
          if (entries.length !== legal.length || entries[0]?.depth < 2) return;
          const roots = new Set(entries.map(entry => entry.pv[0]));
          if (roots.size !== legal.length || [...roots].some(root => !legalRoots.has(root))) return;
          const existing = view.spectrum;
          if (existing?.source === 'spectrum' && existing.depth >= entries[0].depth) return;
          const patch = { spectrum: { entries: fiveDragons(entries), field: readField(entries), depth: entries[0].depth,
            count: entries.length, source: 'spectrum', working: true } };
          if (pavilion.tactics && entries[0].depth >= 4)
            patch.tactics = immediateTactics(position.fen, entries, view.tactics?.opportunity);
          update(patch);
          retainPreview();
        };
        const breadth = await search(position, legal.length, depth, time, { progress: show });
        show(breadth);
        update({ spectrum: { ...view.spectrum, working: false } });
        retainPreview();
        return breadth;
      };

      let breadth = [];
      if (!cached && !ended) {
        const lanes = Math.min(count, legal.length);
        let scanning = true;
        const updateLines = (lines, status) => {
          const top = view.lines[0];
          if (!lines.length || (top && lines[0].depth < top.depth) || lines.length < view.lines.length) return;
          lines = [...lines].sort((a, b) => fortuneValue(b.score) - fortuneValue(a.score));
          const patch = { status, lines };
          if (view.spectrum?.source !== 'spectrum') {
            patch.spectrum = { entries: fiveDragons(lines), field: readField(lines), depth: lines[0].depth,
              count: lines.length, working: scanning, source: 'lines' };
          }
          if (pavilion.tactics) {
            const quick = immediateTactics(position.fen, lines);
            patch.tactics = { ...quick, discoveries: quick.discoveries.length
              ? quick.discoveries : view.tactics?.discoveries ?? [] };
          }
          update(patch);
          retainPreview();
        };

        if (!preview?.lines?.length) {
          await search(position, lanes, Math.min(11, budget.depth), Math.min(budget.previewTime ?? 160, budget.time), {
            progress: lines => updateLines(lines, 'Refining'),
          });
        }
        // Cover the legal roots before the long Lines search and tactical
        // probes. Stockfish publishes successive complete rounds at one depth.
        breadth = await scanSpectrum(spectrumDeep ? Math.min(16, budget.spectrumDepth + 2) : Math.min(6, budget.spectrumDepth),
          spectrumDeep ? budget.spectrumTime : Math.min(420, budget.spectrumTime));
        scanning = false;

        const lines = baseResult?.lines ?? await search(position, lanes, budget.depth, budget.time, {
          progress: lines => updateLines(lines, 'Refining'),
        });
        updateLines(lines, 'Ready');
        if (!view.lines.length) throw new Error('Stockfish returned no complete search results. Retry the engine.');
        update({ status: 'Ready' });
        if (tacticsHand && !view.draws.current) {
          const routes = [...view.draws.routes, ...drawWind(tacticsHand, view.lines)];
          update({ draws: { ...view.draws, routes } });
          retainPreview();
        }

        if (pavilion.tactics) {
          const offers = { ideas: [], reply: null };
          const probeTime = Math.min(420, budget.tacticTime);
          const existing = offeredTile(position.fen, latest, view.lines);
          if (existing) {
            const code = tileCode(existing.capture);
            const measured = view.lines.find(entry => entry.pv[0] === code && entry.depth >= 10)
              ?? (await search(position, 1, Math.min(14, budget.depth), probeTime, { roots: [code] }))[0];
            offers.reply = judgeOffer(existing, measured);
            update({ offers: { ...offers } });
          }
          for (const offer of offerRoots(position.fen, view.lines)) {
            const code = tileCode(offer.move);
            const [accepted] = await search({ root: position.root, tiles: [...position.tiles, code] },
              1, Math.min(15, budget.depth), probeTime, { roots: [tileCode(offer.capture)] });
            const idea = judgeOffer(offer, accepted);
            if (idea?.kind === 'Sacrifice') offers.ideas.push({ ...idea, pv: [code, ...idea.pv] });
            update({ offers: { ...offers, ideas: [...offers.ideas] } });
          }
        }

        if (tacticsHand && !view.draws.current && !view.draws.routes.some(route => route.forced)) {
          const mainRoots = new Set(view.lines.map(entry => entry.pv[0]));
          const drawCandidates = breadth.filter(entry => entry.depth >= 6 && entry.score.type === 'cp' &&
            Math.abs(entry.score.value) <= 20 && !mainRoots.has(entry.pv[0]));
          if (drawCandidates.length) {
            const routes = [...view.draws.routes, ...drawWind(tacticsHand, drawCandidates.slice(0, 3))];
            update({ draws: { ...view.draws, routes } });
          }
        }
        retainPreview();
      }

      let tactics = null;
      if (pavilion.tactics) {
        const initialThreats = immediateTactics(position.fen, breadth);
        const provisional = initialThreats.discoveries.length ? initialThreats.discoveries : view.tactics?.discoveries ?? [];
        const discoveries = [];
        let opportunity = heavenlyHand(position.fen, view.lines);
        if (opportunity && !opportunity.confirmed) {
          const deeper = await search(position, Math.min(2, legal.length), Math.max(14, budget.depth), budget.tacticTime);
          if (deeper[0]?.depth >= view.lines[0].depth) {
            opportunity = heavenlyHand(position.fen, deeper);
          }
        }
        const [, ...alternatives] = breadth;
        const shortlist = alternatives
          .filter(entry => fortuneLoss(breadth[0].score, entry.score) >= 90)
          .sort((a, b) => fortuneValue(a.score) - fortuneValue(b.score));
        const unique = new Set();
        const urgent = provisional.map(threat => breadth.find(entry => entry.pv[0] === threat.code));
        const candidates = [...urgent, shortlist[0], shortlist.at(-1), shortlist[1]].filter(entry => {
          if (!entry || unique.has(entry.pv[0])) return false;
          unique.add(entry.pv[0]);
          return true;
        }).slice(0, 3);
        update({ tactics: { opportunity, discoveries: provisional, checked: 0, working: true } });
        for (const [index, candidate] of candidates.entries()) {
          const code = candidate.pv[0];
          const replyHand = new Chess(position.fen);
          replyHand.move(code);
          const legalReplies = replyHand.moves().length;
          if (!legalReplies) continue;
          const reply = await search({
            root: position.root, tiles: [...position.tiles, code],
          }, Math.min(2, legalReplies), Math.max(13, budget.depth - 1), budget.tacticTime);
          const special = heavenlyHand(replyHand.fen(), reply);
          const strongest = reply[0];
          if (strongest && strongest.depth >= 6 &&
              (special || (strongest.score.type === 'mate' && strongest.score.value > 0))) {
            discoveries.push({ code, entry: strongest, special });
          }
          const checked = new Set(candidates.slice(0, index + 1).map(entry => entry.pv[0]));
          tactics = { opportunity, discoveries: [...discoveries, ...provisional.filter(entry => !checked.has(entry.code))],
            checked: index + 1, working: true };
          update({ tactics });
        }
        tactics = { opportunity, discoveries, checked: tactics?.checked ?? 0, working: false };
        update({ tactics });
      }
      keep(this.cache, key, { lines: view.lines, spectrum: view.spectrum, tactics, offers: view.offers, draws: view.draws });
    };

    this.queue = (this.queue ?? Promise.resolve()).then(() => {
      if (!controller.signal.aborted) return job();
    }).catch(error => {
      if (!controller.signal.aborted) update({ status: 'Unavailable', error: error.message,
        spectrum: view.spectrum && { ...view.spectrum, working: false } });
    });
  }

  practice(position, roots, signal) {
    const job = (this.queue ?? Promise.resolve()).then(() => {
      if (signal.aborted) return [];
      if (!this.jade || this.jade.failed) this.jade = new Jade(jadeUrl);
      return this.jade.search({ position, count: roots.length, depth: 18, time: 900, hash: 16, signal, roots });
    });
    this.queue = job.catch(() => {});
    return job;
  }

  analyseReviewMove(river, pavilion, signal, original) {
    const move = river.tiles[river.index - 1];
    const position = river.position(river.index - 1);
    const key = JSON.stringify([ledgerMethod, reviewSettingsKey(pavilion), position.key, move.lan]);
    const last = this.variationCache.get(key);
    if (last) return Promise.resolve(last);
    const job = (this.queue ?? Promise.resolve()).then(async () => {
      signal.throwIfAborted();
      const { full, next, blocked, engineUrl, threads, hash, depth, budget } = reviewConfig(pavilion);
      if (blocked) throw new Error('The full engine is unavailable in this session.');
      const before = new Chess(move.before);
      const legalMoves = before.moves().length;
      const outcome = handStatus(river.hand);
      const terminal = outcome.ended ? river.hand.isCheckmate() ? 'mate' : outcome.title.toLowerCase() : null;
      const meta = { move, previous: river.tiles[river.index - 2], index: river.index, phase: handPhase(before), legalMoves, terminal,
        rating: Number(river.headers[move.color === 'w' ? 'WhiteElo' : 'BlackElo']) };
      const finish = (lines, unrestricted, width = lines.length) => {
        const measured = legalMoves > 1 && lines.length < 2 && terminal !== 'mate' ? [] : lines;
        const entry = rateLedger(meta, measured, undefined, true, unrestricted, width);
        const result = { ...entry, tactical: entryTactics(entry, move, [], river.tiles[river.index - 2]) };
        if (result.label !== 'Unrated') keep(this.variationCache, key, result, 48);
        return result;
      };
      if (terminal === 'mate') return finish([], true);
      const workerKey = engineUrl + ':0';
      let worker = full || next ? this.reviewWorkers.get(workerKey) : this.jade;
      if (!worker || worker.failed) {
        worker = new Jade(engineUrl, undefined, full || next ? 90000 : 20000);
        if (full || next) keep(this.reviewWorkers, workerKey, worker, 4);
        else this.jade = worker;
      }
      const safe = line => line?.pv?.length && line.depth >= 10 && !line.bound && !line.score?.bound;
      const read = async (count, roots, time) => {
        const options = await worker.search({ position, count, roots, depth: Math.max(15, depth),
          time, signal, hash, threads });
        signal.throwIfAborted();
        return options.filter(safe).sort((a, b) => a.rank - b.rank);
      };
      const code = tileCode(move);
      const measured = original?.played;
      // Reuse original comparisons only when the caller supplied the exact recorded root and engine settings.
      if (safe(measured) && measured.pv[0] === code && measured.depth >= 14 && safe(original.best) &&
          original.best.depth === measured.depth) {
        const lines = [original.best, original.runnerUp, measured].filter(safe)
          .filter((line, i, all) => all.findIndex(other => other.pv[0] === line.pv[0]) === i);
        if(lines.length>=2 && original.matched)return finish(lines, Boolean(original.runnerUp && !original.constrained));
      }
      const time = Math.max(360, Math.min(1350, budget.verifyTime));
      let options = await read(Math.min(3, legalMoves), undefined, time);
      const preferred = options[0]?.pv[0] ?? (safe(original?.best) && original.best.pv[0]);
      if (preferred && !options.some(line => line.pv[0] === code)) {
        options = await read(preferred === code ? 1 : 2, [...new Set([preferred, code])], Math.min(1600, time + 240));
        if (options.some(line => line.pv[0] === code) && options.some(line => line.pv[0] === preferred)) return finish(options, false);
        return finish([], false);
      }
      return finish(options, true, Math.min(3, legalMoves));
    });
    this.queue = job.catch(() => {});
    return job;
  }

  review(river, pavilion, publish, target, { force = false } = {}) {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    const { signal } = controller;
    const { full, next, blocked, engineUrl, engineVersion, threads, hash, depth, budget } = reviewConfig(pavilion);
    const settings = reviewSettingsKey(pavilion);
    const trace = reviewDiagnostics;
    const review = trace?.next();
    const started = trace && performance.now();
    const reviewed = [];
    const tiles = [...river.tiles];
    const headers = { ...river.headers };
    const ratings = { w: Number(headers.WhiteElo), b: Number(headers.BlackElo) };
    const ratingContext = [ratings.w, ratings.b, headers.Result, headers.TimeControl];
    let phase = 'preparing', percent = 0;
    let verifyTotal = 0, verified = 0;
    let lastProgress = -1;
    let engine = full ? 'Full Stockfish 18' : blocked ? 'Full engine unavailable' : next?.name ?? 'Standard · Stockfish 18 Lite';
    const report = (state, error, result, cached = false) => {
      if (signal.aborted || (!state && percent === lastProgress)) return;
      lastProgress = percent;
      if (trace && state) trace.record({ kind: 'review', review, state, cached, engine,
        elapsedMs: performance.now() - started, plies: tiles.length, verifyTotal, verified });
      publish({ ...result, entries: result?.entries ?? [], total: tiles.length, state: state ?? phase,
        percent, done: Boolean(state), error, engine, phase, verifyTotal, verified, cached, method: ledgerMethod, reviewSettings: settings });
    };
    if (blocked) { report('failed', 'Full Stockfish requires browser isolation and a supported device. Choose Standard to continue.'); return; }
    if (!tiles.length) { report('idle'); return; }
    const moves = tiles.map(tileCode);
    const rawKey = JSON.stringify([engineUrl, engineVersion, threads, hash, river.root, moves]);
    const modelKey = JSON.stringify([ledgerMethod, accuracyMethod, ratingMethod, depth, budget, ratingContext, verificationMethod]);
    const key = rawKey + modelKey;
    const cached = this.reviewCache.get(key);
    if (cached && !target && !force) {
      percent = 100;
      engine = cached.engine;
      report('complete', null, cached.result, true);
      return;
    }
    report();

    const job = async () => {
      if (signal.aborted) return;
      let raw = !force && this.reviewDrafts.get(rawKey);
      if (!raw) {
        const legacyVersion = next ? 'npm:stockfish@19.0.2' : '18.0.0';
        const stored = !force && (await readReview(rawKey) ?? (engineVersion === legacyVersion
          ? await readReview(JSON.stringify([engineUrl, threads, hash, river.root, moves])) : null));
        if (signal.aborted) return;
        if (stored?.modelKey === modelKey && stored.result?.entries.length === tiles.length && !target) {
          percent = 100;
          engine = stored.engine;
          keep(this.reviewCache, key, stored, 12);
          report('complete', null, stored.result, true);
          return;
        }
        raw = new Map(stored?.raw);
        keep(this.reviewDrafts, rawKey, raw, 4);
      }
      for (const [workerKey, worker] of this.reviewWorkers) {
        if (!workerKey.startsWith(engineUrl + ':')) {
          worker.fail(new DOMException('Review engine changed', 'AbortError'));
          this.reviewWorkers.delete(workerKey);
        }
      }
      const positionAt = index => ({ root: river.root, tiles: moves.slice(0, index), gameIndex: index });
      const search = async (position, count, maxDepth, time, roots, lane = 0) => {
        if (signal.aborted) throw new DOMException('Review closed', 'AbortError');
        const searchKey = JSON.stringify([position.gameIndex, count, maxDepth, time, roots]);
        const details = trace && reviewSearchDetails({ id: trace.next(), review,
          fen: tiles[position.gameIndex]?.before ?? tiles.at(-1)?.after,
          position, count, depth: maxDepth, time, roots, lane,
          engine: { asset: engineUrl.split('/').at(-1), version: engineVersion }, hash, threads });
        const stored = !target && raw.get(searchKey);
        if (coherentJadeRound(stored, count, roots)) {
          const options = stored;
          if (trace) trace.record({ ...details, source: 'raw-cache', lines: options.map(scoreDetails) });
          return options;
        }
        const alternate = lane || full || next;
        const workerKey = engineUrl + ':' + lane;
        let worker = alternate ? this.reviewWorkers.get(workerKey) : this.jade;
        for (let attempt = 0; attempt < 2; attempt++) {
          if (!worker || worker.failed) {
            worker = new Jade(engineUrl, undefined, full || next ? 90000 : 20000);
            if (alternate) keep(this.reviewWorkers, workerKey, worker, 4);
            else this.jade = worker;
          }
          try {
            let measured;
            const options = await worker.search({ position, count, depth: maxDepth, time, signal, hash, roots, threads,
              inspect: trace ? sample => { measured = sample; } : undefined });
            if (trace) trace.record({ ...details, attempt: attempt + 1, source: 'worker', measured,
              lines: options.map(scoreDetails) });
            if (coherentJadeRound(options, count, roots) && !signal.aborted) raw.set(searchKey, options);
            return options;
          } catch (error) {
            if (trace) trace.record({ ...details, attempt: attempt + 1,
              source: 'worker', state: signal.aborted ? 'cancelled' : 'failed' });
            if (signal.aborted || attempt || !worker.failed) throw error;
          }
        }
        return [];
      };
      try {
        const parent = new Chess(river.root);
        let inBook = true;
        const metadata = tiles.map((move, index) => {
          const legalMoves = parent.moves().length;
          const book = inBook ? flowerBook.find(parent, moves[index]) : null;
          inBook = Boolean(book);
          const phase = handPhase(parent);
          const material = parent.board().flat().filter(Boolean);
          const sparse = material.length <= 4 && ['w', 'b'].some(side => material.filter(piece => piece.color === side).length === 1);
          parent.move(moves[index]);
          const outcome = handStatus(parent);
          const terminal = outcome.ended ? parent.isCheckmate() ? 'mate' : outcome.title.toLowerCase() : null;
          return { index: index + 1, move, previous: tiles[index - 1], legalMoves, book, terminal, phase, sparse, rating: ratings[move.color] };
        });
        const lines = [];
        if (target && cached) {
          reviewed.push(...cached.result.entries);
          engine = cached.engine;
        }
        let pending = 0;
        const emit = (limit, nextLine) => {
          // Forced chains inherit the following evaluation without issuing their own searches.
          let reply = nextLine;
          const batch = [];
          for (let cursor = limit - 1; cursor >= pending; cursor--) {
            const entry = rateLedger(metadata[cursor], lines[cursor], reply);
            if (trace) trace.record({ kind: 'quick-decision', review, decision: reviewDecisionDetails(entry) });
            batch.unshift(entry);
            reply = lines[cursor]?.[0] ?? entry.played;
          }
          reviewed.push(...batch);
          pending = limit;
        };
        if (!reviewed.length) {
          phase = 'analysing';
          percent = 4;
          report();
          for (const [index, meta] of metadata.entries()) {
            if (signal.aborted) return;
            if (meta.legalMoves === 1 || meta.terminal === 'mate') continue;
            const quietEnding = meta.sparse && meta.move.before.split(' ')[4] < 80;
            const count = quietEnding ? 1 : Math.min(2, meta.legalMoves);
            const time = quietEnding ? Math.round(budget.quickTime * .48) : budget.quickTime;
            lines[index] = await search(positionAt(index), count, budget.quickDepth, time);
            percent = 4 + Math.floor((index + 1) / tiles.length * 55);
            emit(index, lines[index][0]);
            report();
          }
          const outcome = handStatus(parent);
          const lastMeta = metadata.at(-1);
          const rootContinuation = !outcome.ended && (!lines[tiles.length - 1]?.some(line => line.pv[0] === moves.at(-1)) || lastMeta.legalMoves === 1)
            ? (await search(positionAt(tiles.length), 1, budget.quickDepth, budget.quickTime))[0] : undefined;
          emit(tiles.length, rootContinuation);
        }
        const candidates = target ? [{ index: target - 1, reason: 'manual' }] : verificationCandidates(reviewed, budget.share);
        if (trace) for (const candidate of candidates) trace.record({ kind: 'verification', review,
          policy: verificationMethod, ...candidate, decision: reviewDecisionDetails(reviewed[candidate.index]) });
        phase = 'verify';
        percent = 60;
        verifyTotal = candidates.length;
        report();
        const advance = () => {
          verified++;
          percent = 60 + Math.floor(verified / verifyTotal * 35);
          report();
        };
        const refine = async ({ index }, lane) => {
          if (signal.aborted) return;
          const code = moves[index];
          const first = lines[index]?.[0];
          const meta = metadata[index];
          if (!meta || meta.legalMoves === 1 || meta.terminal === 'mate') { advance(); return; }
          let roots = !target && first?.pv[0] && first.pv[0] !== code ? [first.pv[0], code] : undefined;
          const limit = target ? Math.min(27, depth + 4) : depth;
          const time = target ? Math.max(1800, budget.verifyTime * 2) : budget.verifyTime;
          const allowance = verificationAllowance(time, Boolean(target));
          const probe = (ply, count, depth, time, roots) => {
            const granted = allowance(time);
            return granted ? search(positionAt(ply), count, depth, granted, roots, lane) : [];
          };
          const count = roots ? roots.length : Math.min(target ? 3 : 2, meta.legalMoves);
          let options = await probe(index, count, limit, time, roots);
          if (!roots && options.length && !options.some(line => line.pv[0] === code) &&
              (target || reviewed[index].label === 'Unrated')) {
            const pair = [options[0].pv[0], code];
            const retry = await probe(index, pair.length, limit, time, pair);
            if (retry.length === pair.length) { roots = pair; options = retry; }
          }
          let refined = rateLedger(meta, options, undefined, true, !roots, count);
          if (refined.matched && refined.loss <= 65 &&
              refined.best?.depth >= 10 && fortuneValue(refined.played.score) >= -45) {
            const offer = offerRoots(metadata[index].move.before, options).find(idea => tileCode(idea.move) === code);
            if (offer) {
              const [response] = await probe(index + 1, 1, Math.min(depth, 15),
                Math.min(430, budget.verifyTime), [tileCode(offer.capture)]);
              const line = judgeOffer(offer, response);
              if (line?.kind === 'Sacrifice' && response.depth >= 9) {
                refined = { ...refined, acceptance: line.pv, acceptanceAnalysis: response };
              }
            }
          }
          if (options.length >= 2 && refined.label !== 'Unrated' &&
              (refined.immediateMate || refined.opportunity && reviewed[index].provisional || refined.depth >= (reviewed[index].depth ?? 0) || reviewed[index].label === 'Unrated')) {
            if (refined.separation == null && refined.best?.pv[0] === reviewed[index].best?.pv[0]) {
              refined.separation = reviewed[index].separation;
            }
            reviewed[index] = refined;
          }
          advance();
        };
        const lanes = !full && !next && candidates.length >= 10 && navigator.hardwareConcurrency >= 8 &&
          navigator.deviceMemory >= 8 ? 2 : 1;
        let nextCandidate = 0;
        const refinements = await Promise.allSettled(Array.from({ length: lanes }, async (_, lane) => {
          while (!signal.aborted && nextCandidate < candidates.length) await refine(candidates[nextCandidate++], lane);
        }));
        for (const refinement of refinements) if (refinement.status === 'rejected') throw refinement.reason;
        if (signal.aborted) return;
        phase = 'finalising';
        percent = 98;
        report();
        if (reviewed.length !== tiles.length || reviewed.some((entry, index) => entry.index !== index + 1 || !entry.label)) {
          throw new Error('The review could not account for every move.');
        }
        const result = finalReview(reviewed, headers, tiles);
        if (trace) {
          let history;
          try { history = createPieceHistory(river.root, tiles); }
          catch { /* A diagnostic failure must not interrupt review publication. */ }
          for (const entry of result.entries) trace.record({ kind: 'decision', review,
            decision: reviewDecisionDetails(entry), pieceEvent: history?.moveAt(entry.index) });
        }
        keep(this.reviewCache, key, { result, engine }, 12);
        void saveReview(rawKey, { raw: [...raw], modelKey, result, engine });
        percent = 100;
        report('complete', null, result);
      } finally {
        for (const [workerKey, worker] of this.reviewWorkers) {
          if (worker.failed) this.reviewWorkers.delete(workerKey);
        }
      }
    };
    this.queue = (this.queue ?? Promise.resolve()).then(job).catch(error => {
      if (!signal.aborted) report('failed', full ? 'Full review stopped. ' + error.message + ' You can retry or choose Standard.' : error.message);
    });
  }

}
