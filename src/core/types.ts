import type Phaser from 'phaser';

/** Each game supplies a scene and a square PNG for the library. */
export interface ArcadeGame {
  id: string;
  title: string;
  instructions: string;
  artwork: string;
  scene: typeof Phaser.Scene;
}

