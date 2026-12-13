// A mainline annotation is matched to the legal replay by move sequence.
// Position-only comment maps lose ancestry when a variation transposes.
const pgnToken = /\[[a-z_][\w]*\s+"(?:\\.|[^"\\])*"\s*\]|\{[^}]*\}|^%[^\r\n]*|;[^\r\n]*|[()]|\$\d+|\d+\.(?:\.\.)?|\.{2,3}|[!?]+|[^\s{}()[\].$!?;]+/gimu;
const clockField = /\[%clk\b([^\]]*)\]/giu;
const pgnResult = /^(?:1-0|0-1|1\/2-1\/2|\*)$/u;
const moveSpelling = text => text.replace(/^0-0/u, 'O-O').replace(/-0/u, '-O').replace(/[+#]+$/u, '');
const noSamples = Object.freeze([]);

export function readPgnClocks(pgn, tiles) {
  if (!/\[%clk\b/iu.test(pgn)) return noSamples;
  const samples = [];
  let depth = 0, ply = 0, end = 0, attach = false, finished = false;
  for (const match of pgn.matchAll(pgnToken)) {
    if (/\S/u.test(pgn.slice(end, match.index))) return noSamples;
    const [token] = match;
    end = match.index + token.length;
    if (token === '(') { depth++; continue; }
    if (token === ')') { depth--; continue; }
    if (depth || token.startsWith('[') || token.startsWith('%') || finished) continue;
    if (/^[{;]/u.test(token)) {
      if (!attach) continue;
      for (const [, field] of token.matchAll(clockField)) {
        const time = /^\s+(\d{1,4}):([0-5]\d):([0-5]\d)(?:\.(\d{1,3}))?\s*$/u.exec(field);
        if (!time || Object.hasOwn(samples, ply - 1)) { samples[ply - 1] = null; continue; }
        const [, hours, minutes, seconds, fraction = ''] = time;
        const remainingMs = ((+hours * 60 + +minutes) * 60 + +seconds) * 1000 + Number(fraction.padEnd(3, '0'));
        samples[ply - 1] = Object.freeze({ ply, color: tiles[ply - 1].color, remainingMs,
          precisionMs: 10 ** (3 - fraction.length), source: 'pgn-clk', notation: time[0].trim() });
      }
      continue;
    }
    if (pgnResult.test(token)) { finished = true; continue; }
    if (/^[\d.]+\.$|^\.{2,3}$/u.test(token)) { attach = false; continue; }
    if (/^[!$?]/u.test(token)) continue;
    const move = tiles[ply++];
    if (!move || ![move.san, move.lan].some(spelling => moveSpelling(spelling) === moveSpelling(token))) return noSamples;
    attach = true;
  }
  return !depth && ply === tiles.length && !/\S/u.test(pgn.slice(end)) && samples.some(Boolean)
    ? Object.freeze(samples) : noSamples;
}

export function pgnClockDisplay(sample) {
  const seconds = Math.floor(sample.remainingMs / 1000);
  const full = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  const digits = 3 - Math.log10(sample.precisionMs);
  return digits ? full + '.' + String(sample.remainingMs % 1000).padStart(3, '0').slice(0, digits) : full;
}
