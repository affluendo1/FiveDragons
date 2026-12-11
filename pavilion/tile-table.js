import { BoardEffects, boardMoveEvents } from './board-effects.js';

const files = 'abcdefgh';
export const tileNames = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const svg = 'http://www.w3.org/2000/svg';

export function faceSource(piece, style) {
  return import.meta.env.BASE_URL + 'faces/' + style + '/' + piece.color + piece.type.toUpperCase() + '.svg';
}

function tilePoint(square, flipped) {
  const file = files.indexOf(square[0]);
  const rank = Number(square[1]);
  return flipped ? [(7 - file) * 100 + 50, (rank - 1) * 100 + 50] :
    [file * 100 + 50, (8 - rank) * 100 + 50];
}

function arrowNode(name, attributes) {
  const element = document.createElementNS(svg, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

export function arrowRoutes(arrows, flipped, style = 'ribbon') {
  const lanes = new Map();
  const occupied = new Map();
  const seen = new Set();
  const routes = [];
  for (const arrow of arrows) {
    const code = arrow.code;
    if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(code)) continue;
    const pathKey = code.slice(0, 4);
    if (seen.has(pathKey)) continue;
    seen.add(pathKey);
    const origin = code.slice(0, 2);
    const target = code.slice(2, 4);
    const [x1, y1] = tilePoint(origin, flipped);
    const [x2, y2] = tilePoint(target, flipped);
    const length = Math.hypot(x2 - x1, y2 - y1);
    if (length === 0) continue;
    const dx = (x2 - x1) / length;
    const dy = (y2 - y1) / length;
    const direction = [origin, dx.toFixed(3), dy.toFixed(3)].join('/');
    const lane = lanes.get(direction) ?? 0;
    lanes.set(direction, lane + 1);
    const offset = lane ? Math.min(34, Math.ceil(lane / 2) * 18) * (lane % 2 ? 1 : -1) : 0;
    const point = (along, across) => [
      +(x1 + dx * along - dy * across).toFixed(2),
      +(y1 + dy * along + dx * across).toFixed(2),
    ].join(' ');
    const width = style === 'bold' ? 8.5 : arrow.selected || arrow.tone === 'best' ? 6.2 : 4.6;
    const neck = length - 38;
    const tail = 24;
    const head = width + 6;
    const d = 'M' + point(tail, -width * .7) +
      ' Q' + point(length * .58, offset - width) + ' ' + point(neck, offset * .55 - width) +
      ' L' + point(neck, offset * .55 - head) + ' L' + point(length - 17, offset * .55) +
      ' L' + point(neck, offset * .55 + head) + ' L' + point(neck, offset * .55 + width) +
      ' Q' + point(length * .58, offset + width) + ' ' + point(tail, width * .7) + ' Z';
    const slot = occupied.get(target) ?? 0;
    occupied.set(target, slot + 1);
    const [bx, by] = [[28, 28], [-28, 28], [28, -28], [-28, -28], [0, 32]][Math.min(slot, 4)];
    const badge = { x: x2 + bx, y: y2 + by };
    routes.push({ ...arrow, d, badge });
  }
  return routes;
}

export function paintedArrows(layer, arrows, pavilion, labels = pavilion.arrowLabels) {
  const signature = JSON.stringify([arrows, pavilion.flipped, pavilion.arrowStyle, labels]);
  if (layer.dataset.signature === signature) return;
  layer.dataset.signature = signature;
  layer.dataset.style = pavilion.arrowStyle;
  const routes = arrowRoutes(arrows, pavilion.flipped, pavilion.arrowStyle);
  const marks = [];
  const badges = [];
  const foreground = [];
  const glass = arrowNode('defs', {});
  for (const [index, { code, d, badge, tone = 'best', label, selected }] of [...routes].reverse().entries()) {
    const pigment = layer.id + '-glass-' + index;
    const gradient = arrowNode('linearGradient', {
      id: pigment, x1: '0%', y1: '0%', x2: '85%', y2: '62%', 'data-tone': tone,
    });
    for (const [offset, opacity, tint] of [[0, .66, 'glint'], [.22, .69, 'tint'], [.65, .28, 'tint'], [1, .65, 'tint']]) {
      gradient.append(arrowNode('stop', { offset, 'stop-opacity': opacity, class: 'arrow-' + tint }));
    }
    glass.append(gradient);
    const mark = arrowNode('path', {
      d, fill: 'url(#' + pigment + ')', class: 'recommendation' + (selected ? ' is-selected' : ''),
      'data-tone': tone, 'data-move': code,
    });
    if (selected) foreground.push(mark);
    else marks.push(mark);
    if (labels && label) {
      const tag = arrowNode('g', { class: 'arrow-badge', 'data-tone': tone });
      const text = arrowNode('text', { x: badge.x, y: badge.y, 'dominant-baseline': 'central', 'text-anchor': 'middle' });
      text.textContent = label;
      tag.append(arrowNode('circle', { cx: badge.x, cy: badge.y, r: 12.5 }), text);
      badges.push(tag);
    }
  }
  layer.replaceChildren(glass, ...marks, ...foreground, ...badges);
}

const sameFace = (a, b) => a.color === b.color && a.type === b.type;
const facesOn = hand => new Map(hand?.board().flat().filter(Boolean).map(face => [face.square, face]));

function flyingTiles(previous, current, move) {
  const removed = [...previous].filter(([square, face]) => !current.has(square) || !sameFace(face, current.get(square)));
  const added = [...current].filter(([square, face]) => !previous.has(square) || !sameFace(face, previous.get(square)));
  const paths = [];
  if (move) {
    const from = removed.findIndex(([square]) => square === move.from);
    const to = added.findIndex(([square]) => square === move.to);
    if (from !== -1 && to !== -1) {
      const [[origin]] = removed.splice(from, 1);
      const [[target]] = added.splice(to, 1);
      paths.push([origin, target]);
    }
  }
  for (const [target, face] of added) {
    const [tx, ty] = tilePoint(target, false);
    let nearest = -1;
    let distance = Infinity;
    for (const [index, [origin, before]] of removed.entries()) {
      if (!sameFace(face, before)) continue;
      const [ox, oy] = tilePoint(origin, false);
      const delta = Math.hypot(tx - ox, ty - oy);
      if (delta < distance) {
        nearest = index;
        distance = delta;
      }
    }
    if (nearest !== -1) paths.push([removed.splice(nearest, 1)[0][0], target]);
  }
  return paths;
}

export class TileTable {
  constructor(table, layer, play) {
    this.table = table;
    this.layer = layer;
    this.play = play;
    this.selected = null;
    this.tabTile = 'e2';
    this.cells = new Map();
    this.animations = [];
    this.effects = new BoardEffects();
    if (!play) return;
    this.table.addEventListener('click', event => {
      if (this.ignoreClick && event.detail !== 0) return;
      const square = event.target.closest('[data-square]')?.dataset.square;
      if (square) this.choose(square);
    });
    this.table.addEventListener('keydown', event => this.keyboard(event));
    this.table.addEventListener('pointerdown', event => this.grab(event));
    window.addEventListener('pointermove', event => this.drag(event), { passive: true });
    window.addEventListener('pointerup', event => this.drop(event));
    window.addEventListener('pointercancel', event => {
      if (event.pointerId !== this.grabbed?.pointer) return;
      this.selected = this.grabbed.previousSelection;
      this.endGrab();
      this.paint();
    });
  }

  build(flipped) {
    const tiles = [];
    this.cells.clear();
    for (let row = 0; row < 8; row++) {
      for (let column = 0; column < 8; column++) {
        const square = flipped ? files[7 - column] + (row + 1) : files[column] + (8 - row);
        const button = document.createElement(this.play ? 'button' : 'div');
        if (this.play) button.type = 'button';
        button.dataset.square = square;
        button.className = 'square ' + ((row + column) % 2 ? 'square-dark' : 'square-light');
        if (row === 7) button.dataset.file = square[0];
        if (column === 0) button.dataset.rank = square[1];
        const image = document.createElement('img');
        image.className = 'piece';
        image.alt = '';
        image.draggable = false;
        image.hidden = true;
        button.append(image);
        tiles.push(button);
        this.cells.set(square, button);
      }
    }
    this.table.replaceChildren(...tiles);
  }

  show(hand, latest, pavilion, ended, animate = true) {
    const previous = this.snapshot;
    const fen = hand.fen();
    const faces = facesOn(hand);
    const oldMove = this.latest;
    const appearance = this.pavilion?.pieces !== pavilion.pieces || this.pavilion?.palette !== pavilion.palette;
    const previousFlip = this.flipped;
    const changed = previous?.fen !== fen;
    const flipped = previousFlip !== pavilion.flipped;
    this.hand = hand;
    this.snapshot = { fen, faces };
    const landing = this.landing;
    if (changed || flipped) {
      this.endGrab();
      this.landing = null;
      paintedArrows(this.layer, [], pavilion);
      this.mark(null);
    }
    this.latest = latest;
    this.pavilion = pavilion;
    this.ended = ended;
    if (flipped) {
      this.flipped = pavilion.flipped;
      this.build(this.flipped);
    }
    this.paint();
    if (changed || flipped || appearance || !pavilion.motion) this.effects.cancel();
    if (previous && (changed || flipped)) {
      for (const animation of this.animations) animation.cancel();
      this.animations = [];
      if (!animate || !pavilion.motion || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (flipped) {
        this.animations.push(this.table.animate([{ opacity: .73 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' }));
        return;
      }
      const before = previous.fen;
      const after = fen;
      const forward = latest?.before === before && latest.after === after;
      const move = forward ? latest :
        oldMove?.before === after && oldMove.after === before ? { from: oldMove.to, to: oldMove.from } : null;
      if (!move) return;
      const paths = flyingTiles(previous.faces, faces, move);
      const cellSize = this.table.clientWidth / 8;
      for (const [origin, target] of paths) {
        const [fromX, fromY] = tilePoint(origin, this.flipped);
        const [toX, toY] = tilePoint(target, this.flipped);
        const cell = this.cells.get(target);
        const image = cell.firstElementChild;
        const dropped = landing?.fen === before && origin === landing.from && target === landing.to;
        const box = dropped && cell.getBoundingClientRect();
        const dx = dropped ? landing.x - (box.left + box.width / 2) : (fromX - toX) * cellSize / 100;
        const dy = dropped ? landing.y - (box.top + box.height / 2) : (fromY - toY) * cellSize / 100;
        if (Math.hypot(dx, dy) < 1) continue;
        const animation = image.animate([
          { transform: 'translate(' + dx + 'px, ' + dy + 'px)' },
          { transform: 'translate(0, 0)' },
        ], { duration: dropped ? 135 : 210, easing: 'cubic-bezier(.18,.73,.31,1)' });
        cell.classList.add('moving-piece');
        animation.finished.catch(() => {}).finally(() => {
          if (!image.getAnimations().length) cell.classList.remove('moving-piece');
        });
        this.animations.push(animation);
      }
      if (forward) {
        const { capture, mate, king } = boardMoveEvents(move, hand);
        const victim = capture && previous.faces.get(capture);
        if (victim) this.effects.capture(this.cells.get(capture), faceSource(victim, pavilion.pieces));
        if (king) this.effects.check(this.cells.get(king), mate, capture ? 125 : 75);
      }
    }
  }

  mark(code, tone) {
    const origin = code?.slice(0, 2);
    const target = code?.slice(2, 4);
    for (const square of this.markedTiles ?? []) {
      const cell = this.cells.get(square);
      if (cell) delete cell.dataset.mark;
    }
    this.markedTiles = [origin, target].filter(Boolean);
    if (this.cells.has(origin)) this.cells.get(origin).dataset.mark = tone;
    if (this.cells.has(target)) this.cells.get(target).dataset.mark = tone;
  }

  choices(square) {
    return this.inputMoves ? this.inputMoves(square) : this.hand.moves({ square, verbose: true });
  }

  paint() {
    const options = this.selected && !this.ended && this.pavilion.legal
      ? this.choices(this.selected) : [];
    const check = this.hand.inCheck();
    for (const [square, button] of this.cells) {
      const piece = this.hand.get(square);
      const image = button.firstElementChild;
      button.classList.toggle('selected', this.selected === square);
      button.classList.toggle('last', this.pavilion.highlights && (this.latest?.from === square || this.latest?.to === square));
      button.classList.toggle('check', check && piece?.type === 'k' && piece.color === this.hand.turn());
      button.classList.toggle('target', options.some(move => move.to === square));
      button.classList.toggle('capture', Boolean(piece));
      button.classList.toggle('grabbable', !this.ended && piece?.color === (this.inputColor ?? this.hand.turn()));
      if (this.play) button.tabIndex = square === this.tabTile ? 0 : -1;
      if (this.play) button.setAttribute('aria-label', piece ? square + ', ' + (piece.color === 'w' ? 'white ' : 'black ') + tileNames[piece.type] : square + ', empty');
      image.hidden = !piece;
      if (piece) {
        const source = faceSource(piece, this.pavilion.pieces);
        if (image.getAttribute('src') !== source) image.setAttribute('src', source);
      }
    }
  }

  choose(square) {
    if (this.ended) return;
    this.landing = null;
    this.tabTile = square;
    const piece = this.hand.get(square);
    if (this.selected === square) {
      this.selected = null;
    } else if (piece?.color === (this.inputColor ?? this.hand.turn())) {
      this.selected = square;
    } else if (this.selected) {
      const moves = this.choices(this.selected).filter(move => move.to === square);
      if (moves.length) {
        this.play(moves);
        return;
      }
      this.selected = null;
    }
    this.paint();
  }

  keyboard(event) {
    const from = event.target.closest('[data-square]')?.dataset.square;
    if (!from) return;
    const stride = this.flipped ? -1 : 1;
    const offsets = { ArrowLeft: [-stride, 0], ArrowRight: [stride, 0], ArrowUp: [0, stride], ArrowDown: [0, -stride] };
    const step = offsets[event.key];
    if (!step) return;
    event.preventDefault();
    const file = files[files.indexOf(from[0]) + step[0]];
    const rank = Number(from[1]) + step[1];
    const next = file && this.cells.get(file + rank);
    if (!next) return;
    this.tabTile = next.dataset.square;
    this.paint();
    next.focus();
  }

  grab(event) {
    if (event.button !== 0 || this.grabbed) return;
    const button = event.target.closest('.grabbable');
    if (!button) return;
    const square = button.dataset.square;
    const box = button.firstElementChild.getBoundingClientRect();
    this.landing = null;
    this.grabbed = {
      button, square, pointer: event.pointerId, previousSelection: this.selected,
      x: event.clientX, y: event.clientY, width: box.width,
      offsetX: box.left + box.width / 2 - event.clientX,
      offsetY: box.top + box.height / 2 - event.clientY,
    };
    this.selected = this.tabTile = square;
    this.paint();
  }

  drag(event) {
    const grabbed = this.grabbed;
    if (!grabbed || event.pointerId !== grabbed.pointer) return;
    if (!this.ghost && Math.hypot(event.clientX - grabbed.x, event.clientY - grabbed.y) < 7) return;
    if (!this.ghost) {
      this.ghost = grabbed.button.firstElementChild.cloneNode();
      this.ghost.className = 'drag-piece';
      this.ghost.style.width = grabbed.width + 'px';
      document.body.append(this.ghost);
      grabbed.button.classList.add('drag-source');
    }
    this.ghost.style.left = event.clientX + grabbed.offsetX + 'px';
    this.ghost.style.top = event.clientY + grabbed.offsetY + 'px';
  }

  endGrab() {
    this.grabbed?.button.classList.remove('drag-source');
    this.grabbed = null;
    this.ghost?.remove();
    this.ghost = null;
  }

  drop(event) {
    const grabbed = this.grabbed;
    if (event.pointerId !== grabbed?.pointer) return;
    const dragged = Boolean(this.ghost);
    this.endGrab();
    this.ignoreClick = true;
    setTimeout(() => { this.ignoreClick = false; }, 0);
    if (!dragged) {
      if (grabbed.previousSelection === grabbed.square) this.selected = null;
      this.paint();
      return;
    }
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-square]');
    if (!target || !this.table.contains(target)) return;
    const to = target.dataset.square;
    const moves = this.choices(grabbed.square).filter(move => move.to === to);
    if (!moves.length) return;
    this.landing = { from: grabbed.square, to, fen: this.snapshot.fen,
      x: event.clientX + grabbed.offsetX, y: event.clientY + grabbed.offsetY };
    this.tabTile = to;
    this.play(moves);
  }
}
