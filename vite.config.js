import { defineConfig } from 'vite';
import { bible51PreviewPlugin } from './scripts/bible51-review-preview.mjs';

export default defineConfig({
  base: './',
  plugins: [bible51PreviewPlugin()],
  build: { target: 'es2022' },
});
