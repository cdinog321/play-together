//Be careful! This code is garbage.

import Phaser from 'phaser';
import { ArcadeScene } from '../../core/scene';

export class Gravity extends ArcadeScene {

    private Speed = 350;
    private gameOver = false;

    private player!: Phaser.GameObjects.Rectangle;
    private bottomGround!: Phaser.GameObjects.Rectangle;
    private topGround!: Phaser.GameObjects.Rectangle;

    private obstacles: Phaser.GameObjects.Rectangle[] = [];
  create() {
    this.gameOver = false;
    this.fitCamera('left');

    this.Speed = 350;

    this.player = this.add.rectangle(150, 700, 60, 60, 0x00ffff);
    this.bottomGround = this.add.rectangle(this.viewLeft + this.viewWidth / 2,870,this.viewWidth,60,0x9333ea);
    this.topGround = this.add.rectangle(this.viewLeft + this.viewWidth / 2,30,this.viewWidth,60,0x9333ea);
    this.physics.add.existing(this.player);
    this.physics.add.existing(this.bottomGround, true);
    this.physics.add.existing(this.topGround, true);

    const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
    playerBody.setGravityY(1200);
    this.physics.add.collider(this.player, this.topGround);
    this.physics.add.collider(this.player, this.bottomGround);

    this.time.addEvent({
        delay: 5000,
        loop: true,
        callback: () => {
            if (this.gameOver) return;
            this.Speed += 30;
    }
});

    this.obstacles = [];
    this.time.addEvent({
        delay: 1800,
        loop: true,
        callback: () => {

        const y = Math.random() < 0.5 ? 210 : 690;

        const obstacle = this.add.rectangle(
        this.viewLeft + this.viewWidth + 50,
        y,
        100,
        300,
        0xff3333
    );

        this.physics.add.existing(obstacle);
        const body = obstacle.body as Phaser.Physics.Arcade.Body;
        body.setAllowGravity(false);
        body.setVelocityX(-this.Speed);
        this.obstacles.push(obstacle);
        this.physics.add.overlap(this.player, obstacle, () => {
            this.gameOver = true;
            this.physics.pause();
            this.finishRound('This is the end');
});
  }
});

    const switchG = () => {
        playerBody.setGravityY(
        playerBody.gravity.y > 0 ? -1200 : 1200
    );
};

    this.input.keyboard?.on('keydown-SPACE', switchG);
    this.input.on('pointerdown', switchG);
  }

  update(time: number, delta: number) {
    this.obstacles = this.obstacles.filter(obstacle => {
    if (obstacle.x < this.viewLeft - 100) {
      obstacle.destroy();
      return false;
    }
    return true;
  });
  }
}