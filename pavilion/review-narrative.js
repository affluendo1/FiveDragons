import { recordedEnding, positionKey } from './coach-game.js';
import { addClaim } from './coach-plan.js';
import { routes } from './coach-routes.js';
import { coachingTactic } from './coach-tactical.js';
import { Chess } from 'chess.js';
import { expectedScore } from './fortune.js';
import { tileCode } from './hand.js';
import { currentOpenings } from './openings.js';

const bands = chance => chance >= .79 ? 'w' : chance <= .21 ? 'b' : chance >= .42 && chance <= .58 ? 'equal' : null;
const turnLabel = move => move.before.split(' ')[5] + (move.color === 'w' ? '. ' : '… ') + move.san;
const side = color => color === 'w' ? 'White' : 'Black';
const reliable = (line, code) => Number.isInteger(line?.depth) && line.depth >= 10 && line.pv?.length &&
  ['cp','mate'].includes(line.score?.type) && Number.isFinite(line.score.value) &&
  (!code || line.pv[0] === code) && !line.bound && !line.score.bound;
const whiteChance = (line, mover) => mover === 'w' ? expectedScore(line.score) : 1 - expectedScore(line.score);
const finishedResults = new Set(['1-0', '0-1', '1/2-1/2']);

export function reviewNarrative(entries, moves, headers = {}) {
  const readings = moves.flatMap((move, index) => {
    const entry = entries[index];
    if (entry?.provisional || entry?.matched === false || entry?.index != null && entry.index !== index + 1 ||
        entry?.move && entry.move !== move.san || entry?.color && entry.color !== move.color || !reliable(entry?.best) || !reliable(entry?.played, tileCode(move)) ||
        Math.abs(entry.best.depth - entry.played.depth) > 4) return [];
    const before = whiteChance(entry.best, move.color);
    const after = whiteChance(entry.played, move.color);
    return [{ ply: index + 1, before, after, from: bands(before), to: bands(after), move, entry }];
  });
  const changes = readings.flatMap((point, index) => {
    const { entry, move, from, to, ply, before, after } = point;
    const delta = Math.abs(before - after);
    if (!from || !to || from === to || delta < .2) return [];
    const later = readings.slice(index + 1, index + 5).filter(item => item.ply <= ply + 5);
    const holds = later.filter(item => item.to === to).length;
    if (!holds && delta < .34 && later.length) return [];
    const beneficiary = after > before ? 'w' : 'b';
    const candidates = (entry.tactical ?? []).filter(event => event.rootFen === move.before &&
      event.continuation?.[0] === (event.lifecycle === 'missed' ? entry.best.pv[0] : move.lan));
    const relevant = coachingTactic(candidates, 'Mistake');
    const consequence = relevant ?? candidates.find(event => event.lifecycle === 'allowed' && (event.mating || event.mechanism === 'abandoned-defence')) ??
      candidates.find(event => event.lifecycle === 'refuted') ??
      candidates.find(event => ['missed', 'allowed'].includes(event.lifecycle));
    const actual = moves[ply];
    const realised = ['refuted','allowed'].includes(consequence?.lifecycle) &&
      actual?.lan && actual.lan === consequence.continuation?.[1] &&
      consequence.continuation[0] === move.lan && actual.san === consequence.reply && actual.captured &&
      ['capture-attacker','abandoned-defence','unsound-offer'].includes(consequence.mechanism)
      ? turnLabel(actual) : null;
    return [{ realised, captured:realised && actual.captured, id: 'turn-' + ply, type: to === 'equal' ? 'equaliser' : from === 'equal' ? 'advantage' : 'reversal',
      ply, phase: entry.phase, move: turnLabel(move), from, to, beneficiary, delta, holds, consequence,
      significance: delta + holds * .065 + (consequence ? .08 : 0) }];
  });
  const episodes = [];
  const lastByEpisode = new Map(), byPly = new Map();
  for (const entry of entries) for (const event of entry.tactical ?? []) {
    if (event.lifecycle === 'continued') {
      const origin = byPly.get(event.continuedFrom);
      if (origin && origin.source === 'game' && origin.status === 'verified' &&
          event.rootFen === moves[entry.index - 1]?.before && origin.continuation[origin.payoffIndex] === moves[entry.index - 1]?.lan &&
          origin.payoff === moves[entry.index - 1]?.san && origin.payoffIndex === entry.index - origin.ply &&
          event.mechanism === origin.mechanism) origin.continuedAt = [...new Set([...(origin.continuedAt ?? []), entry.index])];
      continue;
    }
    const key = event.endKey && [event.beneficiary, event.lifecycle, event.endKey, event.motifs?.join(',')].join('/');
    const previous = key && lastByEpisode.get(key);
    if (previous && entry.index - previous.ply <= 8) {
      previous.continuedAt ??= [];
      if (!previous.continuedAt.includes(entry.index)) previous.continuedAt.push(entry.index);
      continue;
    }
    const episode = { ...event, ply: entry.index };
    if (event.lifecycle === 'executed' && event.status === 'verified' && event.payoff && event.source !== 'game') continue;
    if (event.source === 'game' && (!event.continuation?.length || event.rootFen !== moves[entry.index - 1]?.before ||
      !event.continuation?.every((code, i) => code === moves[entry.index - 1 + i]?.lan))) continue;
    episodes.push(episode);
    if (key) lastByEpisode.set(key, episode);
    if (event.lifecycle === 'executed') byPly.set(entry.index, episode);
  }
  const turns = [...changes].sort((a, b) => b.significance - a.significance || a.ply - b.ply)
    .filter((event, index, all) => !all.slice(0, index).some(other => Math.abs(other.ply - event.ply) <= 2 && other.to === event.to))
    .slice(0, 2).sort((a, b) => a.ply - b.ply);
  const last = moves.at(-1);
  const board = last ? new Chess(last.after) : null;
  const actualMate = board?.isCheckmate();
  const repeats = !board ? 0 : 1 + moves.filter(move => positionKey(move.before) === positionKey(last.after)).length;
  const automatic = repeats >= 5 ? 'fivefold repetition' : Number(last?.after.split(' ')[4]) >= 150 ? 'the 75-move rule' : null;
  const boardDraw = board?.isStalemate() || board?.isInsufficientMaterial() || automatic;
  const documented = board && !actualMate && !boardDraw ? recordedEnding(headers, board, repeats) : null;
  const reason = ({ resignation:'resignation', timeout:'time forfeit', timeDraw:'a time draw',
    agreedDraw:'agreement', abandonment:'abandonment', adjudication:'adjudication',
    threefold:'threefold repetition', fiftyMove:'the fifty-move rule' })[documented?.flag];
  const boardResult = actualMate ? last.color === 'w' ? '1-0' : '0-1' : boardDraw ? '1/2-1/2' : null;
  const result = finishedResults.has(headers.Result) ? headers.Result : boardResult ?? '*';
  const contradictory = Boolean(boardResult && boardResult !== result);
  const metadataConflict = !contradictory && !!boardResult &&
    /\b(?:resign\w*|on time|time forfeit|flagged|agreement|abandon\w*)\b/i.test(headers.Termination ?? '');
  const winner = result === '1-0' ? 'w' : result === '0-1' ? 'b' : null;
  const tail = readings.slice(-5);
  const sustained = tail.length >= 4 && tail.at(-1).ply >= moves.length - 2 &&
    tail.every((point, i) => point.to === tail[0].to && (!i || point.ply - tail[i - 1].ply <= 2)) ? tail[0].to : null;
  const phaseEntry = entries.find((entry, index) => entry.phase === 'Endgame' && index > 2 &&
    entries.slice(index, index + 4).length === 4 && entries.slice(index, index + 4).every(later => later.phase === 'Endgame'));
  const endgame = phaseEntry && moves[phaseEntry.index - 1] ? turnLabel(moves[phaseEntry.index - 1]) : null;
  const supported = readings.length >= 6 && readings.length >= moves.length * .55;
  const firstClear = readings.find(point => point.to === 'w' || point.to === 'b');
  const recovery = [...changes].reverse().find(event => event.to === winner &&
    readings.some(point => point.ply < event.ply && point.to && point.to !== 'equal' && point.to !== winner));
  const wasted = changes.find(event => event.type === 'equaliser' && (result === '1/2-1/2' || event.from !== winner));
  const accumulated = winner && sustained === winner && !changes.length && firstClear &&
    readings.filter(point => point.ply >= firstClear.ply && point.to === winner).length >= 6;
  const character = actualMate && !contradictory && moves.length < 16 ? 'short-mate' :
    changes.filter(event => event.type === 'reversal').length >= 2 ? 'reversals' :
      winner && sustained === winner && recovery ? 'comeback' :
        wasted && result === '1/2-1/2' ? 'failed-conversion' :
          changes.length === 1 && winner && sustained === winner && changes[0].to === winner ? 'decisive-swing' :
            accumulated ? 'gradual-advantage' :
              winner && sustained === winner ? 'conversion' :
                supported && readings.filter(point => point.to === 'equal').length / readings.length >= .7 ? 'balanced' : 'mixed';
  return { termination: reason, metadataConflict, turns, changes, episodes, character, sustained, winner, result, contradictory,
    recovery, wasted, endgame, enteredEndgame: Boolean(phaseEntry && entries.slice(0,phaseEntry.index - 1)
      .some(entry => ['Opening','Middlegame'].includes(entry.phase))), coverage: { compared: readings.length, plies: moves.length },
    opening: last && currentOpenings()?.identify(moves[0].before, moves),
    boardFinish: !contradictory && boardResult ? actualMate ? 'checkmate' : board.isStalemate() ? 'stalemate' : board.isInsufficientMaterial() ? 'insufficient material' : automatic : null };
}

