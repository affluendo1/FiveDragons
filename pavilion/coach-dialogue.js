import { Chess } from 'chess.js';
import catalogue from './coach-lines.json' with { type: 'json' };
import { boardCases, coachCase, colorName, mateCases, otherSide } from './coach-board.js';
import { reviewCases } from './coach-review-facts.js';
import { positionLines } from './coach-context-lines.js';
import { moveFields, quietPositionCases } from './coach-position.js';
import { readWind } from './open-wall.js';
import { expectedScore } from './fortune.js';
import { reviewGrade } from './review-trail.js';
import { tileNames } from './tile-table.js';

const library = catalogue.pools;
const plans = new WeakMap();
const severe = new Set(['Mistake', 'Miss', 'Blunder', 'Catastrophe']);
const observable = new Set(['defenderFrom', 'defenderSquare', 'victimSquare', 'targetSquare', 'pawnSquare', 'blockSquare',
  'target', 'target1', 'target2', 'squares', 'square', 'file', 'checks', 'cycleLine', 'distance', 'opening', 'motif', 'material']);
const exactEvents = new Set(['stalemate', 'material-draw', 'fivefold', 'threefold', 'fifty-move', 'seventy-five-move', 'resignation']);
const comparisonCases = new Set(['near-tie', 'position-close', 'position-close-lines', 'position-weaker', 'position-weaker-lines']);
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

function authored(scenario, fields, voice) {
  const versions = positionLines[scenario.id];
  if (!versions) return null;
  const facts = { ...fields, ...scenario.fields };
  const template = versions[voice === 'direct' ? 1 : 0];
  const tokens = [...template.matchAll(/\{(\w+)\}/g)];
  if (tokens.some(([, token]) => facts[token] == null || !String(facts[token]).trim())) return null;
  const text = template.replaceAll(/\{(\w+)\}/g, (_, token) => facts[token]);
  return { id: scenario.id + '/' + voice, scenario: scenario.id, perspective: 'shared', mode: 'EXPLAIN', text };
}

function groundedChoices(scenario, actor, fields, voice) {
  const custom = authored(scenario, fields, voice);
  if (custom) return [custom];
  const eligibleIds = new Set((library[scenario.id] ?? []).filter(([, , mode, , tokens]) =>
    mode !== 'HUMOUR' && mode !== 'REACTION' && (voice !== 'direct' || mode !== 'TEACH') &&
    (exactEvents.has(scenario.id) || tokens.some(token => observable.has(token)) ||
      tokens.includes('captureReply') && tokens.includes('victim') ||
      tokens.includes('reply') && tokens.includes('followup') && !comparisonCases.has(scenario.id)))
    .map(([variant]) => scenario.id + '/' + variant));
  return eligible(scenario, actor, fields).filter(line => eligibleIds.has(line.id));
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
    return { cases, fields: { ...moveFields(move), grade }, profile };
  });
}

function buildPlan(moves, facts, viewer, voice) {
  const salt = [catalogue.version, moves[0]?.before, moves.map(move => move.lan).join(' '), viewer].join('/');
  const recent = [];
  const modes = {};
  const scenarios = {};
  const messages = facts.map(({ cases, fields, profile }, index) => {
    const actor = actorFor(viewer, moves[index].color);
    const seed = salt + '/' + (index + 1);
    let line;
    for (const evidence of cases) {
      const neutral = actor === 'shared' ? neutralEvent(evidence, moves[index]) : null;
      line = neutral || choose(groundedChoices(evidence, actor, fields, voice), seed, recent, profile, false, actor, modes, true);
      if (line) break;
    }
    line ??= authored(coachCase('board-fallback'), fields, voice);
    const defence = cases.find(item => item.id === 'position-alternative-defends');
    const contrast = (severe.has(fields.grade) || fields.grade === 'Inaccuracy') &&
      !comparisonCases.has(line.scenario) && cases.find(item => item.id.startsWith('position-weaker'));
    if (defence && !comparisonCases.has(line.scenario)) {
      line.text += ' ' + authored(defence, fields, voice).text;
    } else if (contrast && !line.text.includes(contrast.fields.bestScore)) {
      const detail = authored(coachCase('review-alternative', contrast.fields), fields, voice);
      if (detail) line.text += ' ' + detail.text;
    }
    const great = fields.grade === 'Great' && !line.scenario.startsWith('great-') &&
      cases.find(item => item.id.startsWith('great-') && item.fields.runner);
    if (great) line.text += ' ' + authored(coachCase('great-gap', great.fields), fields, voice).text;
    if (['book', 'near-tie', 'position-close-lines'].includes(line.scenario)) {
      const board = cases.find(item => ['development', 'pawn-centre', 'castling', 'position-reinforces',
        'position-central-control', 'open-file', 'retreat', 'tempo'].includes(item.id));
      const detail = board && authored(board, fields, voice);
      if (detail) line.text += ' ' + detail.text;
    } else if (!comparisonCases.has(line.scenario)) {
      const near = cases.find(item => item.id === 'near-tie');
      if (near) line.text += ' ' + authored(coachCase('close-alternative', near.fields), fields, voice).text;
    }
    recent.push(line);
    if (recent.length > 10) recent.shift();
    modes[line.mode] = (modes[line.mode] ?? 0) + 1;
    scenarios[line.scenario] = (scenarios[line.scenario] ?? 0) + 1;
    return line;
  });
  return { messages, modes, scenarios };
}

export function planCoachReview(entries, moves, headers = {}, viewer = 'both', voice = 'coach') {
  let game = plans.get(entries);
  if (!game || game.moves !== moves || game.headers !== headers) {
    game = { moves, headers, perspectives: new Map(), facts: gameFacts(entries, moves, headers) };
    plans.set(entries, game);
  }
  const lens = viewer + '/' + voice;
  if (!game.perspectives.has(lens)) game.perspectives.set(lens, buildPlan(moves, game.facts, viewer, voice));
  return game.perspectives.get(lens);
}

export function coachPreview(move, line, viewer = 'both', voice = 'coach') {
  if (!move) return null;
  const variation = readWind(move.before, line?.pv ?? [move.lan], 5);
  const best = variation.moves[0];
  if (!best) return null;
  const [, reply, followup] = variation.moves;
  const fields = { ...moveFields(best), reply: reply?.san, followup: followup?.san };
  const base = authored(coachCase(followup ? 'preview-line' : reply ? 'preview-reply' : 'preview-move'), fields, voice);
  const position = boardNote(best, viewer, voice);
  return { ...base, scenario: 'best-preview', text: base.text + (position && reply ? ' ' + position.text : '') };
}

function boardNote(move, viewer = 'both', voice = 'coach') {
  const before = new Chess(move.before);
  const after = new Chess(move.after);
  const actor = actorFor(viewer, move.color);
  const cases = after.isCheckmate() ? mateCases(move, after, before)
    : [...boardCases(move, before, after), ...quietPositionCases(move, before, after)];
  const fields = moveFields(move);
  for (const scenario of cases) {
    const line = choose(groundedChoices(scenario, actor, fields, voice), 'board/' + move.before + move.san, [],
      'routine', false, actor, {}, false);
    if (line) return line;
  }
  return null;
}

export function coachBoardNote(move) {
  if (!move) return null;
  return boardNote(move)?.text ?? null;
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
