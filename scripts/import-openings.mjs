import { readFile, writeFile } from 'node:fs/promises';
import { Chess } from 'chess.js';
import { openingKey, openingNames } from '../pavilion/openings.js';
import { tileCode } from '../pavilion/hand.js';

const source = new URL('../data/openings/', import.meta.url);
const provenance = JSON.parse(await readFile(new URL('source.json', source), 'utf8'));
const entries = [];
const keys = new Map();
const transitions = new Map();
const totals = { source: {}, imported: 0, rejected: [], distinctNames: 0, aliases: 0,
  positions: 0, positionCollisions: 0, moveCollisions: 0, transposedNames: 0 };

for (const volume of 'abcde') {
  const file = volume + '.tsv';
  const [header, ...lines] = (await readFile(new URL(file, source), 'utf8')).trimEnd().split(/\r?\n/);
  if (header !== 'eco\tname\tpgn') throw new Error('Unexpected opening schema in ' + file);
  totals.source[volume] = lines.length;
  for (const [index, line] of lines.entries()) {
    const [eco, name, pgn, ...rest] = line.split('\t');
    const id = file + ':' + (index + 2);
    try {
      if (!eco?.match(new RegExp('^' + volume.toUpperCase() + '\\d{2}$')) || !name || !pgn || rest.length) {
        throw new Error('Invalid row');
      }
      const hand = new Chess();
      hand.loadPgn(pgn, { strict: true });
      const moves = hand.history({ verbose: true });
      if (!moves.length || hand.getHeaders().SetUp) throw new Error('Expected a standard-start move sequence');
      const key = openingKey(hand.fen());
      const previous = openingKey(moves.at(-1).before) + ' ' + tileCode(moves.at(-1));
      const path = moves.map(tileCode).join(' ');
      const rowIndex = entries.length;
      entries.push([eco, name, pgn, path, id]);
      if (!keys.has(key)) keys.set(key, []);
      keys.get(key).push(rowIndex);
      if (!transitions.has(previous)) transitions.set(previous, []);
      transitions.get(previous).push(name);
    } catch (error) {
      totals.rejected.push({ id, error: error.message });
    }
  }
}
const byName = new Map();
for (const [index, row] of entries.entries()) {
  const name = row[1];
  if (!byName.has(name)) byName.set(name, new Set());
  byName.get(name).add(index);
  totals.aliases += openingNames(name).aliases.length;
}
totals.imported = entries.length;
totals.distinctNames = byName.size;
totals.transposedNames = [...byName.values()].filter(rows => rows.size > 1).length;
totals.positions = keys.size;
totals.positionCollisions = [...keys.values()].filter(rows => rows.length > 1).length;
totals.duplicateLookupRows = entries.length - keys.size;
totals.moveCollisions = [...transitions.values()].filter(names => new Set(names).size > 1).length;
console.log(JSON.stringify(totals, null, 2));
if (totals.rejected.length) throw new Error('Opening import has rejected rows');
await writeFile(new URL('../public/openings.json', import.meta.url),
  JSON.stringify({ provenance, totals, entries, positions: Object.fromEntries(keys) }) + '\n');
