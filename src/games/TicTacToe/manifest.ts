import type { ArcadeGame } from '../../core/types';
import { TicTacToeScene } from './scene';

export default {
  id: 'tic-tac-toe',
  title: 'Tic-Tac-Toe',
  instructions: '...',
  artwork: 'tiles/Tic-Tac-Toe.png',
  scene: TicTacToeScene,
} satisfies ArcadeGame;