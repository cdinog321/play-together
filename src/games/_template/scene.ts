import Phaser from 'phaser';
import { ArcadeScene } from '../../core/scene';

/** Copy this folder for a new game and rename the scene class. */
export class TemplateScene extends ArcadeScene {
  create() {
    this.fitCamera('center');
    this.grid();
    this.cameras.main.setBackgroundColor('#ffa150');

    // Create your game objects here.
    this.label(360, 80, 'My Game', 40, '#000000');

    // Handle pointer input here. Convert to world coordinates when needed.
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const position = pointer.positionToCamera(this.cameras.main) as Phaser.Math.Vector2;

      // Add your game logic using position.x and position.y.
      void position;
    });

    // When the round ends, stop gameplay and call this.finishRound(resultText).
  }

  update(_time: number, _delta: number) {
    // Update movement and game rules here if needed.
  }
}

