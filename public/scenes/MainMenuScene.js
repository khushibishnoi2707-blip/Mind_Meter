export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  preload() {
    this.load.image('background', 'assets/background.png');
    this.load.audio('menuMusic', 'assets/audio/menu-theme.mp3'); // Add your own file
  }

  create() {
    const { width, height } = this.sys.game.config;

    // Background image
    this.add.image(0, 0, 'background').setOrigin(0).setDisplaySize(width, height);

    // Optional gradient overlay for cinematic feel
    const gradient = this.add.rectangle(0, 0, width, height, 0x000000, 0.4).setOrigin(0);

    // Play background music
    const music = this.sound.add('menuMusic', { loop: true, volume: 0.5 });
    music.play();

    // Animated title
    const title = this.add.text(width / 2, height / 4, '🎓 LevelUp: Exam Hall Quest', {
      fontSize: '64px',
      fill: '#ffffff',
      fontFamily: 'Arial Black',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5);

    // Title pulse animation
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

    // Start button
    const startButton = this.add.text(width / 2, height / 2 + 100, '▶ Start Game', {
      fontSize: '48px',
      fill: '#00ffcc',
      fontFamily: 'Verdana',
      backgroundColor: '#00000088',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    // Flicker effect on button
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
      music.stop();
      this.scene.start('SubjectSelectionScene');
    });

    // Credits
    this.add.text(width - 20, height - 20, 'by TeamAttack', {
      fontSize: '18px',
      fill: '#ffffff',
      fontStyle: 'italic'
    }).setOrigin(1, 1);
  }
}
