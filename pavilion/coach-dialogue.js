import { decisionMessage,recordedMessage } from './coach-decision.js';
import { history, signature } from './coach-diversity.js';
import { extendReview, changedCoverage, observeBoard, legalEffect } from './coach-observe.js';
import { installedCoach } from './coach-installation.js';
import { comparisonForMove, variationComparison } from './review-variation.js';
import { tacticalContinuation, episodeFact } from './review-results.js';
import { planMove, rendererVersion } from './coach-plan.js';
import { coachTrace, debugCoach } from './coach-inspector.js';
import { inspectLine } from './chess-evidence.js';
import { coachingTactic, tacticalDelivery } from './coach-tactical.js';
import { currentOpenings } from './openings.js';
import { composeGameNarrative, reviewNarrative } from './review-narrative.js';
import { Chess } from 'chess.js';
import catalogue from './coach-lines.json' with { type: 'json' };
import { boardCases, coachCase, colorName, mateCases } from './coach-board.js';
import { missedGiftEvidence, reviewCases } from './coach-review-facts.js';
import { choicesFor, composeWording, hash, repeatPenalty, safeWording, selectWording, spectator } from './coach-wording.js';
import { dialogueEvidence, endingEvidence, literalEvidence, openingEvidence } from './coach-v3-facts.js';
import { moveFields, positionIdea, quietPositionCases } from './coach-position.js';
import { readWind } from './open-wall.js';
import { gameSummaryEvidence, matingRun, positionKey, provenCase, rareMoveCases, recordedDrawEvents, recordedEnding } from './coach-game.js';
import { absencePool, scheduleAbsence, selectGameSummary } from './coach-timeline.js';
import { reviewGrade } from './review-trail.js';

const plans = new WeakMap();
const namedFinishes = new Set(['hook-mate', 'morphy-mate', 'greco-mate', 'swallows-tail-mate', 'damiano-mate', 'lolli-mate',
  'suffocation-mate', 'two-bishop-mate', 'bishop-knight-mate', 'queen-knight-mate', 'queen-bishop-mate', 'pawn-mate']);
const criticalGrades = new Set(['Inaccuracy', 'Mistake', 'Miss', 'Blunder', 'Catastrophe', 'Brilliant', 'Great']);
const terminalCases = new Set(['fools-mate', 'checkmate-pattern', 'discovered-mate', 'back-rank', 'smothered-mate',
  'mate-delivered', 'stalemate', 'material-draw', 'fivefold', 'seventy-five-move', 'en-passant-mate', 'castle-mate',
  'underpromotion-mate', 'promotion-stalemate', 'mate-converted-clean', 'mate-converted-after-delay',
  'draw-stalemate-win', 'draw-last-queens', 'draw-win-lost-actual']);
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
  'missed-free-piece', 'tactical-connection', 'skewer', 'pin', 'discovered-check', 'discovered-attack', 'underpromotion-actual',
  'en-passant-discovery', 'underpromotion-avoids-stalemate', 'underpromotion-knight-fork', 'draw-repetition-claim-available', 'draw-fifty-claim-available']);

function actorFor(viewer, mover) {
  return viewer === 'w' || viewer === 'b' ? viewer === mover ? 'your' : 'opponent' : 'shared';
}

function wording(evidence, actor, voice, seed, state = {}) {
  return selectWording(choicesFor(evidence, actor, voice, state), seed, state.ledger);
}

function bind(evidence, move, fields) {
  let id = evidence.id;
  if (id === 'material-gain' || id === 'material-loss') id = 'position-' + id;
  return { ...dialogueEvidence({ ...evidence, id }, move, fields), proof: evidence.proof };
}

