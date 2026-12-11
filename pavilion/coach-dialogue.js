import { Chess } from 'chess.js';
import catalogue from './coach-lines.json' with { type: 'json' };
import { boardCases, coachCase, colorName, mateCases, otherSide } from './coach-board.js';
import { reviewCases } from './coach-review-facts.js';
import { readWind } from './open-wall.js';
import { expectedScore } from './fortune.js';
import { reviewGrade } from './review-trail.js';
import { tileNames } from './tile-table.js';

const library = catalogue.pools;
const plans = new WeakMap();
const severe = new Set(['Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const weights = {
  critical: { OBS: 20, EXPLAIN: 40, TEACH: 35, REACTION: 5 },
  routine: { OBS: 65, EXPLAIN: 15, TEACH: 15, REACTION: 5 },
  endgame: { OBS: 65, EXPLAIN: 15, TEACH: 15, REACTION: 5 },
};

function hash(value) {
  let result = 2166136261;
  for (const letter of value) result = Math.imul(result ^ letter.charCodeAt(0), 16777619);
  return (result >>> 0) / 0x100000000;
}

function actorFor(viewer, mover) {
  return viewer === 'w' || viewer === 'b' ? viewer === mover ? 'your' : 'opponent' : 'shared';
}

function eligible(scenario, actor, fields, detail = false) {
  const facts = { ...fields, ...scenario.fields };
  return (library[scenario.id] ?? []).flatMap(([variant, perspective, mode, template, tokens]) => {
    const legalActor = perspective === actor || perspective === 'shared' || detail && perspective === 'detail';
    if (!legalActor || tokens.some(token => facts[token] == null || !String(facts[token]).trim())) return [];
    const text = template.replaceAll(/\{(\w+)\}/g, (_, token) => String(facts[token]));
    return [{ id: scenario.id + '/' + variant, scenario: scenario.id, perspective, mode, text, follow: scenario.detail }];
  });
}

function phrase(text) {
  return text.toLowerCase().replace(/[’']/g, '').replace(/\b[a-h][1-8]\b/g, 'square')
    .split(/[.!?]/)[0].match(/[a-z]+/g)?.slice(0, 4).join(' ') ?? '';
}

function choose(choices, seed, recent, profile, humour, actor, totals, balanced) {
  const allowed = choices.filter(line => (line.mode === 'HUMOUR') === humour);
  if (!allowed.length) return null;
  const mostRecent = recent.at(-1);
  const actorPreferred = actor !== 'shared' && hash(seed + '/actor') < .7;
  let result;
  let highest = -Infinity;
  for (const line of allowed) {
    const family = phrase(line.text);
    const repeated = recent.some(last => last.text === line.text || last.id === line.id);
    const recentFamily = recent.some(last => phrase(last.text) === family);
    const sameOpening = family && mostRecent && phrase(mostRecent.text).split(' ').slice(0, 2).join(' ') === family.split(' ').slice(0, 2).join(' ');
    const observed = totals[line.mode] ?? 0;
    const preference = weights[profile][line.mode] ?? 8;
    const score = hash(seed + '/' + line.id) * 32 + (actorPreferred && actor === line.perspective ? 16 : 0) +
      (balanced ? Math.min(12, preference / (observed + 2)) : preference / 12) -
      (repeated ? 120 : 0) - (recentFamily ? 35 : 0) - (sameOpening ? 30 : 0);
    if (score > highest) { result = line; highest = score; }
  }
  return result;
}

function chooseCase(cases, actor, fields, seed, recent = [], profile = 'routine', humour = false, totals = {}, reactionLimit = Infinity) {
  const compatible = cases.map(item => eligible(item, actor, fields).filter(line =>
    line.mode !== 'REACTION' || (totals.REACTION ?? 0) < reactionLimit)).filter(list => list.length);
  if (humour) {
    const funny = choose(compatible.slice(0, 3).flat(), seed, recent, profile, true, actor, totals, true);
    if (funny) return funny;
  }
  // Prefer a second compatible reason to an exact repeat, but keep decisive events on their own evidence.
  const near = profile === 'critical' ? compatible.slice(0, 1) : compatible.slice(0, 3);
  for (const lines of near) {
    const result = choose(lines, seed, recent, profile, false, actor, totals, true);
    if (result && !recent.some(item => item.id === result.id || item.text === result.text)) return result;
  }
  return choose(compatible.flat(), seed, recent, profile, false, actor, totals, false);
}

function factual(move, label) {
  const side = colorName(move.color);
  const piece = tileNames[move.piece];
  const text = label === 'Unrated' ? side + ' plays ' + move.san + '. There is no reliable comparison for this move.'
    : side + ' moves the ' + piece + ' from ' + move.from + ' to ' + move.to + '.';
  return { id: 'board/' + move.san, scenario: 'board-fallback', perspective: 'shared', mode: 'OBS', text };
}

function neutralEvent(scenario, move) {
  const fields = scenario.fields;
  const side = colorName(move.color), opponent = colorName(otherSide(move.color));
  let text;
  if (['pawn-lost-actual', 'minor-lost-actual', 'rook-won-actual', 'queen-lost-actual'].includes(scenario.id)) {
    text = side + ' wins the ' + fields.piece + ' on ' + fields.square + ' with ' + move.san + '.';
  } else if (['pawn-loss-threat', 'queen-hang', 'rook-hang', 'hanging-piece'].includes(scenario.id) && fields.reply && fields.piece) {
    text = opponent + ' can win the ' + fields.piece + ' with ' + fields.reply + '.';
  } else if (scenario.id === 'abandoned-defender-free-capture' && fields.defender && fields.victim && fields.captureReply) {
    text = move.san + ' moves the ' + fields.defender + ' away from the ' + fields.victim + ' on ' +
      fields.victimSquare + '. That allows ' + opponent + ' to play ' + fields.captureReply + '.';
  }
  return text ? { id: scenario.id + '/neutral', scenario: scenario.id, perspective: 'shared', mode: 'EXPLAIN', text } : null;
}

function gameFacts(entries, moves, headers) {
  const repeated = new Map();
  if (moves[0]) repeated.set(moves[0].before.split(' ').slice(0, 4).join(' '), 1);
  return moves.map((move, index) => {
    const key = move.after.split(' ').slice(0, 4).join(' ');
    const occurrences = (repeated.get(key) ?? 0) + 1;
    repeated.set(key, occurrences);
    const entry = entries[index];
    const grade = reviewGrade(entry) ?? 'Unrated';
    const cases = reviewCases(entry, move, { prior: entries[index - 1], previousMove: moves[index - 1], index, moves, headers, occurrences });
    const critical = severe.has(grade) || grade === 'Brilliant' || Boolean(entry?.terminal) || /#$/.test(move.san) ||
      cases.some(item => ['mate-allowed', 'catastrophe', 'stalemate', 'resignation', 'queen-lost-actual'].includes(item.id));
    const profile = critical ? 'critical' : entry?.phase === 'Endgame' ? 'endgame' : 'routine';
    return { cases, fields: { move: move.san, grade }, profile };
  });
}

function buildPlan(moves, facts, viewer) {
  const salt = [catalogue.version, moves[0]?.before, moves.map(move => move.lan).join(' '), viewer].join('/');
  const scripts = facts.map(({ cases, fields, profile }, index) => {
    const actor = actorFor(viewer, moves[index].color);
    const humour = profile !== 'critical' && cases.slice(0, 3).some(item =>
      eligible(item, actor, fields).some(line => line.mode === 'HUMOUR')) &&
      hash(salt + '/chance/' + index) < (profile === 'endgame' ? .5 : .26);
    return { actor, cases, fields, humour, profile };
  });
  const humour = new Set();
  const quota = Math.floor(moves.length * .10);
  const draft = scripts.map((script, index) => ({ ...script, index, order: hash(salt + '/slots/' + index) }))
    .filter(script => script.humour).sort((a, b) => a.order - b.order);
  for (const { index } of draft) {
    if (humour.size >= quota) break;
    if (!humour.has(index - 1) && !humour.has(index + 1)) humour.add(index);
  }

  const recent = [];
  const modes = {};
  const scenarios = {};
  const reactionLimit = Math.max(1, Math.floor(scripts.length * .05));
  const messages = scripts.map(({ cases, actor, fields, profile }, index) => {
    const seed = salt + '/' + (index + 1);
    const neutral = actor === 'shared' && cases[0] ? neutralEvent(cases[0], moves[index]) : null;
    const line = neutral || chooseCase(cases, actor, fields, seed, recent, profile, humour.has(index), modes, reactionLimit) ||
      factual(moves[index], fields.grade);
    if (line.follow && profile === 'critical' && line.mode !== 'HUMOUR' && line.text.length < 100) {
      const addition = choose(eligible(line.follow, actor, fields, true), seed + '/detail', recent, profile, false, actor, modes, true);
      if (addition && !line.text.includes(addition.text) && phrase(addition.text) !== phrase(line.text)) line.text += ' ' + addition.text;
    }
    recent.push(line);
    if (recent.length > 10) recent.shift();
    modes[line.mode] = (modes[line.mode] ?? 0) + 1;
    scenarios[line.scenario] = (scenarios[line.scenario] ?? 0) + 1;
    return line;
  });
  return { messages, modes, scenarios, humourLimit: quota };
}

export function planCoachReview(entries, moves, headers = {}, viewer = 'both') {
  let game = plans.get(entries);
  if (!game || game.moves !== moves || game.headers !== headers) {
    game = { moves, headers, perspectives: new Map(), facts: gameFacts(entries, moves, headers) };
    plans.set(entries, game);
  }
  if (!game.perspectives.has(viewer)) game.perspectives.set(viewer, buildPlan(moves, game.facts, viewer));
  return game.perspectives.get(viewer);
}

export function coachPreview(move, line, viewer = 'both') {
  if (!move) return null;
  const variation = readWind(move.before, line?.pv ?? [move.lan], 5);
  const best = variation.moves[0];
  if (!best) return null;
  const actor = best.lan === move.lan ? 'shared' : actorFor(viewer, best.color);
  const fields = { move: best.san, best: best.san, reply: variation.moves[1]?.san, followup: variation.moves[2]?.san };
  const candidates = eligible(coachCase('best-preview', fields), actor, fields);
  const compatible = best.lan === move.lan ? candidates.filter(item => item.id !== 'best-preview/shared-3') : candidates;
  return choose(compatible, 'preview/' + best.before + best.san, [], 'routine', false, actor, {}, false);
}

export function coachBoardNote(move) {
  if (!move) return null;
  const after = new Chess(move.after);
  const cases = after.isCheckmate() ? mateCases(move, after, new Chess(move.before)) : boardCases(move, new Chess(move.before), after);
  const fields = { move: move.san };
  return chooseCase(cases, 'shared', fields, 'board/' + move.before + move.san)?.text ?? null;
}

export function coachSummary(entries, headers) {
  const winner = headers.Result === '1-0' ? 'w' : headers.Result === '0-1' ? 'b' : null;
  const tail = entries.slice(-12);
  if (winner && tail.length >= 8 && tail.every(entry => {
    if (entry.terminal) return entry.terminal === 'mate' && entry.color === winner;
    if (entry.played?.depth < 10 || !entry.played?.score) return false;
    const chance = entry.afterChance ?? expectedScore(entry.played.score);
    return (entry.color === winner ? chance : 1 - chance) >= .86;
  })) {
    return chooseCase([coachCase('summary-conversion')], 'shared', {}, 'summary/' + tail.map(entry => entry.move).join(' '))?.text;
  }
  return null;
}

export function coachHighlight(entry, move, largestSwing, viewer) {
  if (!largestSwing || !move) return null;
  return chooseCase([coachCase('summary-turning-point')], actorFor(viewer, move.color), { move: move.san },
    'highlight/' + move.before + move.san)?.text;
}
