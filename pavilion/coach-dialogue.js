import { Chess } from 'chess.js';
import catalogue from './coach-lines.json' with { type: 'json' };
import { boardCases, coachCase, colorName, mateCases } from './coach-board.js';
import { positionLines } from './coach-context-lines.js';
import { reviewCases } from './coach-review-facts.js';
import { dialogueEvidence, endingEvidence, literalEvidence, openingEvidence } from './coach-v3-facts.js';
import { moveFields, positionIdea, quietPositionCases } from './coach-position.js';
import { readWind } from './open-wall.js';
import { expectedScore } from './fortune.js';
import { reviewGrade } from './review-trail.js';

const plans = new WeakMap();
const criticalGrades = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe', 'Brilliant', 'Great']);
const voiceIndex = { enthusiastic: 0, analytical: 1, uninterested: 2 };
const terminalCases = new Set(['fools-mate', 'checkmate-pattern', 'discovered-mate', 'back-rank', 'smothered-mate',
  'mate-delivered', 'stalemate', 'material-draw', 'fivefold', 'seventy-five-move']);
const contrastCases = new Set(['position-weaker', 'position-material-compared', 'near-tie', 'position-close']);
const tokenPattern = /\{(\w+)\}/g;

function hash(value) {
  let result = 2166136261;
  for (const letter of value) result = Math.imul(result ^ letter.charCodeAt(0), 16777619);
  return (result >>> 0) / 0x100000000;
}

function actorFor(viewer, mover) {
  return viewer === 'w' || viewer === 'b' ? viewer === mover ? 'your' : 'opponent' : 'shared';
}

function rendered(evidence, variant, actor, humour, template, tokens, voice) {
  if (tokens.some(token => typeof evidence.fields[token] !== 'string' && typeof evidence.fields[token] !== 'number' ||
      !String(evidence.fields[token]).trim())) return null;
  return { id: variant, scenario: evidence.id, perspective: actor, personality: voice, humour,
    text: template.replaceAll(tokenPattern, (_, key) => String(evidence.fields[key])) };
}

function wording(evidence, actor, voice, seed, recent, allowHumour) {
  const variants = (catalogue.pools[evidence.id] ?? []).flatMap(([id, personality, perspective, humour, template, tokens]) => {
    if (personality !== voice || perspective !== 'shared' && perspective !== actor || humour && !allowHumour) return [];
    const message = rendered(evidence, id, perspective, humour, template, tokens, voice);
    if (!message) return [];
    const family = message.text.toLowerCase().replace(/\b[a-h][1-8]\b/g, 'square').split(/\s+/).slice(0, 3).join(' ');
    const repeated = recent.some(previous => previous.id === id || previous.text === message.text);
    const priority = hash(seed + '/' + id) * 6 + Math.min(10, tokens.length) +
      (perspective !== 'shared' ? 7 : 0) - (repeated ? 24 : 0) - (recent.some(previous => previous.family === family) ? 4 : 0);
    return [{ ...message, family, priority }];
  });
  if (variants.length) return variants.reduce((best, next) => best.priority >= next.priority ? best : next);
  const local = positionLines[evidence.id]?.[voiceIndex[voice]];
  return local ? rendered(evidence, evidence.id + '/' + voice, 'shared', false, local,
    [...local.matchAll(tokenPattern)].map(([, field]) => field), voice) : null;
}

function bind(evidence, move, fields) {
  let id = evidence.id;
  if (id === 'material-gain' || id === 'material-loss') id = 'position-' + id;
  return dialogueEvidence({ ...evidence, id }, move, fields);
}

function positionKey(fen) {
  const fields = fen.split(' ');
  // Only a legally available en passant capture changes position identity.
  if (fields[3] !== '-' && !new Chess(fen).moves({ verbose: true }).some(tile => tile.isEnPassant())) fields[3] = '-';
  return fields.slice(0, 4).join(' ');
}

