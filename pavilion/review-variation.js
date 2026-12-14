import { Chess } from 'chess.js';
import { River, tileCode, handStatus } from './hand.js';

export class ReviewVariations {
  constructor() { this.clear(); }

  clear() {
    this.cancel();
    this.items = [];
    this.coachSession = {};
    this.active = null;
    this.serial = 0;
  }

  cancel() {
    this.controller?.abort();
    this.controller = null;
  }

  draft(original, anchor, { rootIndex, demo = [], origin }) {
    this.cancel();
    const game = new River(original.root, original.tiles.slice(0, rootIndex),
      { White: original.headers.White, Black: original.headers.Black });
    for (const code of demo) game.play(code);
    this.active = { coachSession:this.coachSession, game, start: game.index, anchor, rootIndex, origin, entries: [], id: null };
    return this.active;
  }

  register(item) {
    item.id = ++this.serial;
    this.items.push(item);
    if (this.items.length > 24) this.items.shift();
    this.active = item;
    return item;
  }

  play(move) {
    let item = this.active;
    if (!item || handStatus(item.game.hand).ended || item.game.hand.fen() !== move.before) return null;
    const cursor = item.game.index;
    const stored = item.game.tiles[cursor];
    if (stored && tileCode(stored) !== tileCode(move)) {
      item = this.register({ ...item, game: item.game.fork(), entries: item.entries.slice(0, cursor - item.start) });
    }
    const played = item.game.play(tileCode(move));
    if (!item.id) this.register(item);
    return played;
  }

  seek(id, index) {
    const item = this.items.find(branch => branch.id === id) ?? (id == null ? this.active : null);
    if (!item || !Number.isInteger(index)) return false;
    this.cancel();
    this.active = item;
    item.game.seek(Math.max(item.start, index));
    return true;
  }

  navigate(action, index) {
    const item = this.active;
    if (!item) return null;
    const target = { first: item.start, previous: item.game.index - 1,
      next: item.game.index + 1, last: item.game.tiles.length, seek: index }[action];
    if (!Number.isInteger(target)) return null;
    if (['first', 'previous', 'seek'].includes(action) && target <= item.start) {
      // ReviewVariations owns only unsaved experiments. Keep unrelated lines.
      const anchor = this.leave();
      this.items = this.items.filter(branch => branch !== item);
      return { anchor };
    }
    return this.seek(item.id, target) ? { item } : null;
  }

  leave() {
    const anchor = this.active?.anchor;
    this.cancel();
    this.active = null;
    return anchor;
  }

  get entry() {
    const item = this.active;
    return item?.entries[item.game.index - item.start - 1];
  }

  async analyse(search, notify) {
    const item = this.active;
    if (!item || item.game.index <= item.start) return;
    const index = item.game.index - item.start - 1;
    const existing = item.entries[index];
    if (existing?.entry && existing.state === 'ready') return;
    this.cancel();
    const controller = new AbortController();
    this.controller = controller;
    const position = item.game.fork();
    const key = position.position().key;
    item.entries[index] = { state: 'loading' };
    notify();
    try {
      const entry = await search(position, controller.signal);
      if (!controller.signal.aborted && this.active === item && item.game.position().key === key) {
        item.entries[index] = { state: entry.label === 'Unrated' ? 'insufficient' : 'ready', entry };
      }
    } catch (error) {
      if (!controller.signal.aborted && this.active === item && item.game.position().key === key) {
        item.entries[index] = { state: 'failed', error: error.message };
      }
    } finally {
      if (this.controller === controller) { this.controller = null; notify(); }
    }
  }
}

// Comparison bindings stay session-local. A copied relation string cannot
// authorise speech for a different move, or survive a branch rebuild.
const comparisonMoves = new WeakMap();
export function comparisonForMove(comparison, move) {
  return comparison && comparisonMoves.get(comparison) === move ? comparison : null;
}

// The caller supplies the original entry only after comparing full rooted history and engine settings.
export function variationComparison(entry, original, move) {
  if (!entry?.matched || !original?.matched || original.provisional || entry.provisional ||
      typeof entry.move !== 'string' || typeof original.move !== 'string') return null;
  const played = entry.played, recorded = original.played;
  const comparable = line => Number.isInteger(line?.depth) && line.depth >= 13 && Number.isFinite(line.score?.value) && !line.bound && line.score?.type === 'cp' && !line.score.bound;
  if (!comparable(played) || !comparable(recorded) || played.depth !== recorded.depth) return null;
  if (move) {
    if (entry.move !== move.san || entry.color !== move.color || original.color !== move.color ||
        played.pv?.[0] !== tileCode(move) || !recorded.pv?.length) return null;
    try { if (new Chess(move.before).move(recorded.pv[0]).san !== original.move) return null; }
    catch { return null; }
  }
  const gain = played.score.value - recorded.score.value;
  const relation = original.move === entry.move ? 'replayed' : gain >= 50 ? 'stronger' : gain <= -50 ? 'weaker' :
    Math.abs(gain) <= 20 ? 'near-equivalent' : 'unresolved';
  const adverse = ['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe'].includes(entry.label);
  const originalError = ['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe'].includes(original.label);
  const context = relation === 'replayed' && adverse && originalError ? 'repeat-original-error' :
    relation === 'stronger' && ['Blunder', 'Catastrophe'].includes(original.label) && adverse ?
      'improve-on-blunder' : relation === 'stronger' && entry.constrained === false && comparable(entry.best) && entry.best.rank === 1 && entry.best?.pv?.[0] === played.pv?.[0] &&
        entry.best?.depth === played.depth && played.pv?.length ? 'find-preferred' : undefined;
  const result = Object.freeze({ originalMove: original.move, variantMove: entry.move, relation, ...(context && { context }) });
  if (move) comparisonMoves.set(result, move);
  return result;
}
