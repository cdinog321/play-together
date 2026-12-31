//Code is AI!!

import Phaser from 'phaser';
import { ArcadeScene } from '../../core/scene';

type Player = 'X' | 'O';
type Cell = Player | null;
type Board = Cell[];
const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner(board: Board): Player | null {
  for (const [a, b, c] of WINNING_LINES) {
    if (
      board[a] !== null &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
}

export class TicTacToeScene extends ArcadeScene {
  create() {
    this.fitCamera('center');
    this.cameras.main.setBackgroundColor('#ffa150');

    const graphics = this.add.graphics();
    graphics.lineStyle(6, 0x000000);
    graphics.lineBetween(260, 150, 260, 750);
    graphics.lineBetween(460, 150, 460, 750);
    graphics.lineBetween(60, 350, 660, 350);
    graphics.lineBetween(60, 550, 660, 550);

    const board: Board = Array<Cell>(9).fill(null);
    let currentPlayer: Player = 'X';
    let ended = false;

    const turnLabel = this.label(360, 80, 'Player X', 36, '#000000');

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (ended) return;

      const pos = pointer.positionToCamera(
        this.cameras.main
      ) as Phaser.Math.Vector2;

      if (
        pos.x < 60 || pos.x >= 660 ||
        pos.y < 150 || pos.y >= 750
      ) {
        return;
      }

      const col = Math.floor((pos.x - 60) / 200);
      const row = Math.floor((pos.y - 150) / 200);
      const index = row * 3 + col;

      if (board[index] !== null) return;

      board[index] = currentPlayer;

      const x = 60 + col * 200 + 100;
      const y = 150 + row * 200 + 100;

      if (currentPlayer === 'X') {
        graphics.lineStyle(6, 0x000000);
        graphics.lineBetween(x - 60, y - 60, x + 60, y + 60);
        graphics.lineBetween(x + 60, y - 60, x - 60, y + 60);
      } else {
        this.add.circle(x, y, 60).setStrokeStyle(6, 0x000000);
      }

      const winner = checkWinner(board);

      if (winner !== null) {
        ended = true;
        turnLabel.setText('Player ' + winner + ' wins!');
        this.finishRound('Player ' + winner + ' wins!');
        return;
      }

      if (board.every(cell => cell !== null)) {
        ended = true;
        turnLabel.setText('Draw!');
        this.finishRound('Draw!');
        return;
      }
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      turnLabel.setText('Player ' + currentPlayer);
    });
  }
}