function gameFacts(entries, moves, headers) {
  const repeated = new Map();
  if (moves[0]) repeated.set(positionKey(moves[0].before), 1);
  return moves.map((move, index) => {
    const key = positionKey(move.after);
    const occurrences = (repeated.get(key) ?? 0) + 1;
    repeated.set(key, occurrences);
    const grade = reviewGrade(entries[index]) ?? 'Unrated';
    const fields = { ...moveFields(move), grade };
    const cases = reviewCases(entries[index], move, {
      prior: entries[index - 1], previousMove: moves[index - 1], index, moves, occurrences,
    });
    const terminal = cases.some(item => terminalCases.has(item.id));
    const critical = terminal || criticalGrades.has(grade);
    const opening = !critical && openingEvidence(move, index, moves, cases);
    const literal = literalEvidence(move, grade);
    const ending = index === moves.length - 1 && !terminal && endingEvidence(move, headers);
    return {
    cases: [...(opening ? [opening] : []), ...cases, literal, coachCase('position-literal')].map(item => bind(item, move, fields)),
      ending: ending && bind(ending, move, fields), critical,
      adverse: ['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe'].includes(grade),
      great: grade === 'Great',
    };
  });
}

function buildPlan(moves, facts, viewer, voice) {
  const salt = [catalogue.version, moves[0]?.before, moves.map(move => move.lan).join(' '), viewer, voice].join('/');
  const recent = [];
  const scenarios = {};
  let humour = 0;
  const humourLimit = Math.floor(moves.length * .1);
  const messages = facts.map(({ cases, ending, critical, adverse, great }, index) => {
    const actor = actorFor(viewer, moves[index].color);
    const seed = salt + '/' + (index + 1);
    const allowHumour = voice === 'enthusiastic' && !critical && humour < humourLimit && !recent.at(-1)?.humour;
    const lineFor = (item, funny = false) => item && wording(item, actor, voice, seed, recent, funny);
    const endingLine = lineFor(ending);
    let line = voice === 'uninterested' && !critical && endingLine;
    for (const evidence of cases) {
      if (line) break;
      line = lineFor(evidence, allowHumour);
    }
    const find = (...ids) => cases.find(item => ids.includes(item.id));
    const detail = [];
    const lead = great && line.scenario.startsWith('great-alternative-') && !line.text.includes(cases[0].fields.move)
      ? lineFor(coachCase('great-played-action', find(line.scenario).fields)) : null;
    if (voice !== 'uninterested') {
      const defence = adverse && (find('position-alternative-defends') || find('position-alternative-exchange'));
      const material = adverse && find('position-material-compared');
      if (defence && line.scenario !== defence.id) detail.push(defence);
      else if (material && line.scenario === material.id) {
        detail.push(coachCase('position-actual-effect', material.fields), coachCase('position-best-effect', material.fields));
      } else if (material?.fields?.bestEffect && !line.text.includes(material.fields.bestEffect.split(' ')[0])) {
        detail.push(coachCase('position-best-effect', material.fields));
      }
      if (adverse && !detail.length && !contrastCases.has(line.scenario)) {
        const stronger = find('position-weaker');
        if (stronger && !line.text.includes(stronger.fields.best)) detail.push(coachCase('position-preferred', stronger.fields));
      }
      if (great && !line.scenario.startsWith('great-') && !terminalCases.has(line.scenario)) {
        detail.push(find('great-alternative-mate', 'great-alternative-threat', 'great-alternative-capture',
          'great-follow-through'));
      }
      if (!critical && !contrastCases.has(line.scenario)) {
        const near = find('near-tie', 'position-close');
        if (near?.fields.best && !line.text.includes(near.fields.best)) detail.push(coachCase('position-close-detail', near.fields));
      }
    }
    const notes = detail.filter(Boolean).map(item => lineFor(item)?.text).filter(text => text && !line.text.includes(text))
      .slice(0, critical && !endingLine ? 2 : 1);
    if (endingLine && endingLine !== line) notes.push(endingLine.text);
    const picked = { ...line, text: [lead?.text, line.text, ...notes].filter(Boolean).join(' ') };
    if (picked.humour) humour++;
    recent.push(picked);
    if (recent.length > 10) recent.shift();
    scenarios[picked.scenario] = (scenarios[picked.scenario] ?? 0) + 1;
    return picked;
  });
  return { messages, scenarios, humour, humourLimit };
}

