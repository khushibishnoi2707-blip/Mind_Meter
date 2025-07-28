

export default class LevelSelectionScene extends Phaser.Scene {
  constructor() {
    super('LevelSelectionScene');
  }

  preload() {
    this.load.image('background', '/assets/background.png');
  }

  init(data) {
    this.subject = data.subject || 'Subject';
  }

  create() {
    const { width, height } = this.sys.game.config;
    if (this.registry.get('musicMuted') === undefined) {
      this.registry.set('musicMuted', false);
    }
    if (this.registry.get('sfxMuted') === undefined) {
      this.registry.set('sfxMuted', false);
    }
    

    // Music toggle (🎵)
    const muteButton = this.add.text(15, 15, this.sound.mute ? '🔇' : '🎵', {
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

    // ✅ Background
    this.add.image(0, 0, 'background')
      .setOrigin(0)
      .setDisplaySize(width, height);

    // ✅ Title
    this.add.text(width / 2, height * 0.15, `📘 Select Class - ${this.subject}`, {
      fontSize: '56px',
      fill: '#ffffff',
      fontFamily: 'Georgia',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5);

    // ✅ Class buttons (1 to 12)
    const totalClasses = 12;
    const columns = 4;
    const startX = width / 2 - 360;
    const startY = height * 0.3;
    const gapX = 260;
    const gapY = 100;

    for (let i = 0; i < totalClasses; i++) {
      const row = Math.floor(i / columns);
      const col = i % columns;

      const x = startX + col * gapX;
      const y = startY + row * gapY;

      const classButton = this.add.text(x, y, `Class ${i + 1}`, {
        fontSize: '28px',
        fill: '#00ffcc',
        fontFamily: 'Verdana',
        backgroundColor: '#00000099',
        padding: { left: 20, right: 20, top: 10, bottom: 10 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      classButton.on('pointerover', () => classButton.setStyle({ fill: '#ffff00' }));
      classButton.on('pointerout', () => classButton.setStyle({ fill: '#00ffcc' }));

      classButton.on('pointerdown', () => {
        this.scene.start('GameplayScene', {
          subject: this.subject,
          level: i + 1 // still passing the class number as level
        });
      });
    }

    // ✅ Aligned Back Button
    const back = this.add.text(50, height * 0.15, '← Change Subject', {
      fontSize: '32px',
      fill: '#00ffcc',
      fontFamily: 'Georgia',
      backgroundColor: '#000000aa',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });

    back.on('pointerover', () => back.setStyle({ fill: '#ffff00' }));
    back.on('pointerout', () => back.setStyle({ fill: '#00ffcc' }));
    back.on('pointerdown', () => {
      this.scene.start('SubjectSelectionScene');
    });
  }
}
