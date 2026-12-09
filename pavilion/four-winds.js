import { Chess } from 'chess.js';
import { Jade } from './jade.js';
import { classifyTile, fiveDragons, fortuneLoss, fortuneValue, heavenlyHand } from './fortune.js';
import { tileCode } from './hand.js';
import { windBudget } from './pavilion.js';

const jadeUrl = import.meta.env.BASE_URL + 'jade/stockfish-18-lite-single.js';

function keep(cache, key, value) {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  if (cache.size > 64) cache.delete(cache.keys().next().value);
}

export class FourWinds {
  constructor(publish) {
    this.publish = publish;
    this.cache = new Map();
    this.reviewCache = new Map();
  }

  start(river, pavilion, ended) {
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    const hand = river.hand;
    const position = river.position();
    const previous = river.index ? river.position(river.index - 1) : null;
    const played = river.tiles[river.index - 1];
    const legal = hand.moves({ verbose: true }).map(tileCode);
    const budget = windBudget(pavilion);
    const count = Math.max(pavilion.arrows, pavilion.variations, pavilion.tactics ? 2 : 1);
    const signature = [pavilion.mode, budget.depth, budget.time, count, pavilion.hash, pavilion.tactics].join('/');
    const key = signature + '|' + position.key;
    const cached = this.cache.get(key);
    const reviewKey = signature + '|review|' + position.key;
    const view = {
      status: ended ? 'Complete' : cached ? 'Ready' : this.jade ? 'Searching' : 'Starting Stockfish',
      lines: cached?.lines ?? [], spectrum: cached?.spectrum ?? null,
      tactics: cached?.tactics ?? null, review: this.reviewCache.get(reviewKey) ?? null,
      legalCount: legal.length, ended, error: null,
    };

    const update = patch => {
      if (controller.signal.aborted) return;
      Object.assign(view, patch);
      this.publish({ ...view });
    };
    update({});
    if (ended && !previous) return;

    const job = async () => {
      if (!this.jade || this.jade.failed) this.jade = new Jade(jadeUrl);
      const search = (where, n, depth, time, options = {}) => this.jade.search({
        position: where, count: n, depth, time, hash: pavilion.hash,
        signal: controller.signal, ...options,
      });

      if (!cached && !ended) {
        const lines = await search(position, Math.min(count, legal.length), budget.depth, budget.time, {
          progress: lines => update({ status: 'Searching', lines }),
        });
        if (!lines.length) throw new Error('Stockfish returned no complete search results. Retry the engine.');
        update({ status: 'Ready', lines });
      }

      if (previous && !view.review) {
        const parentHand = new Chess(previous.fen);
        const parentCount = parentHand.moves().length;
        const reviewDepth = Math.min(16, budget.depth);
        const parentLines = await search(previous, Math.min(2, parentCount), reviewDepth, budget.tacticTime);
        const best = parentLines[0];
        if (best && best.depth >= 5) {
          const code = tileCode(played);
          let candidate = parentLines.find(line => line.pv[0] === code);
          if (!candidate) {
            [candidate] = await search(previous, 1, best.depth, budget.tacticTime, { roots: [code] });
          }
          if (candidate && candidate.depth >= Math.max(5, best.depth - 2)) {
            const brilliant = pavilion.tactics && heavenlyHand(previous.fen, parentLines)?.confirmed;
            const review = { ...classifyTile(best, candidate, parentLines[1], brilliant), depth: Math.min(best.depth, candidate.depth) };
            keep(this.reviewCache, reviewKey, review);
            update({ review });
          }
        }
      }

      if (cached || ended) return;

      const breadth = await search(position, legal.length, budget.spectrumDepth, budget.spectrumTime, {
        progress: entries => {
          if (entries.length === legal.length && entries[0].depth >= 4) {
            update({ spectrum: { entries: fiveDragons(entries), depth: entries[0].depth, count: entries.length, working: true } });
          }
        },
      });
      const spectrum = breadth.length === legal.length && breadth[0]?.depth >= 4
        ? { entries: fiveDragons(breadth), depth: breadth[0].depth, count: breadth.length, working: false }
        : { entries: null, depth: breadth[0]?.depth ?? 0, count: breadth.length, working: false };
      update({ spectrum });

      let tactics = null;
      if (pavilion.tactics) {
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
        const candidates = [shortlist[0], shortlist.at(-1), shortlist[1]].filter(entry => {
          if (!entry || unique.has(entry.pv[0])) return false;
          unique.add(entry.pv[0]);
          return true;
        });
        update({ tactics: { opportunity, discoveries: [], checked: 0, working: true } });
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
          tactics = { opportunity, discoveries: [...discoveries], checked: index + 1, working: true };
          update({ tactics });
        }
        tactics = { opportunity, discoveries, checked: tactics?.checked ?? 0, working: false };
        update({ tactics });
      }
      keep(this.cache, key, { lines: view.lines, spectrum, tactics });
    };

    this.queue = (this.queue ?? Promise.resolve()).then(() => {
      if (!controller.signal.aborted) return job();
    }).catch(error => {
      if (!controller.signal.aborted) update({ status: 'Unavailable', error: error.message });
    });
  }
}
