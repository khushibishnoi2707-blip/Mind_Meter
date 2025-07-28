let bgMusic = null;

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  preload() {
    this.load.image('background', 'assets/background.png');
    if (!this.sound.get('bgMusic')) {
      this.load.audio('bgMusic', 'assets/menu-theme.mp3');
    }
  }

  create() {
    const { width, height } = this.sys.game.config;

    // Background
    this.add.image(0, 0, 'background').setOrigin(0).setDisplaySize(width, height);
    this.add.rectangle(0, 0, width, height, 0x000000, 0.4).setOrigin(0);

    // Music Registry defaults
    if (this.registry.get('musicMuted') === undefined) {
      this.registry.set('musicMuted', false);
    }
    if (this.registry.get('sfxMuted') === undefined) {
      this.registry.set('sfxMuted', false);
    }

    // Background Music
    if (!bgMusic) {
      bgMusic = this.sound.add('bgMusic', { loop: true, volume: 0.2 });
      if (!this.registry.get('musicMuted')) {
        bgMusic.play();
      }
    }
    //mute button

    const muteButton = this.add.text(width - 70, 15, this.sound.mute ? '🔇' : '🎵', {
      fontSize: '34px',
      fill: '#ffffff',
      fontFamily: 'Arial'
    })
    .setOrigin(0, 0)
    .setInteractive({ useHandCursor: true })
    .setScrollFactor?.(0)
    .setDepth(100);
  
    muteButton.on('pointerdown', () => {
      this.sound.mute = !this.sound.mute;
      muteButton.setText(this.sound.mute ? '🔇' : '🎵');
    });
    // Title
    const title = this.add.text(width / 2, height / 4, '🎓 Mind Meter: Exam Hall Quest', {
      fontSize: '64px',
      fill: '#ffffff',
      fontFamily: 'Arial Black',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5);

    this.tweens.add({
      targets: title,
      scale: { from: 1, to: 1.05 },
      duration: 800,
      yoyo: true,
      repeat: -1
    });

    // Subheading
    this.add.text(width / 2, height / 4 + 70, 'Are you smarter than a 12th grader?', {
      fontSize: '28px',
      fill: '#cccccc',
      fontStyle: 'italic',
      fontFamily: 'Verdana'
    }).setOrigin(0.5);

    // ✅ Single Start Button → OptionSelectionScene
    const startButton = this.add.text(width / 2, height / 2 + 120, '▶ Start', {
      fontSize: '48px',
      fill: '#00ffcc',
      fontFamily: 'Verdana',
      backgroundColor: '#00000088',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    this.tweens.add({
      targets: startButton,
      alpha: { from: 1, to: 0.6 },
      duration: 600,
      yoyo: true,
      repeat: -1
    });

    startButton.on('pointerover', () => {
      startButton.setStyle({ fill: '#ffff00', backgroundColor: '#222222' });
    });

    startButton.on('pointerout', () => {
      startButton.setStyle({ fill: '#00ffcc', backgroundColor: '#00000088' });
    });

    startButton.on('pointerdown', () => {
      this.scene.start('OptionSelectionScene');
    });

    // Footer
    this.add.text(width - 20, height - 20, 'by TeamAttack', {
      fontSize: '18px',
      fill: '#ffffff',
      fontStyle: 'italic'
    }).setOrigin(1, 1);
  }
}
