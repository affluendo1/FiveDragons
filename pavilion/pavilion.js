const scrollKey = 'endline.preferences.v1';

export const winds = {
  fast: { depth: 15, time: 1200, spectrumDepth: 8, spectrumTime: 1450, tacticTime: 500 },
  balanced: { depth: 19, time: 3600, spectrumDepth: 10, spectrumTime: 2600, tacticTime: 950 },
  deep: { depth: 24, time: 13000, spectrumDepth: 12, spectrumTime: 5600, tacticTime: 2300 },
};

export const pavilionDefaults = {
  theme: 'dark', palette: 'tide', pieces: 'classic', mode: 'fast', depth: 19,
  seconds: 5, hash: 16, arrows: 3, variations: 3, evaluation: true, legal: true,
  tactics: true, flipped: false,
};

const selections = {
  theme: ['light', 'dark'], palette: ['tide', 'moss', 'sand', 'slate'],
  pieces: ['classic', 'outline'], mode: ['fast', 'balanced', 'deep', 'custom'],
  hash: [8, 16, 32, 64], arrows: [0, 1, 3, 5], variations: [1, 2, 3, 4, 5],
};

const ranges = { depth: [8, 32], seconds: [1, 60] };

export function normalizePavilion(raw = {}) {
  const next = { ...pavilionDefaults };
  for (const [key, value] of Object.entries(raw ?? {})) {
    if (selections[key]?.includes(value) || (typeof next[key] === 'boolean' && typeof value === 'boolean')) {
      next[key] = value;
    }
    if (ranges[key] && Number.isFinite(value)) {
      next[key] = Math.max(ranges[key][0], Math.min(ranges[key][1], Math.round(value)));
    }
  }
  return next;
}

export function openPavilion() {
  try {
    return normalizePavilion(JSON.parse(localStorage.getItem(scrollKey)));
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
