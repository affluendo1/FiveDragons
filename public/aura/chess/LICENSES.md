# Licences & Attribution — Selected Chess Assets

This focused archive contains **3 piece sets** (`cburnett`, `tatiana`, `meridian`) and **5 Lichess 2D board themes** (`blue`, `brown`, `green`, `grey`, `maple`). Each asset remains under its upstream licence below.

## Piece Sets (`pieces/`)

| Set | Author | Licence | Source |
| --- | --- | --- | --- |
| `cburnett` | Colin M.L. Burnett | [GPLv2+](https://www.gnu.org/licenses/gpl-2.0.txt) | [lichess-org/lila (`public/piece/cburnett`)](https://github.com/lichess-org/lila/tree/master/public/piece/cburnett) |
| `tatiana` | sadsnake1 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) | [lichess-org/lila (`public/piece/tatiana`)](https://github.com/lichess-org/lila/tree/master/public/piece/tatiana) |
| `meridian` | Martin Sedlák | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [kmar/chess_svg_piece_sets (`meridian`)](https://github.com/kmar/chess_svg_piece_sets/tree/main/meridian) |

## Board Themes (`boards/`)

| Board File | Author(s) | Licence | Source |
| --- | --- | --- | --- |
| `blue.png` | the lila authors and pirouetti | [AGPLv3+](https://www.gnu.org/licenses/agpl-3.0.txt) | [lichess-org/lila (`public/images/board`)](https://github.com/lichess-org/lila/tree/master/public/images/board) |
| `brown.png` | the lila authors and pirouetti | [AGPLv3+](https://www.gnu.org/licenses/agpl-3.0.txt) | [lichess-org/lila (`public/images/board`)](https://github.com/lichess-org/lila/tree/master/public/images/board) |
| `green.png` | the lila authors and pirouetti | [AGPLv3+](https://www.gnu.org/licenses/agpl-3.0.txt) | [lichess-org/lila (`public/images/board`)](https://github.com/lichess-org/lila/tree/master/public/images/board) |
| `grey.jpg` | the lila authors and pirouetti | [AGPLv3+](https://www.gnu.org/licenses/agpl-3.0.txt) | [lichess-org/lila (`public/images/board`)](https://github.com/lichess-org/lila/tree/master/public/images/board) |
| `maple.jpg` | the lila authors and pirouetti | [AGPLv3+](https://www.gnu.org/licenses/agpl-3.0.txt) | [lichess-org/lila (`public/images/board`)](https://github.com/lichess-org/lila/tree/master/public/images/board) |

## Licence Summary

- **`meridian`** (CC0 1.0): Public domain dedication — free for personal and commercial use with no attribution required.
- **`cburnett`** (GPLv2+) & **boards** (AGPLv3+): Copyleft licences requiring source/licence preservation on redistribution.
- **`tatiana`** (CC BY-NC-SA 4.0): Attribution, non-commercial use only, share-alike.

## AURA integration

- The supplied source SVGs and board images are included unmodified.
- Main: the user's supplied twelve PNG assets remain unmodified. AURA applies edge-connected background transparency at runtime for display.
- Local licence texts: [GPLv2](licenses/GPL-2.0.txt), [AGPLv3](licenses/AGPL-3.0.txt), [CC0](licenses/CC0-1.0.txt).
- Tatiana remains available for non-commercial use under the CC BY-NC-SA 4.0 licence linked above.

Cursor: KDE Breeze Light desktop cursor (GPL-2+), unmodified Xcursor asset. See [package attribution](../cursor/LICENSE.txt).
Engine: [Stockfish.js 18.0.0 Lite](https://github.com/nmrugg/stockfish.js/tree/v18.0.0), GPLv3; [licence](../../jade/stockfish-GPL-3.0.txt), [authors](../../jade/stockfish-AUTHORS.txt). Jade UCI adapter from BestMove Chess with the owner's permission.

## Recording theme

The monochrome piece sheet and table surround are adapted from the screen recording supplied for AURA. The licences above apply only to the listed assets. Names, board positions, move times, clocks and annotations are rendered for the imported game.

The game sound bank (../game-sounds.pcm) contains start, opponent move, local move, capture, castling, check, low-time and finish effects isolated from the supplied recording. The spoken review is omitted.

The small result icons and coach portrait in ../result.webp are cropped from the same supplied video. The result, counts and captions are rendered from the game.
