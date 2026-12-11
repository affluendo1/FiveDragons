const scrollKey = 'bestmove-chess.preferences.v1';

export const winds = {
  auto: { depth: 20, time: 2300, previewDepth: 11, previewTime: 250, quickSpectrumDepth: 5,
    quickSpectrumTime: 160, spectrumDepth: 10, spectrumTime: 2300, tacticTime: 850 },
  fast: { depth: 15, time: 1200, spectrumDepth: 8, spectrumTime: 1450, tacticTime: 500 },
  balanced: { depth: 19, time: 3600, spectrumDepth: 10, spectrumTime: 2600, tacticTime: 950 },
  deep: { depth: 24, time: 13000, spectrumDepth: 12, spectrumTime: 5600, tacticTime: 2300 },
};

export const pavilionDefaults = {
  theme: 'dark', palette: 'tide', reviewPalette: 'parchment', reviewMode: 'deep', reviewEngine: '18-lite',
  coachPersonality: 'enthusiastic', pieces: 'classic', mode: 'auto', depth: 19,
  lightTile: '#eadcb9', darkTile: '#5b7866', pieceSize: 91, arrowStyle: 'ribbon',
  coordinates: true, motion: true, highlights: true, arrowLabels: true, previewSpeed: 650,
  seconds: 5, hash: 16, arrows: 3, variations: 3, evaluation: true, legal: true,
  tactics: true, flipped: false,
};

const selections = {
  reviewPalette: ['parchment', 'workspace'], coachPersonality: ['uninterested', 'enthusiastic', 'uninterested-but-interested', 'analytical'],
  reviewMode: ['fast', 'balanced', 'deep'], reviewEngine: ['18-lite', '19-lite', '19-full'],
  theme: ['light', 'dark'], palette: ['tide', 'moss', 'sand', 'slate', 'royal', 'coral', 'custom'],
  pieces: ['classic', 'outline', 'fantasy', 'spatial'], mode: ['auto', 'fast', 'balanced', 'deep', 'custom'],
  arrowStyle: ['ribbon', 'outline', 'bold'], previewSpeed: [400, 650, 1000],
  hash: [8, 16, 32, 64], arrows: [0, 1, 3, 5], variations: [1, 2, 3, 4, 5],
};

const ranges = { depth: [8, 32], seconds: [1, 60], pieceSize: [72, 100] };

export function normalizePavilion(raw = {}) {
  const next = { ...pavilionDefaults };
  for (const [key, value] of Object.entries(raw ?? {})) {
    if (selections[key]?.includes(value) || (typeof next[key] === 'boolean' && typeof value === 'boolean')) {
      next[key] = value;
    }
    if (['lightTile', 'darkTile'].includes(key) && typeof value === 'string' && /^#[a-f0-9]{6}$/i.test(value)) {
      next[key] = value.toLowerCase();
    }
    if (ranges[key] && Number.isFinite(value)) {
      next[key] = Math.max(ranges[key][0], Math.min(ranges[key][1], Math.round(value)));
    }
  }
  return next;
}

export function openPavilion() {
  try {
    return normalizePavilion(JSON.parse(localStorage.getItem(scrollKey) ?? localStorage.getItem('endline.preferences.v1')));
  } catch {
    return { ...pavilionDefaults };
  }
}

export function sealPavilion(pavilion) {
  try {
    localStorage.setItem(scrollKey, JSON.stringify(pavilion));
  } catch {
    // The current tab can still use settings with storage disabled.
  }
}

export function windBudget(pavilion) {
  if (pavilion.mode !== 'custom') return winds[pavilion.mode];
  return {
    depth: pavilion.depth,
    time: pavilion.seconds * 1000,
    spectrumDepth: Math.min(14, Math.max(7, pavilion.depth - 6)),
    spectrumTime: Math.min(8000, pavilion.seconds * 850),
    tacticTime: Math.min(3000, pavilion.seconds * 350),
  };
}

export function visibleLines(pavilion) {
  return Math.max(pavilion.arrows, pavilion.variations);
}
