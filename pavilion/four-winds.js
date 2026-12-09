import { Chess } from 'chess.js';
import { Jade } from './jade.js';
import { classifyTile, fiveDragons, fortuneLoss, fortuneValue, heavenlyHand, readField } from './fortune.js';
import { tileCode } from './hand.js';
import { handPhase } from './ledger.js';
import { windBudget } from './pavilion.js';

const jadeUrl = import.meta.env.BASE_URL + 'jade/stockfish-18-lite-single.js';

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
    const count = Math.max(pavilion.arrows, pavilion.variations, pavilion.tactics ? 2 : 1);
    const signature = [pavilion.mode, budget.depth, budget.time, count, pavilion.hash, pavilion.tactics].join('/');
    const key = signature + '|' + position.key;
    const cached = this.cache.get(key);
    const preview = this.previewCache.get(key);
    const view = {
      status: ended ? 'Complete' : cached ? 'Ready' : preview ? 'Refining' : this.jade ? 'Searching' : 'Starting Stockfish',
      lines: cached?.lines ?? preview?.lines ?? [], spectrum: cached?.spectrum ?? preview?.spectrum ?? null,
      tactics: cached?.tactics ?? null,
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

      const retainPreview = () => keep(this.previewCache, key, { lines: view.lines, spectrum: view.spectrum });
      const scanSpectrum = async (depth, time, preliminary = false) => {
        const show = (entries, working) => {
          if (entries.length !== legal.length || entries[0]?.depth < 4) return;
          const existing = view.spectrum;
          if (existing?.count === legal.length && existing.depth > entries[0].depth) return;
          update({ spectrum: { entries: fiveDragons(entries), field: readField(entries).map(entry => entry.loss), depth: entries[0].depth,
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
            patch.spectrum = { entries: fiveDragons(lines), field: readField(lines).map(entry => entry.loss), depth: lines[0].depth,
              count: lines.length, working: true, preliminary: true };
          }
          if (pavilion.tactics) {
            const quick = immediateTactics(position.fen, lines);
            if (quick.opportunity || !view.tactics) patch.tactics = quick;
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

        breadth = await scanSpectrum(budget.spectrumDepth, budget.spectrumTime);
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
      keep(this.cache, key, { lines: view.lines, spectrum: view.spectrum, tactics });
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
    const depth = Math.max(12, Math.min(18, windBudget(pavilion).depth));
    const time = pavilion.mode === 'deep' ? 800 : 420;
    const reviewed = [];
    const tiles = [...river.tiles];
    const prefix = [];
    const parent = new Chess(river.root);
    const report = (done = false, error = null) => {
      if (!signal.aborted) publish({ entries: [...reviewed], total: tiles.length, done, error });
    };
    report(!tiles.length);
    if (!tiles.length) return;

    const job = async () => {
      if (signal.aborted) return;
      if (!this.jade || this.jade.failed) this.jade = new Jade(jadeUrl);
      const search = (position, count, maxDepth, roots) => this.jade.search({
        position, count, depth: maxDepth, time, signal, hash: pavilion.hash, roots,
      });
      for (const [index, move] of tiles.entries()) {
        if (signal.aborted) return;
        const code = tileCode(move);
        const key = [depth, time, pavilion.hash, river.root, ...prefix, code].join(' ');
        let result = this.reviewCache.get(key);
        if (!result) {
          const position = { root: river.root, tiles: [...prefix] };
          const legalMoves = parent.moves().length;
          const options = await search(position, Math.min(2, legalMoves), depth);
          let best = options[0];
          let played = options.find(entry => entry.pv[0] === code);
          if (best && !played) {
            const paired = await search(position, 2, best.depth, [best.pv[0], code]);
            if (paired.length === 2) {
              [best] = paired;
              played = paired.find(entry => entry.pv[0] === code);
            }
          }
          const comparable = best && played && Math.min(best.depth, played.depth) >= 5;
          if (legalMoves === 1 || comparable) {
            const opportunity = heavenlyHand(parent.fen(), options);
            const initialChoice = best?.pv[0] === options[0]?.pv[0];
            const classification = classifyTile(best, played, initialChoice ? options[1] : undefined,
              initialChoice && opportunity?.confirmed, legalMoves);
            result = { ...classification, index: index + 1, move: move.san, color: move.color,
              best, played, phase: handPhase(parent), depth: comparable ? Math.min(best.depth, played.depth) : null };
            if (result.depth >= 6 || legalMoves === 1) keep(this.reviewCache, key, result, 256);
          }
        }
        reviewed.push(result ?? { index: index + 1, color: move.color, move: move.san, label: 'Unrated' });
        parent.move(code);
        prefix.push(code);
        report();
      }
      report(true);
    };
    this.queue = (this.queue ?? Promise.resolve()).then(job).catch(error => {
      if (!signal.aborted) report(true, error.message);
    });
  }

}
