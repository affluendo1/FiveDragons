import { defineConfig } from 'vite';
import { bible51PreviewPlugin } from './scripts/bible51-review-preview.mjs';

import { bible52PreviewPlugin } from './scripts/bible52-integration.mjs';

export default defineConfig({
  base: './',
  plugins: [bible51PreviewPlugin(), bible52PreviewPlugin()],
  build: { target: 'es2022' },
});
