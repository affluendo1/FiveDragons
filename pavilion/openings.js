import { Chess, DEFAULT_POSITION } from 'chess.js';
import { tileCode } from './hand.js';

// chess.js FEN includes an en passant square only when a legal capture exists.
export const openingKey = fen => {
  const fields = fen.split(' ', 4);
  return fields[3] === '-' ? fields.join(' ') : new Chess(fen).fen().split(' ', 4).join(' ');
};
const start = openingKey(DEFAULT_POSITION);
const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/['’]/g, '');

export function openingNames(name) {
  const [family, ...variation] = name.split(': ');
  return { family, variations: variation.join(': ').split(', ').filter(Boolean),
    aliases: name.split(/\s+(?:also known as|aka)\s+/i).slice(1).concat(
      [...name.matchAll(/\(([^()]+)\)/g)].map(match => match[1])) };
}

export class OpeningCatalogue {
  constructor(data) {
    this.positions = data.positions;
    this.provenance = data.provenance;
    this.totals = data.totals;
    this.timelines = new WeakMap();
    this.entries = data.entries.map(([eco, name, pgn, path, id]) => ({
      eco, name, pgn, path, id, ...openingNames(name),
    }));
    this.searchTerms = this.entries.map(row => normalize([row.eco, row.name, ...row.aliases].join(' ')));
  }

  identify(root, moves, index = moves.length) {
    if (openingKey(root) !== start) return null;
    let game = this.timelines.get(moves);
    if (!game) {
      game = { states: [null], path: '' };
      this.timelines.set(moves, game);
    }
    const past = game.states;
    for (let ply = past.length; ply <= Math.min(index, moves.length); ply++) {
      game.path += (game.path ? ' ' : '') + tileCode(moves[ply - 1]);
      const previous = past.at(-1);
      const next = this.match(moves[ply - 1].after, game.path, ply);
      const downgrade = previous && next?.family === previous.family && previous.variations?.length && !next.variations?.length;
      past.push(next && !downgrade ? next : previous);
    }
    return past[Math.min(index, moves.length)] ?? null;
  }

  match(fen, actual, ply) {
    const rows = this.positions[openingKey(fen)];
    if (!rows) return null;
    const candidates = rows.map(row => this.entries[row]);
    const exact = candidates.filter(row => row.path === actual);
    const eligible = exact.length ? exact : candidates;
    const names = [...new Set(eligible.map(row => row.name))];
    if (names.length === 1) return { ...eligible[0], ply, transposed: !exact.length, alternatives: candidates };
    const families = [...new Set(eligible.map(row => row.family))];
    if (families.length === 1) return { name: families[0], family: families[0], ply, alternatives: candidates };
    return null;
  }

  search(text, offset = 0, limit = 30) {
    const terms = normalize(text).trim().split(/\s+/).filter(Boolean);
    const matched = this.entries.filter((_, index) => terms.every(term => this.searchTerms[index].includes(term)));
    return { rows: matched.slice(offset, offset + limit), total: matched.length };
  }
}

let request;
let loaded;
export const currentOpenings = () => loaded;

export function loadOpenings(source) {
  request ??= (source ? Promise.resolve(source) : fetch(import.meta.env.BASE_URL + 'openings.json')
    .then(response => {
      if (!response.ok) throw new Error('Opening catalogue unavailable');
      return response.json();
    }))
    .then(data => loaded = new OpeningCatalogue(data))
    .catch(error => { request = undefined; throw error; });
  return request;
}

export function showOpening(button, river, index = river.index) {
  const match = loaded?.identify(river.root, river.tiles, index);
  button.hidden = !match;
  button.textContent = match ? [match.name, match.eco].filter(Boolean).join(' · ') : '';
}
