const dialog = document.getElementById('promotion-dialog');
const boardSelector = ':is(#table, #play-table, #practice-table) [data-square]';
let pendingSquare;
let anchor;
let clearPending;

function remember(tile) {
  if (dialog.open) return;
  const square = tile?.closest(boardSelector);
  pendingSquare = /^[a-h][18]$/.test(square?.dataset.square) ? square : null;
  clearTimeout(clearPending);
  clearPending = setTimeout(() => { pendingSquare = null; }, 0);
}

window.addEventListener('click', event => remember(event.target), true);
window.addEventListener('pointerup', event => remember(document.elementFromPoint(event.clientX, event.clientY)), true);

function place() {
  const rect = anchor?.getBoundingClientRect();
  if (!rect?.width || !rect.height || !dialog.open) return;
  const board = anchor.closest('.table').getBoundingClientRect();
  const fromBottom = rect.top > board.top + board.height / 2;
  dialog.toggleAttribute('data-promotion-reversed', fromBottom);
  dialog.style.setProperty('--promotion-x', rect.left + 'px');
  dialog.style.setProperty('--promotion-y', (fromBottom ? rect.bottom - rect.height * 4 : rect.top) + 'px');
  dialog.style.setProperty('--promotion-width', rect.width + 'px');
  dialog.style.setProperty('--promotion-height', rect.height + 'px');
  dialog.setAttribute('data-board-promotion', '');
}

const promotionSize = new ResizeObserver(place);

new MutationObserver(() => {
  if (!dialog.open) {
    promotionSize.disconnect();
    anchor = null;
    dialog.removeAttribute('data-board-promotion');
    dialog.removeAttribute('data-promotion-reversed');
    return;
  }
  anchor = pendingSquare;
  if (anchor) {
    promotionSize.observe(anchor);
    place();
    dialog.querySelector('[data-piece="q"]').focus({ preventScroll: true });
  }
}).observe(dialog, { attributes: true, attributeFilter: ['open'] });

window.addEventListener('resize', place);
window.visualViewport?.addEventListener('resize', place);
document.addEventListener('scroll', place, { capture: true, passive: true });

dialog.addEventListener('click', event => {
  if (event.target !== dialog || !anchor) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

dialog.addEventListener('keydown', event => {
  if (!anchor || !['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
  const choices = [...dialog.querySelectorAll('.promotion-choice')];
  if (dialog.hasAttribute('data-promotion-reversed')) choices.reverse();
  const position = choices.indexOf(document.activeElement);
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? choices.length - 1 :
    (position + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length;
  event.preventDefault();
  choices[next].focus({ preventScroll: true });
});
