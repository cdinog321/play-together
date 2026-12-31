import type { ArcadeGame } from '../../core/types';
import { Gravity } from './scene';

export default {
  id: 'gravity',
  title: 'Gravity',
  instructions: 'Tap to play.',
  artwork: 'tiles/gravity.png',
  scene: Gravity,
} satisfies ArcadeGame;