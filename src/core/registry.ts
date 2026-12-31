import type { ArcadeGame } from './types';

// Add a game folder with a default export in manifest.ts to register it.
const manifests = import.meta.glob<{ default: ArcadeGame }>('../games/*/manifest.ts', { eager: true });

export const games = Object.values(manifests)
  .map(({ default: game }) => game)
  .sort((a, b) => a.title.localeCompare(b.title));

