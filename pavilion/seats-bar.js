import { faceSource } from './tile-table.js';
import { pgnClockDisplay } from './pgn-clocks.js';

export const tileWorth = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
export const opposite = side => side === 'w' ? 'b' : 'w';

export function materialBalance(hand) {
  return hand.board().flat().filter(Boolean).reduce((sum, piece) =>
    sum + tileWorth[piece.type] * (piece.color === 'w' ? 1 : -1), 0);
}

export function showSeats(container, river, bottom, names, pavilion, timed = false, recordedClocks, recordedElapsed) {
  const moves = river.tiles.slice(0, river.index);
  const balance = materialBalance(river.hand);
  const orientation = [opposite(bottom), bottom];
  const rows = Array.from(container);
  const key = JSON.stringify([river.hand.fen(), orientation, names, pavilion.pieces, timed, recordedClocks, recordedElapsed, moves.map(move => move.captured)]);
  if (rows[0].dataset.key === key) return;
  rows[0].dataset.key = key;
  rows.forEach((row, index) => {
    const side = orientation[index];
    row.className = 'seat-bar';
    row.dataset.side = side;
    row.toggleAttribute('data-active', side === river.hand.turn());
    const identity = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = names[side] || (side === bottom ? 'You' : 'Opponent');
    title.title = title.textContent;
    const sub = document.createElement('small');
    sub.textContent = side === 'w' ? 'White' : 'Black';
    identity.append(title, sub);
    const tray = document.createElement('div');
    tray.className = 'seat-captures';
    tray.setAttribute('aria-label', 'Captured pieces');
    const captured = moves.filter(move => move.color === side && move.captured)
      .map(move => move.captured).sort((a, b) => tileWorth[b] - tileWorth[a]);
    for (const type of captured) {
      const img = document.createElement('img');
      img.alt = {p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen'}[type] ?? '';
      img.src = faceSource({ type, color: opposite(side) }, pavilion.pieces);
      tray.append(img);
    }
    const score = document.createElement('span');
    const advantage = balance * (side === 'w' ? 1 : -1);
    score.className = 'seat-material mono';
    score.textContent = advantage > 0 ? '+' + advantage : balance === 0 && index === 1 ? 'Even material' : '';
    if (advantage > 0) score.setAttribute('aria-label', advantage + ' points ahead in material');
    const elapsed = recordedElapsed?.color === side ? recordedElapsed : null;
    const clock = document.createElement(recordedClocks || elapsed ? 'span' : 'time');
    clock.hidden = !timed && !recordedClocks && !elapsed;
    clock.className = 'seat-clock mono';
    if (recordedClocks || elapsed) {
      const sample = recordedClocks?.[side];
      clock.textContent = sample ? pgnClockDisplay(sample) : elapsed ? pgnClockDisplay(elapsed) + ' spent' : '—';
      const remaining = sample ? 'Recorded time after last move: ' + pgnClockDisplay(sample) : 'Recorded clock unavailable';
      const label = elapsed ? remaining + '. Recorded time spent on this move: ' + pgnClockDisplay(elapsed) : remaining;
      clock.setAttribute('aria-label', label);
      clock.title = label;
    } else clock.setAttribute('aria-label', 'Time remaining');
    row.replaceChildren(identity, tray, score, clock);
  });
}
