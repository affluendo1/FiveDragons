import { inspectMove } from './chess-evidence.js';
import { Chess } from 'chess.js';
import { tileCode } from './hand.js';
import { tileNames } from './tile-table.js';
import { tileWorth } from './seats-bar.js';

export function tileIdea(move, previous, resulting) {
  if (!move) return null;
  const hand = resulting ?? new Chess(move.after);
  const before = previous ?? new Chess(move.before);
  const shared = inspectMove(move, before, hand);
  const direct = shared.find(finding => ['back-rank-mate', 'smothered-mate', 'checkmate', 'fork', 'pin', 'skewer', 'discovered-check', 'discovered-attack'].includes(finding.id));
  if (direct) {
    const kinds = { 'back-rank-mate': 'Mate', 'smothered-mate': 'Mate', checkmate: 'Mate',
      fork: 'Fork', pin: 'Pin', skewer: 'Skewer', 'discovered-check': 'Discovered check', 'discovered-attack': 'Discovered attack' };
    return { title: direct.headline, kind: kinds[direct.id], detail: direct.explanation,
      targets: direct.id.startsWith('discovered') ? direct.squares : direct.targets.map(piece => piece.square) };
  }
  const enemies = hand.board().flat().filter(piece => piece && piece.color !== move.color);
  const targets = enemies.filter(piece => piece.type !== 'k' && tileWorth[piece.type] > tileWorth[move.piece] &&
    hand.attackers(piece.square, move.color).includes(move.to));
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
