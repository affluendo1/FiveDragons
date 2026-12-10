import { Chess } from 'chess.js';
import { tileCode } from './hand.js';
import { tileNames } from './tile-table.js';
import { tileWorth } from './seats-bar.js';

export function tileIdea(move) {
  if (!move) return null;
  const hand = new Chess(move.after);
  const enemies = hand.board().flat().filter(piece => piece && piece.color !== move.color);
  const targets = enemies.filter(piece => (piece.type === 'k' || tileWorth[piece.type] > tileWorth[move.piece]) &&
    hand.attackers(piece.square, move.color).includes(move.to));
  if (targets.length >= 2) return {
    title: 'Set up a fork', kind: 'Fork', targets: targets.map(piece => piece.square),
    detail: 'The ' + tileNames[move.piece] + ' attacks ' + targets.slice(0, 2).map(piece => 'the ' + tileNames[piece.type]).join(' and ') + '.',
  };
  if ('brq'.includes(move.piece)) {
    for (const piece of enemies) {
      if ('kp'.includes(piece.type) || !hand.attackers(piece.square, move.color).includes(move.to)) continue;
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
          break;
        }
        file += dx;
        rank += dy;
      }
    }
  }
  if (move.san.endsWith('#')) return { title: 'Deliver checkmate', kind: 'Mate', detail: 'The king has no escape.' };
  if (move.promotion) return { title: 'Promote the pawn', kind: 'Promotion', detail: 'Get the pawn to the last rank.' };
  if (move.captured && tileWorth[move.captured] >= 3 &&
      !hand.isAttacked(move.to, hand.turn())) return {
    title: 'Win the ' + tileNames[move.captured], kind: 'Loose piece',
    detail: 'The capturing piece cannot be taken back on that square.',
  };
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