// A summary timeline is built from the immutable report, never the displayed
// variation. Transitions use the next turn's proof, with no inferred causation.
export function planSummary(narrative, moves, voice) {
  const { character, contradictory, metadataConflict, turns, result, boardFinish, winner } = narrative;
  const root = [moves[0]?.before, ...moves.map(tileCode)].join(' ');
  const plan = { root, episode: root, ply: moves.length, voice, branch: 'recorded', origin: 'recorded',
    consumer: 'summary', tense: 'summary', rejected: [], claims: [], requiredAtoms: [] };
  if (contradictory || metadataConflict || !moves.length) return plan;
  if (character === 'short-mate') {
    addClaim(plan, 'narrative.short-mate', 'verified', { result, finish: boardFinish,
      turningMove: turnLabel(moves.at(-1)), beneficiary: side(winner) }, ['finish'], moves.length);
    return plan;
  }
  if (narrative.endgame && narrative.enteredEndgame && character === 'mixed' && !turns.length)
    addClaim(plan, 'narrative.endgame-transition', 'verified', {}, ['character']);
  if (routes['narrative.' + character]) addClaim(plan, 'narrative.' + character, 'engine-supported', {}, ['character']);
  for (const [i, turn] of turns.entries()) {
    const values = { turningMove: turn.move, beneficiary: side(turn.beneficiary) };
    addClaim(plan, 'narrative.' + turn.type, 'engine-supported', values, ['turn'], turn.ply);
    if (i) addClaim(plan, 'narrative.' + turn.type, 'engine-supported', values, ['transition'], turn.ply - .5);
  }
  const completed = narrative.episodes.find(event => event.lifecycle === 'executed' && event.status === 'verified' &&
    event.continuedAt?.includes(event.ply + event.payoffIndex) && event.source === 'game' && event.payoff && event.payoffSquare);
  if (completed && !turns.length) addClaim(plan, 'narrative.tactical-episode', 'verified',
    { turningMove: turnLabel(moves[completed.ply - 1]), beneficiary: side(completed.beneficiary),
      payoffMove: completed.payoff, payoffSquare: completed.payoffSquare }, ['episode'], completed.ply);
  return plan;
}

