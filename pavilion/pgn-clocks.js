// A mainline annotation is matched to the legal replay by move sequence.
// Position-only comment maps lose ancestry when a variation transposes.
const pgnToken = /\[[a-z_][\w]*\s+"(?:\\.|[^"\\])*"\s*\]|\{[^}]*\}|^%[^\r\n]*|;[^\r\n]*|[()]|\$\d+|\d+\.(?:\.\.)?|\.{2,3}|[!?]+|[^\s{}()[\].$!?;]+/gimu;
const clockField = /\[%(clk|emt)\b([^\]]*)\]/giu;
const pgnResult = /^(?:1-0|0-1|1\/2-1\/2|\*)$/u;
const moveSpelling = text => text.replace(/^0-0/u, 'O-O').replace(/-0/u, '-O').replace(/[+#]+$/u, '');
const noSamples = Object.freeze([]);

export function readPgnClockAnnotations(pgn, tiles) {
  const empty = { clocks: noSamples, elapsed: noSamples };
  if (!/\[%(?:clk|emt)\b/iu.test(pgn)) return empty;
  const clocks = [], elapsed = [];
  let depth = 0, ply = 0, end = 0, attach = false, finished = false;
  for (const match of pgn.matchAll(pgnToken)) {
    if (/\S/u.test(pgn.slice(end, match.index))) return empty;
    const [token] = match;
    end = match.index + token.length;
    if (token === '(') { depth++; continue; }
    if (token === ')') { depth--; continue; }
    if (depth || token.startsWith('[') || token.startsWith('%') || finished) continue;
    if (/^[{;]/u.test(token)) {
      if (!attach) continue;
      for (const [, name, field] of token.matchAll(clockField)) {
        const isElapsed = name.toLowerCase() === 'emt';
        const samples = isElapsed ? elapsed : clocks;
        const time = /^\s+(\d{1,4}):([0-5]\d):([0-5]\d)(?:\.(\d{1,3}))?\s*$/u.exec(field);
        if (!time || Object.hasOwn(samples, ply - 1)) { samples[ply - 1] = null; continue; }
        const [, hours, minutes, seconds, fraction = ''] = time;
        const milliseconds = ((+hours * 60 + +minutes) * 60 + +seconds) * 1000 + Number(fraction.padEnd(3, '0'));
        samples[ply - 1] = Object.freeze({ ply, color: tiles[ply - 1].color,
          [isElapsed ? 'elapsedMs' : 'remainingMs']: milliseconds,
          precisionMs: 10 ** (3 - fraction.length), source: isElapsed ? 'pgn-emt' : 'pgn-clk', notation: time[0].trim() });
      }
      continue;
    }
    if (pgnResult.test(token)) { finished = true; continue; }
    if (/^[\d.]+\.$|^\.{2,3}$/u.test(token)) { attach = false; continue; }
    if (/^[!$?]/u.test(token)) continue;
    const move = tiles[ply++];
    if (!move || ![move.san, move.lan].some(spelling => moveSpelling(spelling) === moveSpelling(token))) return empty;
    attach = true;
  }
  if (depth || ply !== tiles.length || /\S/u.test(pgn.slice(end))) return empty;
  return { clocks: clocks.some(Boolean) ? Object.freeze(clocks) : noSamples,
    elapsed: elapsed.some(Boolean) ? Object.freeze(elapsed) : noSamples };
}

export const readPgnClocks = (pgn, tiles) => readPgnClockAnnotations(pgn, tiles).clocks;

export function pgnTimeControl(tag) {
  if (typeof tag !== 'string' || tag.length > 100) return null;
  const specs = tag.split(':');
  const stages = specs.map((part, index) => {
    const match = /^(?:(\d{1,6})\/)?(\d{1,8})(?:\+(\d{1,6}))?$/u.exec(part);
    if (!match) return null;
    const [, moves, seconds, increment] = match;
    if (Number(seconds) < 1 || moves && Number(moves) < 1 || !moves && index < specs.length - 1) return null;
    return Object.freeze({ moves: moves ? Number(moves) : null, seconds: Number(seconds), incrementSeconds: Number(increment ?? 0) });
  });
  return stages.every(Boolean) ? Object.freeze(stages) : null;
}

export function pgnClockDisplay(sample) {
  const value = sample.remainingMs ?? sample.elapsedMs;
  const seconds = Math.floor(value / 1000);
  const full = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  const digits = 3 - Math.log10(sample.precisionMs);
  return digits ? full + '.' + String(value % 1000).padStart(3, '0').slice(0, digits) : full;
}
