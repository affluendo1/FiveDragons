import { Chess } from 'chess.js';
import { River } from './hand.js';
import { faceSource, TileTable, tileNames } from './tile-table.js';

export function positionEditor(dialog, apply) {
  const grid = dialog.querySelector('.table');
  const side = dialog.querySelector('[name=setup-turn]');
  const palette = dialog.querySelector('.setup-pieces');
  const status = dialog.querySelector('.setup-status');
  const white = dialog.querySelector('[name=setup-white]');
  const black = dialog.querySelector('[name=setup-black]');
  const castles = [...dialog.querySelectorAll('[name=castle]')];
  let pieces, tool, settings;
  const board = new TileTable(grid, dialog.querySelector('svg'));
  board.play = () => {};
  function layout() {
    return Array.from({ length: 8 }, (_, row) => {
      let run = 0, rank = '';
      for (const file of 'abcdefgh') {
        const piece = pieces.get(file + (8 - row));
        if (!piece) { run++; continue; }
        if (run) rank += run;
        run = 0;
        rank += piece.color === 'w' ? piece.type.toUpperCase() : piece.type;
      }
      return rank + (run || '');
    }).join('/');
  }
  function paint() {
    for (const [square, cell] of board.cells) {
      const piece = pieces.get(square);
      const image = cell.firstElementChild;
      image.hidden = !piece;
      if (piece) image.src = faceSource(piece, settings.pieces);
      cell.setAttribute('aria-label', square + (piece ? ' ' + (piece.color === 'w' ? 'white ' : 'black ') + tileNames[piece.type] : ' empty'));
    }
    for (const button of palette.children) button.setAttribute('aria-pressed', String(button.dataset.tool === tool));
    status.textContent = '';
  }
  function pick(brush) { tool = brush; paint(); }
  function setFrom(hand) {
    pieces = new Map(hand.board().flat().filter(Boolean).map(piece => [piece.square, piece]));
    side.value = hand.turn();
    const rights = hand.fen().split(' ')[2];
    for (const input of castles) input.checked = rights.includes(input.value);
    paint();
  }
  grid.addEventListener('click', event => {
    const square = event.target.closest('[data-square]')?.dataset.square;
    if (!square) return;
    if (tool === 'erase') pieces.delete(square);
    else {
      const [color, type] = tool;
      if (type === 'k') for (const [tile, piece] of pieces) if (piece.color === color && piece.type === 'k') pieces.delete(tile);
      pieces.set(square, { color, type });
    }
    paint();
  });
  palette.addEventListener('click', event => {
    const brush = event.target.closest('[data-tool]')?.dataset.tool;
    if (brush) pick(brush);
  });
  dialog.addEventListener('click', event => {
    const action = event.target.closest('[data-setup]')?.dataset.setup;
    if (action === 'clear') setFrom(new Chess('8/8/8/8/8/8/8/8 w - - 0 1', { skipValidation: true }));
    if (action === 'start') setFrom(new Chess());
    if (action === 'apply') {
      try {
        const rights = castles.filter(input => input.checked).map(input => input.value).join('') || '-';
        const river = River.fromFEN([layout(), side.value, rights, '-', 0, 1].join(' '));
        river.headers = { White: white.value.trim() || '?', Black: black.value.trim() || '?' };
        dialog.close();
        apply(river);
      } catch (error) { status.textContent = error.message.replace(/^Invalid FEN: /, '') + ' Check both kings, pawns and castling rights.'; }
    }
  });
  return (river, pavilion) => {
    settings = pavilion;
    const names = river.headers;
    white.value = names.White === '?' ? '' : names.White ?? '';
    black.value = names.Black === '?' ? '' : names.Black ?? '';
    board.build(pavilion.flipped);
    palette.replaceChildren();
    for (const color of ['w', 'b']) for (const type of 'kqrbnp') {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.tool = color + type;
      button.setAttribute('aria-label', (color === 'w' ? 'White ' : 'Black ') + tileNames[type]);
      const img = document.createElement('img');
      img.alt = '';
      img.src = faceSource({ color, type }, pavilion.pieces);
      button.append(img);
      palette.append(button);
    }
    const erase = document.createElement('button');
    erase.type = 'button';
    erase.dataset.tool = 'erase';
    erase.textContent = 'Erase';
    palette.append(erase);
    tool = 'erase';
    setFrom(river.hand);
    dialog.showModal();
  };
}
