# Project guide

## Overview

Play Together is a browser arcade. Vite serves and builds the app, TypeScript checks the source, and Phaser runs one game scene at a time. The lobby is ordinary HTML and CSS.

## Folder structure

```text
src/
  main.ts                 Lobby, navigation, and result screen
  core/
    types.ts              ArcadeGame manifest contract
    registry.ts           Automatic game discovery
    engine.ts             Phaser instance lifecycle
    scene.ts              Shared ArcadeScene helpers
  games/
    gravity/              Gravity scene and manifest
    TicTacToe/            Tic-Tac-Toe scene and manifest
  styles/app.css          Lobby and result screen styles
public/tiles/             Square PNG artwork for the lobby
tools/generate_art.py     Optional artwork generator
docs/                     Project documentation
```

## How games are loaded

1. `src/core/registry.ts` discovers `src/games/*/manifest.ts` files through Vite's glob import.
2. Each manifest supplies a unique ID, title, instructions, artwork path, and Phaser scene class.
3. Selecting a tile updates the URL hash. `src/main.ts` launches the matching game through `launchGame()`.
4. A scene calls `finishRound(resultText)` to show the shared result screen.
5. **New round** creates a fresh game instance. **Back to lobby** returns to the library.

The result helper displays the result. A scene should also stop or guard its own gameplay when the round ends.

## Camera and coordinates

Call `this.fitCamera('center')` in `create()` for a centered game, or `this.fitCamera('left')` for a runner anchored at the left. The helper uses a 720 × 900 design area and adjusts zoom to the viewport. Wider screens can show more of the world.

- The center of the design area is `(360, 450)`.
- `viewWidth` and `viewHeight` describe the visible area in world units.
- `viewLeft` and `viewTop` describe its upper-left corner.
- Convert pointer input with `pointer.positionToCamera(this.cameras.main)` before comparing it with world coordinates.

Call `fitCamera()` before `grid()` so the grid can cover the visible area. The camera helper and grid respond to resize events. Objects you create yourself may need a resize handler too.

## Shared scene helpers

| Helper | Purpose |
| --- | --- |
| `fitCamera('center')` or `fitCamera('left')` | Set the zoom and camera anchor |
| `grid()` | Draw a background grid |
| `label(x, y, text, size, color)` | Draw centered text |
| `finishRound(resultText)` | Emit the result for the shared result screen |

Set a scene's background with `this.cameras.main.setBackgroundColor('#ffa150')`. Omit `grid()` for a plain background.

## Add a game

1. Create a folder such as `src/games/my-game/`.
2. Copy `src/games/_template/scene.ts` into the folder and rename `TemplateScene`. Use `create()` for setup and `update(time, delta)` for per-frame logic when needed.
3. Add a square PNG with the game title to `public/tiles/my-game.png`.
4. Add `manifest.ts` with a default export.

```ts
import type { ArcadeGame } from '../../core/types';
import { MyGameScene } from './scene';

export default {
  id: 'my-game',
  title: 'My Game',
  instructions: 'Tap to play.',
  artwork: 'tiles/my-game.png',
  scene: MyGameScene,
} satisfies ArcadeGame;
```

The registry discovers the manifest automatically. Keep IDs unique and match filename casing exactly for deployment on Linux.

## Round lifecycle

Store game state in the scene and initialize it in `create()`. Check a finished flag in input handlers and update logic. When the round ends, set the flag, stop movement or timers as needed, and call `this.finishRound('Player X wins!')` or another result string. Remove external event listeners when the scene shuts down.

## Artwork

PNG files can be replaced directly. The optional `tools/generate_art.py` script uses Pillow. Inspect the script before regenerating artwork you have customized.

## Multiplayer

Online multiplayer is planned. The current engine launches local scenes and has no room service or network synchronization. Keeping game rules separate from drawing and input will make future multiplayer work easier.

## Build checks

Run `npm run build` to type-check and create the production bundle. The GitHub Actions build workflow runs the same command on pushes and pull requests.