function voiceText(voice, enthusiastic, analytical, dry, spectator) {
  return ({ enthusiastic, analytical, uninterested: dry, 'uninterested-but-interested': spectator })[voice] ?? analytical;
}

function finishText(n, voice) {
  if (n.contradictory) return 'The PGN result disagrees with the terminal board position.';
  if (n.result === '*') return '';
  const winner = n.winner && side(n.winner);
  const how = n.boardFinish || n.termination;
  const result = winner ? winner + ' won' : 'The recorded result was a draw';
  const conclusion = result + (how ? ' by ' + how : '') + '.';
  if (n.metadataConflict) return conclusion + ' The termination tag conflicts with the board.';
  if (how || !winner || n.sustained !== n.winner) return conclusion;
  return voiceText(voice, winner + ' kept the advantage down the stretch and converted it.',
    winner + ' remained ahead in the final positions analysed and won.', winner + ' held on and won.',
    'I kept waiting for another twist. ' + winner + ' stayed ahead and took the point.');
}

function causeText(event, voice) {
  const cause = event.consequence;
  if (!cause) return '';
  const { realised } = event;
  if (realised) {
    if(cause.mechanism==='unsound-offer' && event.captured==='r')
      return voiceText(voice,'Look at how '+realised+' takes the rook.',
        realised+' captured the rook.',realised+' took the rook.', 'The rook left the premises with '+realised+'.');
    const effect = cause.mechanism === 'abandoned-defence' ? 'the defender stopped guarding ' + cause.target :
      cause.mechanism === 'capture-attacker' ? 'the attacker was exposed' : 'the offer was left open';
    return voiceText(voice, 'Watch what changed here. Once ' + effect + ', ' + realised + ' took advantage.',
      'After ' + effect + ', the reply was ' + realised + '.', realised + ' followed immediately.',
      'That was the problem. ' + realised + ' landed on the very next move.');
  }
  if (cause.mechanism === 'abandoned-defence' || cause.lifecycle === 'refuted')
    return voice === 'uninterested' ? cause.brief : cause.detail;
  if (cause.lifecycle === 'missed') return voiceText(voice,
    'The chance to look for here was ' + cause.move + '.', 'The stronger continuation began with ' + cause.move + '.',
    cause.move + ' was better.', 'I’d like another look at ' + cause.move + ' there.') +
    (cause.mating ? ' It gave a mating attack.' : '');
  if (cause.lifecycle === 'allowed' && cause.mating) return 'The mating attack starts with ' + cause.move + ' in the illustrated line.';
  if (cause.lifecycle === 'allowed' && cause.move) return 'The opponent can use ' + cause.move + ' in this line.';
  return '';
}

