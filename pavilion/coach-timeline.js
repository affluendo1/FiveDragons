/** BestMove 4.2 reference integration: deterministic selection, not a chess engine.
 * Import the JSON bank and supply verified facts. No network, no timers, no invented PGN events.
 */
export function hash32(text) {
  let h = 2166136261;
  for (const c of String(text)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  // Final avalanche avoids correlated rolls for adjacent ply strings.
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return h >>> 0;
}
export function scheduleAbsence({gameId, plyCount, terminalPly = null, probability = 0.01}) {
  if (!Number.isInteger(plyCount) || plyCount < 0) throw new Error('Invalid ply count');
  if (terminalPly !== null && (!Number.isInteger(terminalPly) || terminalPly < 0 || terminalPly > plyCount)) throw new Error('Invalid terminal ply');
  const out = Array(plyCount + 1).fill('normal');
  let returnAt = null;
  for (let ply = 1; ply <= plyCount; ply++) {
    if (ply === terminalPly) {
      if (returnAt !== null) out[ply] = 'return-terminal';
      returnAt = null; break;
    }
    if (returnAt !== null) {
      if (ply < returnAt) {out[ply] = 'silent'; continue;}
      out[ply] = 'return'; returnAt = null; continue;
    }
    const roll = hash32(`${gameId}|4.2|uninterested|${ply}|absence`) / 4294967296;
    if (roll < probability) {out[ply] = 'departure'; returnAt = ply + 7;}
  }
  return out;
}
export const absencePool = Object.freeze({departure:'uninterested-departure',return:'uninterested-return','return-terminal':'uninterested-return-terminal'});
// A non-move terminal event after a departure/silent ply should interrupt absence too.
export function absenceForEvent(schedule, atPly, terminal) {
  return terminal && ['departure','silent'].includes(schedule[atPly]) ? 'return-terminal' : 'normal';
}
const badFragment = /another playable choice|the continuation confirms|net piece gain|in the checked line|the search ranks|the engine likes|quality threshold|mover-relative|classified as|the review gives|verified continuation/i;
const fieldNames = text => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map(m=>m[1]))];
export function renderTemplate(template, fields = {}) {
  for (const name of fieldNames(template)) {
    const v = fields[name];
    if (v === null || v === undefined || (typeof v === 'string' && !v.trim()) || !['string','number'].includes(typeof v) || badFragment.test(String(v))) return null;
  }
  const rendered = template.replace(/\{(\w+)\}/g, (_,name)=>String(fields[name]));
  return badFragment.test(rendered) ? null : rendered;
}
/** verifiedFlags: map flag -> true only when validated upstream. strengths: optional 0..1
 * corroboration: optional verified supporting event count (deduplicated by episode).
 * This function does not infer checkmate, resignation or tactics from result alone.
 */
export function selectGameSummary(library, {personality, verifiedFlags = {}, fields = {}, strengths = {}, corroboration = {}}) {
  if (!library.personalities.includes(personality)) personality = library.defaultPersonality;
  const candidates = [];
  for (const preset of library.gameSummaries) {
    if (!preset.allOf.every(k=>verifiedFlags[k]===true) || (preset.noneOf||[]).some(k=>verifiedFlags[k]===true)) continue;
    const text = renderTemplate(preset.variants[personality], fields);
    if (text===null) continue;
    const strength = preset.allOf.length ? Math.min(...preset.allOf.map(k=>Number.isFinite(strengths[k])?Math.max(0,Math.min(1,strengths[k])):1)) : 0;
    const support = Number.isFinite(corroboration[preset.id]) ? Math.max(0,Math.min(2,corroboration[preset.id])) : 0;
    const score = preset.priority + strength*4 + Math.min(3,preset.allOf.length) + support;
    candidates.push({id:preset.id,text,score,category:preset.category});
  }
  candidates.sort((a,b)=>b.score-a.score || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return candidates[0] || null;
}
/** Minimal result flags only. All board/event and theme flags must be verified upstream. */
export function resultFlags(result, {plyCount, terminationKnown = false} = {}) {
  const flags={};
  if (plyCount===0) flags.zeroMoves=true;
  if (result==='1-0'||result==='0-1') {
    flags[result==='1-0'?'whiteWin':'blackWin']=true; flags.decisive=true;
    if (!terminationKnown) flags.unknownDecisive=true;
  } else if (result==='1/2-1/2') {
    flags.draw=true; if (!terminationKnown) flags.unknownDraw=true;
  } else flags.unfinished=true;
  return flags;
}
