import { Chess } from 'chess.js';
import catalogue from './coach-lines.json' with { type: 'json' };
import { boardCases, coachCase, colorName, mateCases } from './coach-board.js';
import { missedGiftEvidence, reviewCases } from './coach-review-facts.js';
import { choicesFor, composeWording, hash, repeatPenalty, selectWording, spectator } from './coach-wording.js';
import { dialogueEvidence, endingEvidence, literalEvidence, openingEvidence } from './coach-v3-facts.js';
import { moveFields, positionIdea, quietPositionCases } from './coach-position.js';
import { readWind } from './open-wall.js';
import { expectedScore } from './fortune.js';
import { reviewGrade } from './review-trail.js';

const plans = new WeakMap();
const criticalGrades = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe', 'Brilliant', 'Great']);
const terminalCases = new Set(['fools-mate', 'checkmate-pattern', 'discovered-mate', 'back-rank', 'smothered-mate',
  'mate-delivered', 'stalemate', 'material-draw', 'fivefold', 'seventy-five-move']);
const contrastCases = new Set(['position-weaker', 'position-material-compared', 'near-tie', 'position-close']);
const quietOverlays = new Set(catalogue.quietOverlays);
const significantCases = new Set(['blunder-royal-fork', 'royal-fork', 'check-fork', 'fork', 'pawn-fork', 'knight-fork',
  'double-check', 'mate-allowed', 'missed-mate', 'mate-long', 'mate-two', 'mate-three', 'mate-continues',
  'mate-delayed', 'defender-mate-shortens', 'perpetual', 'perpetual-continues', 'threefold', 'fifty-move',
  'promotion', 'promotion-quiet', 'en-passant', 'minor-lost-actual', 'rook-won-actual', 'queen-lost-actual',
  'pawn-lost-actual', 'material-gain', 'material-loss', 'position-material-gain', 'position-material-loss',
  'losing-to-winning', 'losing-to-equal', 'winning-to-losing', 'equal-to-losing', 'forced', 'forced-evasion']);
const spectatorCases = new Set([...significantCases, 'great-only-winning', 'great-only-mate', 'great-only-good',
  'great-only-resistance', 'catastrophe', 'great', 'brilliant', 'abandoned-defender-free-capture',
  'missed-capture-after-defender-left', 'hanging-piece', 'queen-hang', 'rook-hang', 'miss-tactical',
  'missed-free-piece', 'skewer', 'pin', 'discovered-check', 'discovered-attack']);

function actorFor(viewer, mover) {
  return viewer === 'w' || viewer === 'b' ? viewer === mover ? 'your' : 'opponent' : 'shared';
}

function wording(evidence, actor, voice, seed, state = {}) {
  return selectWording(choicesFor(evidence, actor, voice, state), seed);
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
    const entry = entries[index];
    const grade = reviewGrade(entry) ?? 'Unrated';
    const fields = { ...moveFields(move), grade };
    const prior = entries[index - 1];
    const previousMove = moves[index - 1];
    const cases = reviewCases(entry, move, { prior, previousMove, index, moves, occurrences });
    const terminal = cases.some(item => terminalCases.has(item.id));
    const critical = terminal || criticalGrades.has(grade) || cases.some(item => significantCases.has(item.id));
    const opening = !critical && openingEvidence(move, index, moves, cases);
    const literal = literalEvidence(move, grade);
    const ending = index === moves.length - 1 && !terminal && endingEvidence(move, headers);
    const gift = !terminal && !ending && missedGiftEvidence(prior, previousMove, entry, move);
    const gradeFallback = coachCase('grade-only-' + grade.toLowerCase());
    return {
      cases: [...cases, literal, gradeFallback, coachCase('position-literal')].map(item => bind(item, move, fields)),
      opening: opening && bind(opening, move, fields),
      ending: ending && bind(ending, move, fields),
      gift: gift && bind(gift, move, fields),
      actualReply: moves[index + 1]?.san,
      claimOpen: !terminal && !ending && cases.some(item => ['threefold', 'fifty-move'].includes(item.id)),
      critical, terminal, grade,
      quiet: !critical && !opening && !ending && !(entry?.decided && entry.afterChance < .12) &&
        ['Best', 'Excellent', 'Good', 'Book', 'Unrated'].includes(grade),
      adverse: ['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe'].includes(grade),
    };
  });
}

