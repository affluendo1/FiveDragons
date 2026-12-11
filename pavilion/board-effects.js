const timing = { easing: 'cubic-bezier(.2,.8,.3,1)' };
const rare = {
  Brilliant: { color: '#31d9bf', count: 11, reach: 11, duration: 560 },
  Great: { color: '#77bbf2', count: 7, reach: 8, duration: 440 },
  Catastrophe: { color: '#b353ff', count: 18, reach: 17, duration: 700 },
};

export function boardMoveEvents(move, hand) {
  const capture = move.captured ? move.flags.includes('e') ? move.to[0] + move.from[1] : move.to : null;
  const mate = Boolean(hand.isCheckmate());
  const king = hand.inCheck() ? hand.findPiece({ type: 'k', color: hand.turn() })[0] : null;
  return { capture, mate, king };
}

export class BoardEffects {
  constructor() {
    this.running = new Set();
  }

  animate(node, frames, duration, delay = 0, cleanup = () => {}) {
    const animation = node.animate(frames, { ...timing, duration, delay });
    const done = () => { this.running.delete(animation); cleanup(); };
    this.running.add(animation);
    animation.finished.then(done, done);
  }

  cancel() {
    for (const animation of this.running) animation.cancel();
    this.running.clear();
  }

  layer(cell, className) {
    const layer = document.createElement('span');
    layer.className = 'board-event ' + className;
    layer.setAttribute('aria-hidden', 'true');
    cell.append(layer);
    return layer;
  }

  capture(cell, source) {
    const ghost = new Image();
    ghost.src = source;
    ghost.alt = '';
    ghost.className = 'board-event board-event-capture';
    cell.append(ghost);
    this.animate(ghost, [
      { opacity: .85, transform: 'scale(.92)' }, { opacity: 0, transform: 'scale(.38)' },
    ], 230, 0, () => ghost.remove());
  }

  check(cell, mate, delay) {
    const piece = cell.firstElementChild;
    this.animate(piece, [
      { transform: 'translateX(0)' }, { transform: 'translateX(-8%) rotate(-9deg)', offset: .25 },
      { transform: 'translateX(6%) rotate(5deg)', offset: .53 },
      { transform: 'translateX(0)' },
    ], mate ? 470 : 290, delay);
    const ring = this.layer(cell, 'board-event-check');
    this.animate(ring, [
      { opacity: .6, transform: 'scale(.45)' }, { opacity: 0, transform: 'scale(1.42)' },
    ], mate ? 560 : 360, delay, () => ring.remove());
  }

  classification(cell, label, badge) {
    const profile = rare[label];
    if (!profile || !cell) return;
    const field = this.layer(cell, 'board-event-burst');
    field.dataset.quality = label.toLowerCase();
    field.style.setProperty('--particle', profile.color);
    field.style.setProperty('--burst-time', profile.duration + 'ms');
    for (let index = 0; index < profile.count; index++) {
      const angle = 2 * Math.PI * (index + .24) / profile.count;
      const particle = document.createElement('i');
      particle.style.setProperty('--x', Math.cos(angle) * profile.reach * (index % 3 + 2) / 4 + 'cqw');
      particle.style.setProperty('--y', Math.sin(angle) * profile.reach * (index % 3 + 2) / 4 + 'cqw');
      field.append(particle);
    }
    this.animate(field, [{ opacity: 1 }, { opacity: .85, offset: .4 }, { opacity: 0 }],
      profile.duration, 0, () => field.remove());
    if (badge) this.animate(badge, [
      { scale: .65 }, { scale: label === 'Catastrophe' ? 1.32 : 1.16, offset: .42 }, { scale: 1 },
    ], 340);
  }
}
