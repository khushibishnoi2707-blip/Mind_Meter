

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  preload() {
    this.load.image('background', '/assets/background.png');
  }

  create() {
    const { width, height } = this.sys.game.config;

    // Fullscreen background
    this.add.image(0, 0, 'background')
      .setOrigin(0)
      .setDisplaySize(width, height);

    // Game title
    this.add.text(width / 2, height / 4, '🎓 LevelUp: Exam Hall Quest', {
      fontSize: '64px',
      fill: '#ffffff',
      fontFamily: 'Arial Black',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5);

    // Start Game button
    const startButton = this.add.text(width / 2, height / 2 + 100, '▶ Start Game', {
      fontSize: '48px',
      fill: '#00ffcc',
      fontFamily: 'Verdana',
      backgroundColor: '#00000088',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    startButton.on('pointerover', () => {
      startButton.setStyle({ fill: '#ffff00' });
    });

    startButton.on('pointerout', () => {
      startButton.setStyle({ fill: '#00ffcc' });
    });

    startButton.on('pointerdown', () => {
      this.scene.start('SubjectSelectionScene');
    });

    // Optional: Add your name/credits
    this.add.text(width - 20, height - 20, 'by Sarvjeet', {
      fontSize: '18px',
      fill: '#ffffff',
      fontStyle: 'italic'
    }).setOrigin(1, 1);
  }
}