export function composeGameNarrative(n, voice, ending, resolver, moves = [], observe) {
  const { turns, character, winner, opening, episodes = [] } = n;
  if (n.contradictory || n.metadataConflict) return finishText(n, voice);
  const close = finishText(n, voice);
  if (resolver) {
    const plan = planSummary(n, moves, voice);
    const decision = resolver.resolve(plan);
    const staged = decision.message;
    // A generic recap cannot displace the material explanation or the
    // documented result. Keep specialised legacy endings intact.
    const protectedEpisode = episodes.some(event => event.source === 'game' && event.payoff &&
      event.lifecycle === 'executed' && event.continuedAt?.includes(event.ply + event.payoffIndex));
    const complete = staged && !ending && !protectedEpisode && !turns.some(turn => turn.consequence) &&
      staged.components.filter(item => item.slot === 'turning-point').length >= turns.length;
    if (complete) {
      const conclusion = staged.components.some(item => item.slot === 'closing')
        ? side(winner) + ' won.' : close;
      const text = [staged.text, conclusion].filter(Boolean).join(' ');
      if (text.length <= 550) {
        observe?.(plan, decision, { ...staged, text });
        return text;
      }
    }
    observe?.(plan, decision);
  }
  if (character === 'short-mate' || !turns.length && ending && (n.termination || n.boardFinish)) return ending || close;
  const context = {
    reversals: voiceText(voice, 'The lead changed hands more than once.', 'There were several clear reversals.',
      'Several swings.', 'I had a winner picked. More than once, apparently.'),
    balanced: voiceText(voice, 'Both sides kept it close for much of the game.', 'Most of the positions analysed were balanced.',
      'Fairly even.', 'I kept waiting for someone to pull away. For a while, nobody did.'),
    comeback: winner && voiceText(voice, side(winner) + ' turned a difficult position around!',
      side(winner) + ' recovered from a clear disadvantage.', 'A comeback for ' + side(winner) + '.',
      'I nearly counted ' + side(winner) + ' out. Glad I stayed.'),
    'failed-conversion': voiceText(voice, 'A lead slipped away before the draw.', 'An earlier advantage disappeared.',
      'The lead didn’t last.', 'So much for that lead.'),
    'gradual-advantage': winner && side(winner) + ' sustained an advantage over several moves.',
  }[character];
  const body = turns.map((event, i) => {
    const { move, beneficiary, type } = event;
    const lead = side(beneficiary);
    const change = type === 'equaliser' ?
      voiceText(voice, move + ' brought the sides level again.', 'The position returned to roughly even after ' + move + '.',
        move + '. Even again.', 'Back to even after ' + move + '. There goes that lead.') :
      voiceText(voice, move + (type === 'reversal' ? ' turned the game around for ' : ' gave the edge to ') + lead + '.',
        type === 'reversal' ? 'The advantage swung to ' + lead + ' after ' + move + '.' : lead + ' took the advantage after ' + move + '.',
        move + '. Advantage to ' + lead + '.', (i ? 'Now' : 'After ' + move + ',') + ' I’d rather have ' + lead + '’s position' +
          (i ? ' after ' + move : '') + '.');
    return [change, causeText(event, voice)].filter(Boolean).join(' ');
  });
  const recorded = episodes.find(event => event.lifecycle === 'executed' && event.status === 'verified' &&
    event.continuedAt?.includes(event.ply + event.payoffIndex) && event.source === 'game' && event.payoff && !event.mating &&
    !turns.some(turn => turn.ply >= event.ply - 1 && turn.ply <= event.ply + event.payoffIndex));
  if (recorded && turns.length < 2 && (!ending || n.result === '*') && (recorded.material >= 2 || !turns.length)) {
    const recap = voice === 'uninterested' ? recorded.brief : voice === 'enthusiastic' ? recorded.warm ?? recorded.detail :
      voice === 'uninterested-but-interested' ? recorded.spectator ?? recorded.brief : recorded.detail;
    if (!turns.length || recorded.ply > turns[0].ply) body.push(recap);
    else body.unshift(recap);
  }
  if (!body.length && !context && ending) return ending;
  const lead = context || (opening && body.length && voice !== 'uninterested' && 'The opening was the ' + opening.name + '.');
  return [lead, ...body, ending || close].filter(Boolean).join(' ') || null;
}
