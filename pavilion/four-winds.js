import { Chess } from 'chess.js';
import { Jade } from './jade.js';
import { classifyTile, fiveDragons, fortuneLoss, fortuneValue, heavenlyHand, readField } from './fortune.js';
import { handStatus, tileCode } from './hand.js';
import { handPhase } from './ledger.js';
import { visibleLines, windBudget } from './pavilion.js';
import { drawDoors, drawWind, windPlans } from './open-wall.js';
import { FlowerBook } from './flower-book.js';
import { fullJadeRequested, jadeThreads } from './jade-review.js';

const jadeUrl = import.meta.env.BASE_URL + 'jade/stockfish-18-lite-single.js';
const fullJadeUrl = import.meta.env.BASE_URL + 'jade/stockfish-18.js';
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

export class FourWinds {
  constructor(publish) {
    this.publish = publish;
    this.cache = new Map();
    this.reviewCache = new Map();
    this.previewCache = new Map();
  }

  start(river, pavilion, ended) {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    const hand = river.hand;
    const position = river.position();
    const legal = hand.moves({ verbose: true }).map(tileCode);
    const budget = windBudget(pavilion);
    const count = Math.max(visibleLines(pavilion), pavilion.tactics ? 2 : 1);
    const signature = [pavilion.mode, budget.depth, budget.time, count, pavilion.hash, pavilion.tactics].join('/');
    const key = signature + '|' + position.key;
    const cached = this.cache.get(key);
    const preview = this.previewCache.get(key);
    const tacticsHand = pavilion.tactics ? river.replay(river.index) : null;
    const view = {
      status: ended ? 'Complete' : cached ? 'Ready' : preview ? 'Refining' : this.jade ? 'Searching' : 'Starting Stockfish',
      lines: cached?.lines ?? preview?.lines ?? [], spectrum: cached?.spectrum ?? preview?.spectrum ?? null,
      tactics: cached?.tactics ?? null,
      plans: tacticsHand && !ended ? windPlans(tacticsHand) : [],
      draws: tacticsHand ? cached?.draws ?? preview?.draws ?? drawDoors(tacticsHand) : null,
      legalCount: legal.length, ended, error: null,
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
      const scanSpectrum = async (depth, time, preliminary = false) => {
        const show = (entries, working) => {
          if (entries.length !== legal.length || entries[0]?.depth < 4) return;
          const existing = view.spectrum;
          if (existing?.count === legal.length && existing.depth > entries[0].depth) return;
          update({ spectrum: { entries: fiveDragons(entries), field: readField(entries), depth: entries[0].depth,
            count: entries.length, working: preliminary || working, preliminary } });
          if (pavilion.tactics && preliminary) {
            const opportunities = immediateTactics(position.fen, entries, view.tactics?.opportunity);
            update({ tactics: opportunities });
          }
          retainPreview();
        };
        const breadth = await search(position, legal.length, depth, time, { progress: entries => show(entries, true) });
        show(breadth, false);
        return breadth;
      };

      let breadth = [];
      if (!cached && !ended) {
        const lanes = Math.min(count, legal.length);
        const updateLines = (lines, status) => {
          const top = view.lines[0];
          if (!lines.length || (top && lines[0].depth < top.depth) || lines.length < view.lines.length) return;
          lines = [...lines].sort((a, b) => fortuneValue(b.score) - fortuneValue(a.score));
          const patch = { status, lines };
          if (!view.spectrum || view.spectrum.count < legal.length) {
            patch.spectrum = { entries: fiveDragons(lines), field: readField(lines), depth: lines[0].depth,
              count: lines.length, working: true, preliminary: true };
          }
          if (pavilion.tactics) {
            const quick = immediateTactics(position.fen, lines);
            patch.tactics = quick;
          }
          update(patch);
          retainPreview();
        };

        if (budget.previewDepth && !preview?.lines?.length) {
          await search(position, lanes, budget.previewDepth, budget.previewTime, {
            progress: lines => updateLines(lines, 'Refining'),
          });
          await scanSpectrum(budget.quickSpectrumDepth, budget.quickSpectrumTime, true);
        }

        const lines = await search(position, lanes, budget.depth, budget.time, {
          progress: lines => updateLines(lines, budget.previewDepth ? 'Refining' : 'Searching'),
        });
        updateLines(lines, 'Ready');
        if (!view.lines.length) throw new Error('Stockfish returned no complete search results. Retry the engine.');
        update({ status: 'Ready' });
        if (tacticsHand && !view.draws.current) {
          const routes = [...view.draws.routes, ...drawWind(tacticsHand, view.lines)];
          update({ draws: { ...view.draws, routes } });
          retainPreview();
        }

        breadth = await scanSpectrum(budget.spectrumDepth, budget.spectrumTime);
        if (tacticsHand && !view.draws.current && !view.draws.routes.some(route => route.forced)) {
          const mainRoots = new Set(view.lines.map(entry => entry.pv[0]));
          const drawCandidates = breadth.filter(entry => entry.depth >= 6 && entry.score.type === 'cp' &&
            Math.abs(entry.score.value) <= 20 && !mainRoots.has(entry.pv[0]));
          if (drawCandidates.length) {
            const routes = [...view.draws.routes, ...drawWind(tacticsHand, drawCandidates.slice(0, 3))];
            update({ draws: { ...view.draws, routes } });
          }
        }
        const previousSpectrum = view.spectrum;
        update({ spectrum: previousSpectrum?.entries
          ? { ...previousSpectrum, working: false }
          : { entries: null, depth: breadth[0]?.depth ?? 0, count: breadth.length, working: false } });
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
      keep(this.cache, key, { lines: view.lines, spectrum: view.spectrum, tactics, draws: view.draws });
    };

    this.queue = (this.queue ?? Promise.resolve()).then(() => {
      if (!controller.signal.aborted) return job();
    }).catch(error => {
      if (!controller.signal.aborted) update({ status: 'Unavailable', error: error.message });
    });
  }

  review(river, pavilion, publish) {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    const { signal } = controller;
    const full = fullJadeRequested() && globalThis.crossOriginIsolated && jadeThreads() > 1;
    const depth = Math.max(full ? 16 : 14, Math.min(full ? 24 : 22, windBudget(pavilion).depth));
    const time = { fast: 360, auto: 570, balanced: 850, deep: 1500, custom: Math.min(1800, pavilion.seconds * 180) }[pavilion.mode];
    const reviewed = [];
    const tiles = [...river.tiles];
    const prefix = [];
    const parent = new Chess(river.root);
    let engine = full ? 'Starting full Stockfish' : fullJadeRequested() ? 'Standard engine · Full engine unavailable' : 'Standard engine';
    const report = (done = false, error = null) => {
      if (!signal.aborted) publish({ entries: [...reviewed], total: tiles.length, done, error, engine });
    };
    report(!tiles.length);
    if (!tiles.length) return;

    const job = async () => {
      if (signal.aborted) return;
      let accelerated;
      let attemptedFull = false;
      const release = () => accelerated?.fail(new DOMException('Review closed', 'AbortError'));
      signal.addEventListener('abort', release, { once: true });
      const search = async (position, count, maxDepth, roots) => {
        if (full && !attemptedFull) {
          attemptedFull = true;
          try { accelerated = new Jade(fullJadeUrl, undefined, 90000); }
          catch { engine = 'Standard engine · Full engine unavailable'; }
        }
        if (accelerated && !accelerated.failed) {
          try {
            await accelerated.ready;
            const threads = jadeThreads();
            if (!engine.startsWith('Full Stockfish')) {
              engine = 'Full Stockfish 18 · ' + threads + ' threads';
              report();
            }
            return await accelerated.search({ position, count, depth: maxDepth, time, signal,
              hash: Math.max(32, pavilion.hash), roots, threads });
          } catch (error) {
            if (signal.aborted) throw error;
            accelerated.fail(error);
            engine = 'Standard engine · Full engine unavailable';
            report();
          }
        }
        if (!this.jade || this.jade.failed) this.jade = new Jade(jadeUrl);
        return this.jade.search({ position, count, depth: maxDepth, time, signal, hash: pavilion.hash, roots });
      };
      try {
        for (const [index, move] of tiles.entries()) {
          if (signal.aborted) return;
          const code = tileCode(move);
          const key = [full, depth, time, pavilion.hash, river.root, ...prefix, code].join(' ');
          let result = this.reviewCache.get(key);
          if (!result) {
            const position = { root: river.root, tiles: [...prefix] };
            const legalMoves = parent.moves().length;
            const book = flowerBook.find(parent, code);
            parent.move(code);
            const outcome = handStatus(parent);
            const terminal = outcome.ended ? parent.isCheckmate() ? 'mate' : outcome.title.toLowerCase() : null;
            parent.undo();
            const phase = handPhase(parent);
            const options = await search(position, Math.min(2, legalMoves), depth);
            let best = options[0];
            let played = options.find(entry => entry.pv[0] === code);
            if (best && !played) {
              const paired = await search(position, 2, depth, [best.pv[0], code]);
              if (paired.length === 2) {
                [best] = paired;
                played = paired.find(entry => entry.pv[0] === code);
                if (!played) best = options[0];
              }
            }
            const mate = terminal === 'mate';
            if (mate) {
              played = { score: { type: 'mate', value: 1 }, depth: played?.depth ?? 0, pv: [code] };
              if (!best || fortuneValue(best.score) <= fortuneValue(played.score)) best = played;
            } else if (terminal && played) {
              played = { ...played, score: { type: 'cp', value: 0 }, pv: [code] };
              if (best?.pv[0] === code) best = played;
            }
            const comparable = best && played && best.depth === played.depth && best.depth >= 8;
            if (legalMoves === 1 || comparable || mate) {
              const opportunity = heavenlyHand(parent.fen(), options);
              const initialChoice = best?.pv[0] === options[0]?.pv[0];
              const second = initialChoice && options[1]?.depth === best?.depth ? options[1] : undefined;
              const classification = classifyTile(best, played, second,
                initialChoice && opportunity?.confirmed, legalMoves);
              result = { ...classification, index: index + 1, move: move.san, color: move.color,
                best, played, phase, terminal, book, depth: comparable ? best.depth : null };
              if (!full || engine.startsWith('Full Stockfish')) keep(this.reviewCache, key, { ...result, engine }, 256);
            } else {
              result = { index: index + 1, color: move.color, move: move.san, phase, terminal, book, label: 'Unrated' };
            }
          } else if (!attemptedFull) engine = result.engine;
          reviewed.push(result);
          parent.move(code);
          prefix.push(code);
          report();
        }
        report(true);
      } finally {
        signal.removeEventListener('abort', release);
        release();
      }
    };
    this.queue = (this.queue ?? Promise.resolve()).then(job).catch(error => {
      if (!signal.aborted) report(true, error.message);
    });
  }

}
