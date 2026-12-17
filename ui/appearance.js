const storageKey = 'bestmove-chess.appearance.v1';
const root = document.documentElement;
const panel = document.getElementById('settings-appearance');
const preset = document.getElementById('appearance-preset');
const legacyPieces = panel.querySelector('[data-setting="pieces"]');
const theme = panel.querySelector('[data-setting="theme"]');
const fields = [...panel.querySelectorAll('[data-appearance]')];
const colours = [...panel.querySelectorAll('[data-appearance-colour]')];

const presets = {
  'BestMove': { tone: 'original', board: 'workspace', texture: 'smooth', background: 'plain', pieces: null, theme: null },
  'Walnut Study': { tone: 'clay', board: 'walnut', texture: 'wood', background: 'paper', pieces: 'carved', theme: 'dark' },
  'Alpine Club': { tone: 'forest', board: 'alpine', texture: 'linen', background: 'linen', pieces: 'studio', theme: 'light' },
  'Carbon': { tone: 'ash', board: 'ink', texture: 'slate', background: 'slate', pieces: 'studio', theme: 'dark' },
  'Dusk': { tone: 'iris', board: 'dusk', texture: 'smooth', background: 'plain', pieces: 'studio', theme: 'dark' },
  'Rosewood': { tone: 'clay', board: 'rose', texture: 'wood', background: 'paper', pieces: 'carved', theme: 'light' },
  'Lagoon': { tone: 'lagoon', board: 'lagoon', texture: 'smooth', background: 'plain', pieces: 'studio', theme: 'dark' },
  'Sandstone': { tone: 'clay', board: 'sandstone', texture: 'paper', background: 'paper', pieces: 'carved', theme: 'light' },
};
const base = presets.BestMove;

function readAppearance() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Keep defaults. */ }
  const selections = Object.fromEntries(fields.map(({ dataset, options }) => {
    const key = dataset.appearance;
    const value = [...options].some(option => option.value === saved?.[key]) ? saved[key] : base[key];
    return [key, value];
  }));
  for (const field of colours) {
    const key = field.dataset.appearanceColour;
    selections[key] = /^#[0-9a-f]{6}$/i.test(saved?.[key]) ? saved[key] : field.defaultValue;
  }
  return selections;
}

let appearance = readAppearance();
preset.append(new Option('Custom', 'custom'));
for (const name of Object.keys(presets)) preset.append(new Option(name, name));

function selectLegacy(control, value) {
  if (!value) return;
  control.value = value;
  control.dispatchEvent(new Event('change', { bubbles: true }));
}

function render() {
  for (const field of fields) {
    const key = field.dataset.appearance;
    field.value = appearance[key] ?? legacyPieces.value;
    root.setAttribute('data-appearance-' + key, field.value);
  }
  for (const piece of panel.querySelectorAll('.appearance-preview img')) {
    const file = piece.getAttribute('src').split('/').at(-1);
    const source = import.meta.env.BASE_URL + 'faces/' + (legacyPieces.value || 'classic') + '/' + file;
    if (piece.getAttribute('src') !== source) piece.src = source;
  }
  for (const field of colours) {
    const key = field.dataset.appearanceColour;
    field.value = appearance[key];
    root.style.setProperty('--appearance-' + key, field.value);
  }
  document.getElementById('appearance-colours').hidden = appearance.board !== 'custom';
  const overridesBoard = appearance.board !== 'workspace';
  document.getElementById('legacy-board').hidden = overridesBoard;
  panel.toggleAttribute('data-board-override', overridesBoard);
  preset.value = Object.keys(presets).find(name => {
    const recipe = presets[name];
    return (!recipe.theme || recipe.theme === root.dataset.theme) &&
      fields.every(({ dataset: { appearance: key } }) => (recipe[key] ?? legacyPieces.value) === (appearance[key] ?? legacyPieces.value));
  }) ?? 'custom';

  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--page').trim();
}

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(appearance)); } catch { /* Apply for this session. */ }
  render();
}

preset.addEventListener('change', () => {
  if (preset.value === 'custom') {
    document.getElementById('appearance-customize').open = true;
    return;
  }
  const { theme: scheme, ...recipe } = presets[preset.value];
  appearance = { ...appearance, ...recipe };
  selectLegacy(theme, scheme);
  const originalSet = [...legacyPieces.options].some(option => option.value === appearance.pieces);
  if (originalSet || preset.value === 'BestMove') selectLegacy(legacyPieces, appearance.pieces ?? 'classic');
  save();
});

for (const field of fields) field.addEventListener('change', () => {
  const key = field.dataset.appearance;
  appearance[key] = field.value;
  if (key === 'pieces' && [...legacyPieces.options].some(option => option.value === field.value)) {
    selectLegacy(legacyPieces, field.value);
  }
  save();
});

for (const field of colours) field.addEventListener('input', () => {
  appearance[field.dataset.appearanceColour] = field.value;
  save();
});

new MutationObserver(render).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
render();