function gameFacts(entries, moves, headers, run, events, openings) {
  let announced;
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
    const final = index === moves.length - 1;
    const cases = reviewCases(entry, move, { prior, previousMove, index, moves, occurrences });
    const rare = rareMoveCases(move, entry, occurrences, final ? run : null, moves, previousMove);
    const severe = criticalGrades.has(grade) && ['Blunder', 'Catastrophe', 'Miss', 'Mistake'].includes(grade);
    // Decisive evidence beats novelty on a nonterminal ply.
    if (!severe || cases.some(item => terminalCases.has(item.id))) cases.unshift(...rare);
    else cases.push(...rare);
    const finishedRecord = final && ['1-0', '0-1', '1/2-1/2'].includes(headers.Result);
    for (const [id, alternate, proof] of [
      ['threefold', 'draw-repetition-claim-available', 'threefoldClaimAvailable'],
      ['fifty-move', 'draw-fifty-claim-available', 'fiftyMoveClaimAvailable'],
    ]) {
      const at = cases.findIndex(item => item.id === id);
      if (at >= 0) {
        if (finishedRecord) cases.splice(at, 1);
        else cases.splice(at, 0, provenCase(alternate, proof));
      }
    }
    const terminal = cases.some(item => terminalCases.has(item.id));
    const namedFinish = terminal && entry?.tactical?.find(item => item.status === 'verified' && namedFinishes.has(item.mechanism));
    const tactic = namedFinish || (!terminal && grade !== 'Catastrophe' && coachingTactic(entry?.tactical, grade));
    const critical = Boolean(tactic) || terminal || criticalGrades.has(grade) || cases.some(item => significantCases.has(item.id));
    const named = !critical && !final && openings?.identify(moves[0].before, moves, index + 1);
    const distinct = named && named.ply === index + 1 && named.name !== announced?.name &&
      (!announced || named.family !== announced.family || named.variations?.length);
    const identity = distinct && coachCase(announced && announced.family === named.family ? 'opening-variation' :
      'opening-identified', { openingName: named.name });
    if (distinct) announced = named;
    const opening = identity || (!openings && !critical && openingEvidence(move, index, moves, cases));
    if (openings) {
      const legacyBook = cases.findIndex(item => item.id === 'book');
      if (legacyBook >= 0) cases.splice(legacyBook, 1);
    }
    const literal = literalEvidence(move, grade);
    const atPly = events.get(index + 1) ?? [];
    const event = final && !terminal && !atPly.some(item => item.id === 'event-draw-accepted') &&
      recordedEnding(headers, new Chess(move.after), occurrences);
    const ending = final && !terminal && !atPly.length && !event && endingEvidence(move, headers);
    const gift = !terminal && !ending && !event && missedGiftEvidence(prior, previousMove, entry, move);
    const gradeFallback = coachCase('grade-only-' + grade.toLowerCase());
    return {
      cases: [...cases, literal, gradeFallback, coachCase('position-literal')].map(item => bind(item, move, fields)),
      opening: opening && bind(opening, move, fields),
      ending: ending && bind(ending, move, fields),
      events: [...atPly, ...(event ? [event] : [])].map(item => bind(item, move, fields)), finishedRecord,
      gift: gift && bind(gift, move, fields),
      actualReply: moves[index + 1]?.san,
      claimOpen: !terminal && !ending && cases.some(item => ['threefold', 'fifty-move'].includes(item.id)),
      critical, terminal, grade, tactic, entry,
      quiet: !critical && !opening && !ending && !atPly.length && !event && !(entry?.decided && entry.afterChance < .12) &&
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

function buildPlan(moves, facts, viewer, voice, timeline, observe, resolver) {
  const salt = [catalogue.version, moves[0]?.before, moves.map(move => move.lan).join(' '), viewer, voice].join('/');
  const ledger = [];

  const scenarios = {};
  const delivery = voice === 'enthusiastic' ? routineDelivery(salt, facts) : new Map();
  const humourLimit = voice === spectator ? moves.length : Math.floor(moves.length * .25);
  let humour = 0, nearTies = 0, quietDeadpan = 0;
  const final = facts.at(-1);
  const absence = voice === 'uninterested' ? scheduleAbsence({
    gameId: [moves[0]?.before, moves.map(move => move.lan).join(' ')].join('/'),
    plyCount: moves.length, terminalPly: final?.terminal || final?.finishedRecord ? moves.length : null,
  }) : null;
  const messages = facts.map((fact, index) => {
    const { cases, opening, ending, gift, quiet, critical, terminal, adverse, grade } = fact;
    const actor = actorFor(viewer, moves[index].color);
    const seed = salt + '/' + (index + 1);
    const plan = planMove({ moves, index, entry: fact.entry, grade, voice, viewer, recent: ledger.slice(-8),
      opening, terminal, quiet: quiet && !cases.some(item =>
        item.id === 'board-new-attack' || item.id.includes('exchange') || item.id.includes('recapture') ||
        item.id === 'position-reply-capture' || item.id === 'position-material-gain'),
      expanded: Boolean(resolver || debugCoach) });
    if (resolver?.expandedReview) extendReview(plan,fact,moves,index);
    // Reactions can follow a short board fact, never substitute for it.
    plan.react = resolver?.diverse && !adverse && !terminal && !gift && !opening &&
      !fact.entry?.provisional && fact.entry?.label===grade && !plan.event &&
      !/^(Forced|Book|Catastrophe)$/.test(grade) && (critical || index===0 || hash(seed+'/reaction')<.36);
    const desired = delivery.get(index) ?? 'observation';
    const state = {
      diagnostics: debugCoach ? plan.rejected : null, quiet, actualReply: fact.actualReply, claimOpen: fact.claimOpen,
      humour: quiet && desired === 'deadpan' && humour < humourLimit && !ledger.at(-1)?.humour,
      reaction: quiet && desired === 'reaction',
    };
    const gradePool = 'grade-only-' + grade.toLowerCase();
    const byId = (...ids) => cases.find(item => ids.includes(item.id));
    const from = (item, extra = {}) => {
      if (!item) return [];
      const choices = choicesFor(item, actor, voice, {
        ...state, comparison: contrastCases.has(item.id) && Boolean(item.fields.playedBenefit),
        fallback: item.id.startsWith('grade-only-') || item.id === 'board-grade-factual', ...extra,
      });
      observe?.({ scenario: item.id, eligible: choices.map(choice => choice.id) });
      return choices;
    };
    const best = (choices, preference = '') => selectWording(choices, seed, ledger, preference);
    const boundary = item => best(from(item, { boundary: true }));
    const regular = cases.filter(item => !contrastCases.has(item.id) ||
      (adverse || !nearTies && Boolean(item.fields.playedBenefit && item.fields.bestBenefit)));
    const literal = byId('board-quiet', 'board-quiet-pawn', 'board-quiet-king', 'position-literal');
    const close = !nearTies && byId('near-tie');
    const finish = boundary(ending);
    const events = fact.events.map(boundary).filter(Boolean);
    const phase = absence?.[index + 1];
    const absenceLine = absencePool[phase] && best(from(provenCase(absencePool[phase], 'scheduledCoachAbsenceEvent'), {
      boundary: true, humour: true,
    }));
    const rareFinish = terminal && byId('castle-mate', 'en-passant-mate', 'underpromotion-mate',
      'promotion-stalemate', 'fools-mate', 'draw-last-queens', 'draw-stalemate-win');
    const tactic = !rareFinish && plan.delivery;
    const boundaryReason = phase && phase !== 'normal' ? 'legacy absence state' :
      rareFinish || grade === 'Catastrophe' || events.length || finish && !terminal ? 'legacy event or ending' : null;
    if (debugCoach && !resolver) plan.rejected.unshift({ route: 'v5', reason: 'pending approval · v4.2 default' });
    const candidate=decisionMessage(fact.entry,moves[index],voice) ||
      (!boundaryReason && !opening && !gift && recordedMessage(fact.entry,moves,index,voice));
    const reason=candidate && (plan.root?plan.validated:
      planMove({moves,index,entry:fact.entry,grade,voice,viewer,terminal,expanded:true}).validated) && candidate;
    // A reaction refers only to the recorded decision. Preserve the chess
    // explanation and never infer a missed tactic from a label alone.
    const finalGrade = resolver?.diverse && plan.validated && !boundaryReason && !terminal &&
      !gift && !opening && !fact.entry?.provisional && fact.entry?.label === grade;
    const missed = finalGrade && grade === 'Miss' && reason?.scenario.startsWith('decision-');
    if (missed) {
      plan.anchor = reason;
      plan.claims = plan.claims.filter(c=>c.route==='grade.miss');
      plan.requiredAtoms = ['reaction'];
    }
    if (missed || finalGrade && ['Mistake','Blunder'].includes(grade) && ['capture-attacker','abandoned-defence'].includes(plan.mechanism))
      plan.react = true;
    const decision = (!reason || missed) && !boundaryReason && resolver?.resolve(plan, ledger);
    if (decision) observe?.({ scenario: 'v5', eligible: [], decision });
    let line = decision?.message || reason || (tactic && best(from(tactic)));
    if (line && tactic) line.tacticalKey = tactic.key;
    // A verified recapture or real new defence is more instructive than
    // another grade reaction. Preserve specialist events and opening calls.
    if (!line && quiet && !opening && !gift && (!phase || phase==='normal') && !moves[index].promotion &&
        !moves[index].isEnPassant() && !cases.some(item=>item.id.startsWith('tactic-'))) {
      const concrete=byId('ordinary-recapture','board-new-defence','board-new-attack');
      if (concrete) line=best(from(concrete).filter(option=>repeatPenalty(option,ledger)<65));
    }
    if (!line && voice === spectator) {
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
    } else if (!line && voice === 'uninterested' && !terminal && (finish || !critical && opening)) {
      line = finish || boundary(opening);
    } else if (!line && opening) {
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
    line ??= best(from(coachCase('quiet-evidence')));
    if (quiet && !gift && !line.components && !line.tacticalKey && !absenceLine &&
        history(ledger).texts.has(line.text) && !line.scenario.startsWith('ordinary-recapture')) {
      // Stay inside the already guarded quiet lane. Never discard a causal fact.
      const pool=regular.filter(item=>quietOverlays.has(item.id)||item.id===gradePool ||
        ['position-central-control','position-king-support','position-pawn-support'].includes(item.id));
      if (line.generic || line.quietDeadpan || pool.some(item=>item.id===line.scenario))
        line=best(pool.flatMap(item=>from(item)).filter(x=>!history(ledger).texts.has(x.text)),desired)??line;
    }
    // Debug visibility and rollback must never affect a wording decision.
    // The normal fast path projects the full legal prefix only on demand.
    const validFallback=()=>plan.root ? plan.validated :
      planMove({moves,index,entry:fact.entry,grade,voice,viewer,terminal,expanded:true}).validated;
    const used=history(ledger);
    const staleJoke=line.humour && (used.ids.has(line.id)||used.shapes.has(signature(line.text).shape));
    if (!line.components && !line.tacticalKey && !absenceLine && !opening && !gift &&
        !terminal && !ending && !critical && !adverse && !events.length &&
        /^(quiet-evidence|board-quiet(-king)?|grade-only-(unrated|good|excellent|best))$/.test(line.scenario) &&
        (staleJoke||used.texts.has(line.text)) && validFallback()) {
      const move=moves[index], seen=used;
      const choices=[observeBoard(move).effect,legalEffect(move,moves[index-1]),...changedCoverage(move)]
        .filter(t=>t&&!seen.texts.has(t)&&t.length<100);
      const score=t=>seen.cost(null,t)+hash(seed+t);
      const text=choices.sort((a,b)=>score(a)-score(b))[0];
      if(text)line={id:'local/coverage',scenario:'local-coverage',perspective:'shared',personality:voice,
        canonical:text.toLowerCase(),families:[],shape:'local/coverage',text};
    }
    // An incomplete report may have a final grade but no trustworthy
    // reason. State that grade without attributing it to a nearby motif.
    if(adverse && !absenceLine && !terminal && !ending && !events.length && !gift &&
        !fact.entry.provisional && (line.scenario==='quiet-evidence' ||
          line.scenario===gradePool && staleJoke) && validFallback()){
      const text=moves[index].san+' is marked as '+(/^[AEIOU]/.test(grade)?'an ':'a ')+grade.toLowerCase()+'.';
      line={id:'local/grade',scenario:'local-grade',perspective:'shared',personality:voice,
        canonical:text.toLowerCase(),families:[],shape:'local/grade',text};
    }
    const notes = [];
    if (!line.components && !line.tacticalKey && (voice === 'enthusiastic' || voice === 'analytical')) {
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
    if (!line.components && line.tacticalKey && finish) notes.push(finish);
    const picked = phase === 'silent' ? { ...line, text: '', canonical: '', silent: true }
      : phase === 'return-terminal' && absenceLine ? { ...line, text: [absenceLine.text, line.text].join(' '),
        absenceAnnouncement: absenceLine.text }
        : absenceLine || composeWording(line, notes, ledger);
    if (events.length) picked.events = events;
    if (absenceLine) picked.absence = phase;
    if (ending && !picked.silent) picked.recordEnding = { id: ending.id, ...ending.fields };
    if (picked.humour && !absenceLine && !picked.silent) humour++;
    if (quiet && picked.quietDeadpan) quietDeadpan++;
    if (picked.scenario === 'near-tie' || picked.note?.scenario === 'position-near-idea') nearTies++;
    if (!picked.silent) {
      ledger.push(picked);
    }
    if (debugCoach || resolver) picked.trace = coachTrace(plan, picked, decision,
      boundaryReason || (!resolver ? 'v4.2 default · no production v5 approval' : undefined));
    scenarios[picked.scenario] = (scenarios[picked.scenario] ?? 0) + 1;
    return picked;
  });
  const openingEvents = (timeline.get(0) ?? []).map(item => wording(item, 'shared', voice, salt, { boundary: true })).filter(Boolean);
  return { messages, openingEvents, scenarios, humour, humourLimit, quietDeadpan, quietMoves: facts.filter(fact => fact.quiet).length };
}

function coachGame(entries, moves, headers) {
  let game = plans.get(entries);
  const openings = currentOpenings();
  if (!game || game.moves !== moves || game.headers !== headers || game.openings !== openings) {
    const run = matingRun(entries, moves, headers);
    const events = recordedDrawEvents(headers, moves);
    game = { moves, headers, openings, perspectives: new Map(), summaries: new Map(), run, events,
      facts: gameFacts(entries, moves, headers, run, events, openings) };
    plans.set(entries, game);
  }
  return game;
}

// A fresh presentation reads the original facts without entering the
// selection ledger or advancing a personality's scheduled absence.
export function reviewDetailPlan(entries, moves, headers, index, viewer, voice) {
  const game=coachGame(entries,moves,headers);
  const fact=game.facts[index];
  const plan = planMove({moves,index,viewer,voice,entry:entries[index],grade:fact.grade,
    opening:fact.opening,terminal:fact.terminal,quiet:fact.quiet});
  extendReview(plan,fact,moves,index,true);
  return {fact,plan,history:game.detailHistory??=new WeakMap()};
}

export function planCoachReview(entries, moves, headers = {}, viewer = 'both', personality = catalogue.defaultPersonality, observe, resolver = installedCoach) {
  const voice = catalogue.personalities.includes(personality) ? personality : catalogue.defaultPersonality;
  const game = coachGame(entries, moves, headers);
  if (observe || resolver && resolver !== installedCoach) return buildPlan(moves, game.facts, viewer, voice, game.events, observe, resolver);
  const lens = (resolver?.version ?? rendererVersion) + '/' + viewer + '/' + voice;
  if (!game.perspectives.has(lens)) game.perspectives.set(lens, buildPlan(moves, game.facts, viewer, voice, game.events, undefined, resolver));
  return game.perspectives.get(lens);
}

export function coachPreview(move, line, viewer = 'both', voice = catalogue.defaultPersonality, context = {}) {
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
  const episode = line && !line.bound && !line.score?.bound && inspectLine(move.before, line, { previous: context.history?.at(-1) });
  const resolver = context.resolver ?? installedCoach;
  if (resolver && episode?.connection && !line.provisional && !best.san.endsWith('#') &&
      episode.steps.every((step,i)=>step.code===line.pv[i])) {
    const history = context.history ?? [];
    const projected = planMove({ consumer:'preview', origin:'engine-preview', moves:[...history, best], index:history.length,
      entry:{ tactical:[episodeFact({ ...episode, lifecycle:'created' }, best)] }, voice, viewer, grade:'Unrated' });
    const resolved = resolver.resolve(projected);
    if (resolved.message) return { ...resolved.message, trace:coachTrace(projected, resolved.message, resolved) };
  }
  const evidence = episode?.connection;
  const linked = evidence && wording(coachCase('tactical-connection', {
    tacticalDetail: voice === 'uninterested' ? evidence.brief : evidence.detail,
  }), actor, voice, seed);
  const base = linked || first || wording(coachCase('position-preview', fields), actor, voice, seed) ||
    wording(coachCase('quiet-evidence'), actor, voice, seed);
  const detail = !linked && !first && ['enthusiastic', 'analytical'].includes(voice) && reply && wording(coachCase('position-reply', fields), actor, voice, seed);
  return base ? { ...base, scenario: 'best-preview', text: [base.text, detail?.text].filter(Boolean).join(' ') } : null;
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

function renewedMate(entries,moves,voice){
  const [error,miss,again,mate]=entries.slice(-4);
  const [first,declined,next,finish]=moves.slice(-4);
  if(!finish?.san.endsWith('#') || mate?.terminal!=='mate' || miss?.opportunity!=='mate' ||
    error?.immediateMate!==miss.best?.pv?.[0] || again?.immediateMate!==finish.lan ||
    first.after!==declined.before || declined.after!==next.before || next.after!==finish.before ||
    !decisionMessage(error,first) || !decisionMessage(miss,declined) || !decisionMessage(again,next))return;
  const played=new Chess(finish.before).move(finish.lan);
  if(played.san!==finish.san || played.after!==finish.after)return;
  const side=finish.color==='w'?'White':'Black';
  const available=new Chess(first.after).move(error.immediateMate).san;
  const lead=voice==='enthusiastic'?'A second chance! ':voice===spectator?'Apparently once was not enough. ':'';
  return lead+side+' missed '+available+' after '+first.san+' by playing '+declined.san+
    '. After '+next.san+', '+side+' finished with '+finish.san+'.';
}

export function coachSummary(entries, headers, moves, voice = catalogue.defaultPersonality, resolver = installedCoach) {
  const game = coachGame(entries, moves, headers);
  game.summaryEvidence ??= gameSummaryEvidence(entries, headers, moves, game);
  game.narrative ??= reviewNarrative(entries, moves, headers);
  if (resolver || !game.summaries.has(voice)) {
    const bank = { ...catalogue, gameSummaries: catalogue.gameSummaries.filter(preset => {
      const template = preset.variants[voice] ?? preset.variants[catalogue.defaultPersonality];
      return safeWording(template.replace(/\{\w+\}/g, 'field'));
    }) };
    const preset = selectGameSummary(bank, { ...game.summaryEvidence, personality: voice });
    const mention = !game.narrative.turns.length || (preset?.category === 'special' &&
      ['timeout', 'flag-', 'resign-', 'stalemate', 'castle-mate', 'underpromotion-mate', 'dead', 'agreement', 'ep-mate', 'threefold']
        .some(prefix => preset.id.startsWith(prefix)));
    let ending = mention ? preset?.text : null;
    if(preset?.id==='dead' && game.narrative.boardFinish==='insufficient material')
      ending='The game ended in a draw because neither side had enough material to give mate.';
    if(preset?.id==='mate-detour' && game.narrative.boardFinish==='checkmate')
      ending=renewedMate(entries,moves,voice)??ending;
    if (resolver) {
      let selected;
      const preserve = preset?.category === 'special' && !['actual-checkmate','unknown-draw','unknown-win'].includes(preset.id) || game.narrative.termination ||
        game.narrative.boardFinish && game.narrative.character !== 'short-mate';
      composeGameNarrative(game.narrative, voice, preserve ? ending : null, resolver, moves,
        (plan, decision, message) => {
          if (message) selected = { ...message, trace: coachTrace(plan, message, decision) };
        });
      if (selected) return selected;
      // Preserve the very same preset, including the non-special fallback.
    }
    const text = composeGameNarrative(game.narrative, voice, ending);
    game.summaries.set(voice, text ? { ...preset, id: preset?.id ?? 'game-narrative', text } : preset);
  }
  return game.summaries.get(voice);
}

export function coachHighlight(entry, move, largestSwing, viewer, voice = catalogue.defaultPersonality) {
  if (!largestSwing || !move) return null;
  const tactical = tacticalDelivery(coachingTactic(entry.tactical, reviewGrade(entry)), voice);
  if (tactical) return wording(tactical, actorFor(viewer, move.color), voice, move.before)?.text;
  const evidence = reviewCases(entry, move).find(item => ['abandoned-defender-free-capture', 'position-reply-capture',
    'position-reply-check', 'position-reply-fork', 'position-reply-mate', 'mate-allowed'].includes(item.id));
  const fields = moveFields(move);
  const detail = evidence && wording(bind(evidence, move, fields), actorFor(viewer, move.color), voice, move.before);
  return wording(coachCase('summary-turning-point', { ...fields, playedReason: detail?.text.replace(/[.]$/, '') }),
    actorFor(viewer, move.color), voice, move.before)?.text ?? detail?.text;
}

export function coachVariation(entry, move, personality = catalogue.defaultPersonality, comparison, continued, context = {}) {
  const voice = catalogue.personalities.includes(personality) ? personality : catalogue.defaultPersonality;
  const { moves = [move], index = 0, start = 0, origin = 'continuation', viewer='both', resolver, recent = [], ledger = recent } = context;
  comparison = comparisonForMove(comparison, move);
  const seed = ['variation',moves[0].before,moves.slice(0,index+1).map(m=>m.lan).join(' '),viewer,voice,origin].join('/');
  const fields = { ...moveFields(move), grade: reviewGrade(entry) ?? 'Unrated' };
  const plan = planMove({ consumer: 'experiment', viewer, origin, start, moves, index, entry, voice, comparison, continued, recent,
    grade: fields.grade, terminal: Boolean(entry.terminal || move.san.endsWith('#')),
    quiet: !entry.tactical?.length && ['Good','Best','Excellent','Book'].includes(fields.grade),
    expanded: Boolean(debugCoach || resolver || comparison || entry.immediateMate || entry.opportunity || entry.investment || ['Blunder','Mistake'].includes(entry.label)) });
  if (debugCoach && !resolver) plan.rejected.unshift({ route: 'v5', reason: 'pending approval · v4.2 default' });
  const reason=plan.validated && decisionMessage(entry,move,voice);
  const decision = !reason && resolver?.resolve(plan, ledger);
  let primary = reason || decision?.message || (plan.delivery && wording(plan.delivery, 'shared', voice, seed,{ledger}));
  if (!primary) {
    for (const item of reviewCases(entry, move)) {
      const fact = bind(item, move, fields);
      const line = wording(fact, 'shared', voice, seed, {
        ledger, comparison: Boolean(fact.fields.best && fact.fields.best !== move.san),
        fallback: item.id.startsWith('grade-only-'),
      });
      if (line && !line.generic) { primary = line; break; }
    }
  }
  const relationship = comparison?.context ?? comparison?.relation;
  const comparisonLine = !decision?.message && relationship && wording(coachCase('variation-' + relationship, comparison), 'shared', voice, seed,{ledger});
  let picked = !primary ? comparisonLine || wording(coachCase('quiet-evidence'), 'shared', voice, seed,{ledger}) :
    comparisonLine ? { ...primary, text: primary.text + ' ' + comparisonLine.text, note: comparisonLine } : primary;
  // The legacy comparison lane can be a single sentence for every
  // sibling. Once spent, add a concrete changed relationship if available.
  // Keep it separate from the evaluation, with no implied cause.
  if(comparisonLine && !reason && plan.validated && !plan.event && !entry.terminal &&
     history(ledger).texts.has(picked.text)){
    const seen=history(ledger);
    const cost=t=>seen.cost(null,t)+hash(seed+t);
    const extra=changedCoverage(move).filter(t=>!seen.texts.has(t) &&
      picked.text.length+t.length+1<=(voice==='uninterested'?155:voice===spectator?250:voice==='analytical'?345:285))
      .sort((a,b)=>cost(a)-cost(b))[0];
    if(extra){
      const text=extra+' '+picked.text;
      picked={...picked,text,canonical:text.toLowerCase(),shape:signature(text).shape,localObservation:extra};
    }
  }
  if (debugCoach || resolver) picked.trace = coachTrace(plan, picked, decision, !resolver ? 'v4.2 default · no production v5 approval' : undefined);
  return picked;
}

// Replay the immutable prefix in branch order. Navigation never supplies a
// previous message. A fork has its own cache and only shares raw entry objects.
const histories = new WeakMap();
export function branchCoach(trial, voice, reference, resolver = installedCoach, viewer='both') {
  const {game,start,origin,entries}=trial;
  // The session belongs to this ReviewVariations instance until clear().
  // Key each decision by the complete path, exact analysis and comparison.
  const owner=trial.coachSession??trial;
  if (!histories.has(owner)) histories.set(owner,new Map());
  const byResolver=histories.get(owner);
  if(!byResolver.has(resolver)) byResolver.set(resolver,new Map());
  const sessions=byResolver.get(resolver), key=voice+'/'+viewer;
  if (!sessions.has(key)) sessions.set(key,{ledger:[],saved:new Map()});
  const {ledger,saved}=sessions.get(key);
  const recent=[];
  let message;
  for (let index=start;index<game.index;index++) {
    const state=entries[index-start];
    if(state?.state!=='ready') return;
    const move=game.tiles[index],original=reference(game,index);
    const continued=tacticalContinuation(i=>entries[i-start]?.entry?.tactical,index,game.tiles,{recorded:false,start});
    const identity=JSON.stringify([game.root,game.tiles.slice(0,index+1).map(m=>m.lan),
      start,origin,state.entry,original,continued]);
    if (!saved.has(identity)) {
      const choice=coachVariation(state.entry,move,voice,variationComparison(state.entry,original,move),continued,
        {moves:game.tiles,index,origin,start,viewer,resolver,ledger,recent:recent.slice(-8)});
      saved.set(identity,choice);
      if(choice) ledger.push(choice);
    }
    message=saved.get(identity);
    if(message)recent.push(message);
  }
  return message;
}