export function planCoachReview(entries, moves, headers = {}, viewer = 'both', personality = catalogue.defaultPersonality) {
  const voice = catalogue.personalities.includes(personality) ? personality : catalogue.defaultPersonality;
  let game = plans.get(entries);
  if (!game || game.moves !== moves || game.headers !== headers) {
    game = { moves, headers, perspectives: new Map(), facts: gameFacts(entries, moves, headers) };
    plans.set(entries, game);
  }
  const lens = viewer + '/' + voice;
  if (!game.perspectives.has(lens)) game.perspectives.set(lens, buildPlan(moves, game.facts, viewer, voice));
  return game.perspectives.get(lens);
}

export function coachPreview(move, line, viewer = 'both', voice = catalogue.defaultPersonality) {
  if (!move) return null;
  const variation = readWind(move.before, line?.pv ?? [move.lan], 5);
  const [best, reply, followup] = variation.moves;
  if (!best) return null;
  const board = boardCases(best);
  const action = positionIdea(best, board);
  const fields = { ...moveFields(best), best: best.san, playedAction: action ?? moveFields(best).boardAction,
    bestBenefit: action && infinitive(action),
    bestLine: variation.moves.map(tile => tile.san).join(' '), reply: reply?.san,
    effect: reply && positionIdea(reply, undefined, true), recorded: move.san, move: best.san };
  const actor = actorFor(viewer, move.color);
  const seed = best.before + best.san;
  const first = best.lan !== move.lan && (action || voice === 'uninterested')
    ? wording(coachCase('best-preview', { ...fields, move: move.san }), actor, voice, seed, [], false) : null;
  const base = first || wording(coachCase('position-preview', fields), actor, voice, seed, [], false);
  const detail = !first && voice !== 'uninterested' && reply && wording(coachCase('position-reply', fields), actor, voice, seed, [], false);
  return { ...base, scenario: 'best-preview', text: [base.text, detail?.text].filter(Boolean).join(' ') };
}

function infinitive(action) {
  return action.replace(/^(attacks|pins|captures|promotes|checks|adds|occupies|delivers)\b/,
    verb => verb === 'occupies' ? 'occupy' : verb.slice(0, -1));
}

export function coachBoardNote(move) {
  if (!move) return null;
  const before = new Chess(move.before), after = new Chess(move.after);
  const cases = after.isCheckmate() ? mateCases(move, after, before)
    : [...boardCases(move, before, after), ...quietPositionCases(move, before, after)];
  const fields = moveFields(move);
  for (const scenario of cases) {
    const line = wording(bind(scenario, move, fields), 'shared', catalogue.defaultPersonality, move.before + move.san, [], false);
    if (line) return line.text;
  }
  return null;
}

export function coachSummary(entries, headers, moves, voice = catalogue.defaultPersonality) {
  const winner = headers.Result === '1-0' ? 'w' : headers.Result === '0-1' ? 'b' : null;
  const tail = entries.slice(-12);
  if (!winner || tail.length < 8 || !tail.every(entry => {
    if (entry.terminal) return entry.terminal === 'mate' && entry.color === winner;
    if (entry.played?.depth < 10 || !entry.played?.score) return false;
    const chance = entry.afterChance ?? expectedScore(entry.played.score);
    return (entry.color === winner ? chance : 1 - chance) >= .86;
  })) return null;
  const first = moves[moves.length - tail.length], last = moves.at(-1);
  if (!first || !last) return null;
  const fields = { ...moveFields(last), turningMove: moveFields(first).numberedMove, winnerColor: colorName(winner),
    result: headers.Result, playedGoal: last.san.endsWith('#') ? 'checkmate' : null };
  return wording(coachCase('summary-conversion', fields), 'shared', voice, first.before, [], false)?.text;
}

export function coachHighlight(entry, move, largestSwing, viewer, voice = catalogue.defaultPersonality) {
  if (!largestSwing || !move) return null;
  const evidence = reviewCases(entry, move).find(item => ['abandoned-defender-free-capture', 'position-reply-capture',
    'position-reply-check', 'position-reply-fork', 'position-reply-mate', 'mate-allowed'].includes(item.id));
  const fields = moveFields(move);
  const detail = evidence && wording(bind(evidence, move, fields), actorFor(viewer, move.color), voice, move.before, [], false);
  return wording(coachCase('summary-turning-point', { ...fields, playedReason: detail?.text.replace(/[.]$/, '') }),
    actorFor(viewer, move.color), voice, move.before, [], false)?.text ?? detail?.text;
}
