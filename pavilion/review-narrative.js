import { Chess } from 'chess.js';
import { expectedScore } from './fortune.js';
import { tileCode } from './hand.js';
import { currentOpenings } from './openings.js';

const bands = chance => chance >= .79 ? 'w' : chance <= .21 ? 'b' : chance >= .42 && chance <= .58 ? 'equal' : null;
const turnLabel = move => move.before.split(' ')[5] + (move.color === 'w' ? '. ' : '… ') + move.san;
const side = color => color === 'w' ? 'White' : 'Black';
const reliable = (line, code) => line?.depth >= 10 && line.pv?.length && line.score &&
  (!code || line.pv[0] === code) && !line.bound && !line.score.bound;
const whiteChance = (line, mover) => mover === 'w' ? expectedScore(line.score) : 1 - expectedScore(line.score);
const finishedResults = new Set(['1-0', '0-1', '1/2-1/2']);

export function reviewNarrative(entries, moves, headers = {}) {
  const readings = moves.flatMap((move, index) => {
    const entry = entries[index];
    if (!reliable(entry?.best) || !reliable(entry?.played, tileCode(move)) ||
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
    const candidates = entry.tactical ?? [];
    const consequence = candidates.find(event => event.lifecycle === 'allowed' && (event.mating || event.mechanism === 'abandoned-defence')) ??
      candidates.find(event => event.lifecycle === 'refuted') ??
      candidates.find(event => ['missed', 'allowed'].includes(event.lifecycle));
    return [{ id: 'turn-' + ply, type: to === 'equal' ? 'equaliser' : from === 'equal' ? 'advantage' : 'reversal',
      ply, phase: entry.phase, move: turnLabel(move), from, to, beneficiary, delta, holds, consequence,
      significance: delta + holds * .065 + (consequence ? .08 : 0) }];
  });
  const episodes = [];
  const lastByEpisode = new Map(), byPly = new Map();
  for (const entry of entries) for (const event of entry.tactical ?? []) {
    if (event.lifecycle === 'continued') {
      const origin = byPly.get(event.continuedFrom);
      if (origin) origin.continuedAt = [...new Set([...(origin.continuedAt ?? []), entry.index])];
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
  const boardDraw = board?.isStalemate() || board?.isInsufficientMaterial();
  const boardResult = actualMate ? last.color === 'w' ? '1-0' : '0-1' : boardDraw ? '1/2-1/2' : null;
  const result = finishedResults.has(headers.Result) ? headers.Result : boardResult ?? '*';
  const contradictory = Boolean(boardResult && boardResult !== result);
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
  return { turns, changes, episodes, character, sustained, winner, result, contradictory,
    recovery, wasted, endgame, coverage: { compared: readings.length, plies: moves.length },
    opening: last && currentOpenings()?.identify(moves[0].before, moves),
    boardFinish: !contradictory && boardResult ? actualMate ? 'checkmate' : board.isStalemate() ? 'stalemate' : 'insufficient material' : null };
}

const intros = {
  enthusiastic: { reversals: 'The advantage changed hands more than once.', balanced: 'Both sides kept the position close for much of the game.' },
  analytical: { reversals: 'The game had multiple clear reversals.', balanced: 'Most of the positions with comparable evaluations stayed balanced.' },
  uninterested: { reversals: 'Several swings in this one.', balanced: 'Fairly even for much of it.' },
  'uninterested-but-interested': { reversals: 'I had a winner picked. More than once, apparently.', balanced: 'I kept waiting for someone to pull away. For a while, nobody did.' },
};

export function composeGameNarrative(narrative, personality, ending) {
  const { turns, character, sustained, winner, result, contradictory, opening, endgame, episodes = [] } = narrative;
  if (contradictory && !turns.length && !opening) return 'The PGN result disagrees with the terminal board position.';
  if (!turns.length && !opening && character !== 'gradual-advantage') return ending;
  const context = intros[personality]?.[character] ?? (character === 'failed-conversion'
    ? 'The advantage did not hold to the finish.' : character === 'gradual-advantage' ?
      side(winner) + ' built the advantage gradually.' : null);
  const openingLine = opening && 'The game reached the ' + opening.name + '.';
  const body = turns.map(event => {
    const { consequence, move, beneficiary, type } = event;
    const lead = side(beneficiary);
    const base = personality === 'uninterested-but-interested' ?
      type === 'equaliser' ? 'Back to even after ' + move + '. I thought that lead would last longer.' :
        'After ' + move + ', I’d rather have ' + lead + '’s position.' :
      personality === 'uninterested' ? move + '. ' + (type === 'equaliser' ? 'Even again.' : 'Advantage to ' + lead + '.') :
        personality === 'enthusiastic' && type === 'reversal' ? move + ' turned the game around for ' + lead + '.' :
          type === 'equaliser' ? 'The position returned to roughly even after ' + move + '.' :
            type === 'reversal' ? 'The advantage swung to ' + lead + ' after ' + move + '.' :
              lead + ' took the advantage after ' + move + '.';
    let detail;
    if (consequence?.mechanism === 'abandoned-defence' || consequence?.lifecycle === 'refuted') {
      detail = personality === 'uninterested' ? consequence.brief : consequence.detail;
    } else if (consequence?.lifecycle === 'missed') {
      detail = 'The stronger continuation began with ' + consequence.move + '.';
      if (consequence.mating) detail += ' It gave a mating attack.';
    } else if (consequence?.lifecycle === 'allowed' && consequence.mating === true) {
      detail = 'The mating attack starts with ' + consequence.move + ' in the checked line.';
    } else if (consequence?.lifecycle === 'allowed' && consequence.move) {
      detail = 'The opponent can use ' + consequence.move + ' in the checked line.';
    }
    return [base, detail].filter(Boolean).join(' ');
  });
  const recorded = episodes.find(event => event.lifecycle === 'executed' && event.material >= 2 &&
    event.continuedAt?.length && event.payoff && event.payoffSquare && !turns.some(turn => Math.abs(turn.ply - event.ply) <= 2));
  if (recorded && turns.length < 2 && personality !== 'uninterested') {
    const recap = 'The combination starting with ' + recorded.move + ' was completed by ' + recorded.payoff +
      ' on ' + recorded.payoffSquare + '.';
    if (!turns.length || recorded.ply > turns[0].ply) body.push(recap);
    else body.unshift(recap);
  }
  const conclusion = contradictory ? 'The PGN result disagrees with the terminal board position.' :
    !ending && winner && sustained === winner && turns.length && turns.at(-1).to === winner ?
      side(winner) + ' held the advantage through the final stretch and won.' :
      !ending && result !== '*' && turns.length ? winner ? side(winner) + ' won the game.' : 'The recorded result was a draw.' : null;
  // Keep the catalogue's actual ending voice when it describes verified termination.
  const phase = endgame && turns.length && sustained === winner && winner
    ? 'The position simplified into an endgame by ' + endgame + '.' : null;
  return [context ?? openingLine, ...body, phase, conclusion, !contradictory && ending].filter(Boolean).join(' ');
}
