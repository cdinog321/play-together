import Phaser from 'phaser';
import type { ArcadeGame } from './types';

/** A single engine instance owns the active scene and its resources. */
export function launchGame(
  parent: HTMLElement, game: ArcadeGame, onEnd: (result: string) => void,
): () => void {
  const engine = new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: parent.clientWidth,
    height: parent.clientHeight,
    backgroundColor: '#171c29',
    scale: { mode: Phaser.Scale.RESIZE },
    physics: { default: 'arcade', arcade: { gravity: { x: 0, y: 0 }, debug: false } },
    scene: [game.scene],
    audio: { noAudio: true },
  });
  const finish = (result: string) => onEnd(result);
  engine.events.on('round:end', finish);
  return () => {
    engine.events.off('round:end', finish);
    engine.destroy(true);
  };
}

