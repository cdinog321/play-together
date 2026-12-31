import Phaser from 'phaser';

/** Shared drawing and round completion helpers. */
export abstract class ArcadeScene extends Phaser.Scene {
  protected viewWidth = 720;
  protected viewHeight = 900;
  protected viewLeft = 0;
  protected viewTop = 0;

  /** Keep the same 720 × 900 design units at every screen size. */
  protected fitCamera(anchor: 'left' | 'center' = 'center') {
    const camera = this.cameras.main;
    const resize = (size: Phaser.Structs.Size) => {
      const zoom = Math.min(size.width / 720, size.height / 900);
      if (zoom <= 0) return;
      this.viewWidth = size.width / zoom;
      this.viewHeight = size.height / zoom;
      this.viewLeft = anchor === 'left' ? 0 : (720 - this.viewWidth) / 2;
      this.viewTop = (900 - this.viewHeight) / 2;
      camera.setSize(size.width, size.height);
      camera.setZoom(zoom);
      camera.centerOn(this.viewLeft + this.viewWidth / 2, this.viewTop + this.viewHeight / 2);
    };
    resize(this.scale.gameSize);
    this.scale.on(Phaser.Scale.Events.RESIZE, resize);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, resize);
    });
  }

  protected label(x: number, y: number, text: string, size = 28, color = '#ffffff') {
    return this.add.text(x, y, text, {
      fontFamily: 'Arial, sans-serif', fontSize: size + 'px',
      fontStyle: 'bold', color, align: 'center',
    }).setOrigin(0.5);
  }

  protected grid() {
    const lines = this.add.graphics().setDepth(-10);
    const draw = () => {
      lines.clear().lineStyle(1, 0x344055, 0.55);
      const left = Math.floor(this.viewLeft / 45) * 45;
      const top = Math.floor(this.viewTop / 45) * 45;
      const right = this.viewLeft + this.viewWidth + 45;
      const bottom = this.viewTop + this.viewHeight + 45;
      for (let x = left; x <= right; x += 45) lines.lineBetween(x, top, x, bottom);
      for (let y = top; y <= bottom; y += 45) lines.lineBetween(left, y, right, y);
    };
    draw();
    this.scale.on(Phaser.Scale.Events.RESIZE, draw);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, draw);
    });
    return lines;
  }

  protected finishRound(result: string) {
    this.game.events.emit('round:end', result);
  }
}

