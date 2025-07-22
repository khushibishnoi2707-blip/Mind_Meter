

export default class SubjectSelectionScene extends Phaser.Scene {
  constructor() {
    super('SubjectSelectionScene');
  }

  preload() {
    this.load.image('background', '/assets/background.png');
    this.load.audio('gameMusic', 'assets/menu-theme.mp3');

  }

  create() {
    const { width, height } = this.sys.game.config;
    if (this.registry.get('musicMuted') === undefined) {
      this.registry.set('musicMuted', false);
    }
    if (this.registry.get('sfxMuted') === undefined) {
      this.registry.set('sfxMuted', false);
    }   

    // Background
    this.add.image(0, 0, 'background')
      .setOrigin(0)
      .setDisplaySize(width, height);

    // Music toggle (🎵)
    const muteButton = this.add.text(35, 35, this.sound.mute ? '🔇' : '🎵', {
      fontSize: '32px',
      fill: '#ffffff',
      backgroundColor: '#00000088',
      padding: { left: 10, right: 10, top: 10, bottom: 10 }
    })
    .setInteractive({ useHandCursor: true })
    .setScrollFactor?.(0) // if using camera scroll
    .setDepth(100); // stay on top
    
    muteButton.on('pointerdown', () => {
      this.sound.mute = !this.sound.mute;
      muteButton.setText(this.sound.mute ? '🔇' : '🎵');
    });

    // Stylish Title: centered horizontally, ~25% from top
    this.add.text(width / 2, height * 0.22, '📚 Select a Subject', {
      fontSize: '64px',
      fill: '#ffffff',
      fontFamily: 'Georgia',
      fontStyle: 'bold',
      stroke: '#000000',
      strokeThickness: 5,
      shadow: {
        offsetX: 4,
        offsetY: 4,
        color: '#000000',
        blur: 2,
        fill: true
      }
    }).setOrigin(0.5);

    // Subjects
    const subjects = [
      'English', 'Maths', 'Biology', 'Geography',
      'IT', 'GK', 'Physics', 'Chemistry'
    ];

    const columns = 4;
    const startX = width / 2 - 380;
    const startY = height * 0.38; // pushed down slightly
    const gapX = 280;
    const gapY = 100;

    subjects.forEach((subject, index) => {
      const row = Math.floor(index / columns);
      const col = index % columns;

      const x = startX + col * gapX;
      const y = startY + row * gapY;

      const button = this.add.text(x, y, subject, {
        fontSize: '30px',
        fill: '#00ffcc',
        fontFamily: 'Verdana',
        backgroundColor: '#00000099',
        padding: { left: 25, right: 25, top: 10, bottom: 10 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      button.on('pointerover', () => {
        button.setStyle({ fill: '#ffff00' });
      });

      button.on('pointerout', () => {
        button.setStyle({ fill: '#00ffcc' });
      });

      button.on('pointerdown', () => {
        this.scene.start('LevelSelectionScene', { subject });
      });
    });

    // Back button
    const back = this.add.text(80, height - 40, '← Back', {
      fontSize: '28px',
      fill: '#ffffff'
    }).setInteractive({ useHandCursor: true });

    back.on('pointerdown', () => {
      this.scene.start('MainMenuScene');
    });
  }
}
