import releaseText from '../CHANGELOG.md?raw';

for (const menu of ['board-menu', 'game-menu'].map(id => document.getElementById(id))) {
  menu.addEventListener('click', event => {
    if (event.target.closest('button') && menu.matches(':popover-open')) menu.hidePopover();
  });
}

const openings = document.getElementById('opening-results');
const openingList = openings.parentElement;
document.getElementById('opening-search').addEventListener('input', () => { openingList.scrollTop = 0; });
new MutationObserver(records => {
  for (const record of records) for (const row of record.addedNodes) {
    if (!row.matches?.('details.opening-result')) continue;
    row.name = 'opening-explorer-results';
    const label = row.querySelector('summary');
    const [eco, ...name] = label.textContent.split(' · ');
    const code = document.createElement('span');
    code.className = 'opening-code';
    code.textContent = eco;
    const title = document.createElement('span');
    title.className = 'opening-name';
    title.textContent = name.join(' · ');
    label.replaceChildren(code, title);
    row.querySelector('button').classList.add('primary');
  }

  const groups = new Map();
  for (const row of openings.querySelectorAll('.opening-result')) {
    const title = row.querySelector('.opening-name');
    const code = row.querySelector('.opening-code');
    const key = code.textContent + ' ' + title.firstChild.textContent;
    const items = groups.get(key) ?? [];
    items.push({ title, moves: row.querySelector('p').textContent.trim().split(/\s+/) });
    groups.set(key, items);
  }
  for (const items of groups.values()) {
    if (items.length < 2) continue;
    const first = items[0].moves;
    const fork = first.findIndex((token, index) => items.some(({ moves }) => moves[index] !== token));
    if (fork < 0) continue;
    for (const { title, moves } of items) {
      const variation = title.querySelector('.opening-variation') ?? document.createElement('small');
      variation.className = 'opening-variation';
      let start = Math.min(fork, moves.length - 1);
      while (start > 0 && !/^\d+\./.test(moves[start])) start--;
      variation.textContent = moves.slice(start, fork + 4).join(' ');
      title.append(variation);
    }
  }
}).observe(openings, { childList: true });

const chart = document.getElementById('review-chart');
const chartHome = document.getElementById('review-chart-home');
const graphMove = document.getElementById('graph-move');
const graphEval = document.getElementById('graph-evaluation');
const rail = document.getElementById('eval-rail');
const history = document.getElementById('history');
let svg;

const graphSize = new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  if (width && height) svg.style.setProperty('--round-point', (width / 600) / (height / 108));
});

function configureGraph() {
  const next = chart.querySelector('svg');
  if (svg === next) return;
  graphSize.disconnect();
  svg = next;
  if (!svg) return;
  svg.setAttribute('tabindex', '0');
  svg.setAttribute('aria-label', 'Evaluation from White’s perspective. Use Left and Right arrow keys to step through the game.');
  graphSize.observe(svg);
  // The shared plot normally opens the move panel. Keep the dedicated graph
  // open while browsing it, using the same playback and position selection.
  let keepGraph;
  svg.addEventListener('click', () => { keepGraph = chartHome.contains(chart); }, true);
  svg.addEventListener('click', () => {
    if (!keepGraph) return;
    document.getElementById('review-tab-graph').click();
    svg.focus({ preventScroll: true });
  });
  const scale = document.createElement('div');
  scale.className = 'graph-scale';
  scale.setAttribute('aria-hidden', 'true');
  for (const text of ['White edge', 'Even', 'Black edge']) {
    const label = document.createElement('span');
    label.textContent = text;
    scale.append(label);
  }
  chart.append(scale);
}

function readGraph() {
  if (!chartHome.contains(chart) || !svg) return;
  graphMove.textContent = history.querySelector('[aria-current="step"]')?.dataset.moveLabel ?? 'Starting position';
  graphEval.textContent = rail.getAttribute('aria-label');
}

new MutationObserver(() => {
  configureGraph();
  readGraph();
}).observe(chart, { childList: true, subtree: true, attributes: true, attributeFilter: ['transform'] });
new MutationObserver(readGraph).observe(chartHome, { childList: true });
new MutationObserver(readGraph).observe(rail, { attributes: true, attributeFilter: ['aria-label'] });
configureGraph();
readGraph();

// The legacy notes renderer only attaches bullet lists after a third-level
// heading. Render each actual release section as a disclosure instead.
const notes = document.getElementById('release-notes');
notes.replaceChildren();
let release;
let bullets;
for (const line of releaseText.split('\n')) {
  if (line.startsWith('## ')) {
    release = document.createElement('details');
    release.name = 'versions';
    release.open = !notes.firstElementChild;
    const summary = document.createElement('summary');
    summary.textContent = line.slice(3);
    release.append(summary);
    notes.append(release);
    bullets = null;
  } else if (release && line.startsWith('### ')) {
    const heading = document.createElement('h3');
    heading.textContent = line.slice(4);
    release.append(heading);
    bullets = null;
  } else if (release && line.startsWith('- ')) {
    if (!bullets) {
      bullets = document.createElement('ul');
      release.append(bullets);
    }
    const item = document.createElement('li');
    item.textContent = line.slice(2).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
    bullets.append(item);
  }
}
