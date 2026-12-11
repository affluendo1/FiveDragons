import { Chess } from 'chess.js';
import { tileCode } from './hand.js';
import { tileNames } from './tile-table.js';
import { tileWorth } from './seats-bar.js';

export function tileIdea(move, previous, resulting) {
  if (!move) return null;
  const hand = resulting ?? new Chess(move.after);
  const before = previous ?? new Chess(move.before);
  const enemies = hand.board().flat().filter(piece => piece && piece.color !== move.color);
  const king = enemies.find(piece => piece.type === 'k');
  if (move.san.endsWith('#')) {
    const home = king.color === 'w' ? '1' : '8';
    const shelter = enemies.filter(piece => piece.type === 'p' && piece.square[1] === (king.color === 'w' ? '2' : '7') &&
      Math.abs(piece.square.charCodeAt(0) - king.square.charCodeAt(0)) <= 1);
    const backRank = 'rq'.includes(move.piece) && king.square[1] === home && move.to[1] === home && shelter.length >= 2;
    return { title: backRank ? 'Back-rank checkmate' : 'Deliver checkmate', kind: 'Mate', targets: [king.square],
      detail: backRank ? 'The king is trapped on the back rank behind its own pawns.' : 'The king has no escape.' };
  }
  const targets = enemies.filter(piece => (piece.type === 'k' || tileWorth[piece.type] > tileWorth[move.piece]) &&
    hand.attackers(piece.square, move.color).includes(move.to));
  if (targets.length >= 2) return {
    title: 'Set up a fork', kind: 'Fork', targets: targets.map(piece => piece.square),
    detail: 'The ' + tileNames[move.piece] + ' attacks ' + targets.slice(0, 2).map(piece => 'the ' + tileNames[piece.type] + ' on ' + piece.square).join(' and ') + '.',
  };
  if ('brq'.includes(move.piece)) {
    for (const piece of enemies) {
      if (piece.type === 'p' || !hand.attackers(piece.square, move.color).includes(move.to)) continue;
      const dx = Math.sign(piece.square.charCodeAt(0) - move.to.charCodeAt(0));
      const dy = Math.sign(Number(piece.square[1]) - Number(move.to[1]));
      let file = piece.square.charCodeAt(0) + dx;
      let rank = Number(piece.square[1]) + dy;
      while (file >= 97 && file <= 104 && rank >= 1 && rank <= 8) {
        const square = String.fromCharCode(file) + rank;
        const back = hand.get(square);
        if (back) {
          if (back.color === piece.color && back.type === 'k') return {
            title: 'Pin the ' + tileNames[piece.type], kind: 'Pin', targets: [piece.square, square],
            detail: 'The ' + tileNames[piece.type] + ' is stuck in front of its king.',
          };
          if (piece.type === 'k' && back.color === piece.color && tileWorth[back.type] >= 3) return {
            title: 'Skewer the ' + tileNames[back.type], kind: 'Skewer', targets: [piece.square, square],
            detail: 'The check lines up the king with the ' + tileNames[back.type] + ' on ' + square + ' behind it.',
          };
          break;
        }
        file += dx;
        rank += dy;
      }
    }
  }
  for (const piece of enemies.filter(piece => piece.type === 'k' || tileWorth[piece.type] >= 3)) {
    const open = hand.attackers(piece.square, move.color).find(square => square !== move.to &&
      !before.attackers(piece.square, move.color).includes(square) && 'brq'.includes(hand.get(square)?.type ?? 'x'));
    if (open) {
      const check = piece.type === 'k';
      return { title: check ? 'Discovered check' : 'Discovered attack', kind: check ? 'Discovered check' : 'Discovered attack',
        targets: [open, piece.square], detail: 'Moving the ' + tileNames[move.piece] + ' opens the line from ' + open +
          ' to the ' + tileNames[piece.type] + ' on ' + piece.square + '.' };
    }
  }
  if (move.promotion) return { title: 'Promote the pawn', kind: 'Promotion', detail: 'Get the pawn to the last rank.' };
  if (move.captured && tileWorth[move.captured] >= 3 &&
      !hand.isAttacked(move.to, hand.turn())) return {
    title: 'Win the ' + tileNames[move.captured], kind: 'Loose piece',
    detail: 'The capturing piece cannot be taken back on that square.',
  };
  const threatened = targets.find(piece => piece.type !== 'k' && !before.attackers(piece.square, move.color).includes(move.from));
  if (threatened) return { title: 'Attack the ' + tileNames[threatened.type], kind: 'Tempo', targets: [threatened.square],
    detail: 'The ' + tileNames[move.piece] + ' on ' + move.to + ' attacks the ' + tileNames[threatened.type] + ' on ' + threatened.square + '.' };
  return null;
}

export function collectIdeas(fen, lines, threats) {
  const ideas = [];
  const seen = new Set();
  for (const pv of [...lines.map(line => line.pv), ...threats]) {
    const hand = new Chess(fen);
    for (const [index, code] of pv.slice(0, 2).entries()) {
      let move;
      try { move = hand.move(code); } catch { break; }
      const idea = tileIdea(move);
      const key = [move.color, tileCode(move), idea?.kind, index && pv[0]].join('/');
      if (idea && !seen.has(key)) {
        seen.add(key);
        ideas.push({ ...idea, color: move.color, move, pv: pv.slice(0, index + 1) });
      }
    }
  }
  return ideas;
}