function routineDelivery(salt, facts) {
  const targets = new Map();
  const slots = facts.flatMap((fact, index) => fact.quiet ? [index] : [])
    .sort((first, second) => hash(salt + '/quiet/' + first) - hash(salt + '/quiet/' + second));
  const deadpan = Math.min(Math.round(slots.length * .24), Math.floor(facts.length * .25));
  for (const index of slots) {
    if (targets.size >= deadpan) break;
    if (!targets.has(index - 1) && !targets.has(index + 1)) targets.set(index, 'deadpan');
  }
  let reactions = 0;
  for (const index of slots) {
    if (reactions >= Math.round(slots.length * .15)) break;
    if (!targets.has(index)) {
      targets.set(index, 'reaction');
      reactions++;
    }
  }
  return targets;
}

function buildPlan(moves, facts, viewer, voice) {
  const salt = [catalogue.version, moves[0]?.before, moves.map(move => move.lan).join(' '), viewer, voice].join('/');
  const ledger = [];
  const scenarios = {};
  const delivery = voice === 'enthusiastic' ? routineDelivery(salt, facts) : new Map();
  const humourLimit = voice === spectator ? moves.length : Math.floor(moves.length * .25);
  let humour = 0, nearTies = 0, quietDeadpan = 0;
  const messages = facts.map((fact, index) => {
    const { cases, opening, ending, gift, quiet, critical, terminal, adverse, grade } = fact;
    const actor = actorFor(viewer, moves[index].color);
    const seed = salt + '/' + (index + 1);
    const desired = delivery.get(index) ?? 'observation';
    const state = {
      quiet, actualReply: fact.actualReply, claimOpen: fact.claimOpen,
      humour: quiet && desired === 'deadpan' && humour < humourLimit && !ledger.at(-1)?.humour,
      reaction: quiet && desired === 'reaction',
    };
    const gradePool = 'grade-only-' + grade.toLowerCase();
    const byId = (...ids) => cases.find(item => ids.includes(item.id));
    const from = (item, extra = {}) => item ? choicesFor(item, actor, voice, {
      ...state, comparison: contrastCases.has(item.id) && Boolean(item.fields.playedBenefit),
      fallback: item.id.startsWith('grade-only-') || item.id === 'board-grade-factual', ...extra,
    }) : [];
    const best = (choices, preference = '') => selectWording(choices, seed, ledger, preference);
    const boundary = item => best(from(item, { boundary: true }));
    const regular = cases.filter(item => !contrastCases.has(item.id) ||
      (adverse || !nearTies && Boolean(item.fields.playedBenefit && item.fields.bestBenefit)));
    const literal = byId('board-quiet', 'board-quiet-pawn', 'board-quiet-king', 'position-literal');
    const close = !nearTies && byId('near-tie');
    const finish = boundary(ending);
    let line;
    if (voice === spectator) {
      const major = cases.filter(item => spectatorCases.has(item.id));
      const lanes = terminal ? cases
        : [ending, opening, gift, ...major, byId(gradePool) || { ...literal, id: gradePool }, ...(!critical ? [literal] : [])];
      const eligible = lanes.filter(Boolean).flatMap((item, rank) =>
        from(item, { boundary: item === ending || item === opening, gift: item === gift })
          .map(choice => ({ choice, rank })));
      const firstRank = eligible[0]?.rank;
      const inLane = eligible.filter(option => option.rank === firstRank);
      const fresh = inLane.filter(({ choice }) => repeatPenalty(choice, ledger) < 65);
      const backups = !critical && !opening && !ending ? eligible.filter(({ choice }) => repeatPenalty(choice, ledger) < 65) : [];
      line = best((fresh.length ? fresh : backups.length ? backups : inLane).map(option => option.choice));
    } else if (voice === 'uninterested' && !terminal && (finish || !critical && opening)) {
      line = finish || boundary(opening);
    } else if (opening) {
      line = boundary(opening);
    }
    if (!line && quiet && ['enthusiastic', 'uninterested'].includes(voice)) {
      const overlays = regular.filter(item => quietOverlays.has(item.id) || item.id === gradePool ||
        ['board-new-attack', 'position-pawn-support', 'position-rooks-connect'].includes(item.id));
      const options = overlays.flatMap(item => from(item));
      const lane = options.filter(choice => desired === 'deadpan' ? choice.quietDeadpan : desired === 'reaction'
        ? choice.delivery === 'reaction' : !choice.humour && choice.delivery !== 'reaction');
      const varied = lane.filter(choice => repeatPenalty(choice, ledger) < 65);
      line = best(varied.length ? varied : options.filter(choice => !choice.humour), desired);
    }
    if (!line) {
      for (const item of regular) {
        // A literal routine observation must not read as praise on a losing move.
        if (adverse && (quietOverlays.has(item.id) || item.id === 'board-new-attack')) continue;
        line = best(from(item));
        if (line) break;
      }
    }
    line ??= best(from({ ...literal, id: 'position-literal' }));
    const notes = [];
    if (voice === 'enthusiastic' || voice === 'analytical') {
      const defence = adverse && (byId('position-alternative-defends') || byId('position-alternative-exchange'));
      const material = adverse && byId('position-material-compared');
      if (finish) notes.push(finish);
      if (defence && line.scenario !== defence.id) notes.push(best(from(defence)));
      else if (material && line.scenario === material.id) {
        notes.push(best(from(coachCase('position-actual-effect', material.fields))), best(from(coachCase('position-best-effect', material.fields))));
      } else if (material?.fields?.bestEffect && !line.text.includes(material.fields.bestEffect.split(' ')[0])) {
        notes.push(best(from(coachCase('position-best-effect', material.fields))));
      }
      if (adverse && !notes.some(Boolean) && !contrastCases.has(line.scenario)) {
        const stronger = byId('position-weaker');
        if (stronger && !line.text.includes(stronger.fields.best)) notes.push(best(from(coachCase('position-preferred', stronger.fields))));
      }
      if (grade === 'Great' && !terminal && !line.scenario.startsWith('great-')) {
        notes.push(best(from(byId('great-alternative-mate', 'great-alternative-threat', 'great-alternative-capture', 'great-follow-through'))));
      }
      if (!critical && close && line.scenario !== 'near-tie' && close.fields.bestBenefit && close.fields.best !== close.fields.move) {
        notes.push(best(from(coachCase('position-near-idea', close.fields))));
      }
    }
    const picked = composeWording(line, notes, ledger);
    if (picked.humour) humour++;
    if (quiet && picked.quietDeadpan) quietDeadpan++;
    if (picked.scenario === 'near-tie' || picked.note?.scenario === 'position-near-idea') nearTies++;
    ledger.push(picked);
    scenarios[picked.scenario] = (scenarios[picked.scenario] ?? 0) + 1;
    return picked;
  });
  return { messages, scenarios, humour, humourLimit, quietDeadpan, quietMoves: facts.filter(fact => fact.quiet).length };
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
  const [best, reply] = variation.moves;
  if (!best) return null;
  const board = boardCases(best);
  const action = positionIdea(best, board);
  const fields = { ...moveFields(best), best: best.san, playedAction: action ?? moveFields(best).boardAction,
    bestBenefit: action && infinitive(action),
    bestLine: variation.moves.map(tile => tile.san).join(' '), reply: reply?.san,
    effect: reply && positionIdea(reply, undefined, true), recorded: move.san, move: best.san };
  const actor = actorFor(viewer, move.color);
  const seed = best.before + best.san;
  const first = best.lan !== move.lan && (action || ['uninterested', spectator].includes(voice))
    ? wording(coachCase('best-preview', { ...fields, move: move.san }), actor, voice, seed) : null;
  const base = first || wording(coachCase('position-preview', fields), actor, voice, seed);
  const detail = !first && ['enthusiastic', 'analytical'].includes(voice) && reply && wording(coachCase('position-reply', fields), actor, voice, seed);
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
    const line = wording(bind(scenario, move, fields), 'shared', catalogue.defaultPersonality, move.before + move.san);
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
  return wording(coachCase('summary-conversion', fields), 'shared', voice, first.before)?.text;
}

export function coachHighlight(entry, move, largestSwing, viewer, voice = catalogue.defaultPersonality) {
  if (!largestSwing || !move) return null;
  const evidence = reviewCases(entry, move).find(item => ['abandoned-defender-free-capture', 'position-reply-capture',
    'position-reply-check', 'position-reply-fork', 'position-reply-mate', 'mate-allowed'].includes(item.id));
  const fields = moveFields(move);
  const detail = evidence && wording(bind(evidence, move, fields), actorFor(viewer, move.color), voice, move.before);
  return wording(coachCase('summary-turning-point', { ...fields, playedReason: detail?.text.replace(/[.]$/, '') }),
    actorFor(viewer, move.color), voice, move.before)?.text ?? detail?.text;
}
