import { copyFile, mkdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const jade = new URL('public/jade/', root);
await mkdir(jade, { recursive: true });
const files = [
  ['stockfish/src/stockfish-18-lite-single.js', 'stockfish-18-lite-single.js'],
  ['stockfish/src/stockfish-18-lite-single.wasm', 'stockfish-18-lite-single.wasm'],
  ['stockfish/src/stockfish-18.js', 'stockfish-18.js'],
  ['stockfish/src/stockfish-18.wasm', 'stockfish-18.wasm'],
  ['stockfish/Copying.txt', 'stockfish-GPL-3.0.txt'],
  ['stockfish/AUTHORS', 'stockfish-AUTHORS.txt'],
  ['chess.js/LICENSE', 'chess.js-BSD-2-Clause.txt'],
  ['@fontsource-variable/inter/LICENSE', 'Inter-OFL-1.1.txt'],
  ['@fontsource/cormorant-garamond/LICENSE', 'Cormorant-Garamond-OFL-1.1.txt'],
];
await Promise.all(files.map(([source, destination]) =>
  copyFile(new URL('node_modules/' + source, root), new URL(destination, jade))
));
