export default class SubjectSelectionScene extends Phaser.Scene {
  constructor() {
    super('SubjectSelectionScene');
  }

  preload() {
    this.load.image('background', '/assets/background.png');
    this.load.audio('gameMusic', 'assets/menu-theme.mp3');
  }

  create() {
    const subjectDisplayNames = {
      english: 'English',
      maths: 'Maths',
      bio: 'Biology',
      geo: 'Geography',
      it: 'IT',
      gk: 'GK',
      phy: 'Physics',
      chem: 'Chemistry'
    };
    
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

    // Music Toggle
    const muteButton = this.add.text(15, 15, this.sound.mute ? '🔇' : '🎵', {
      fontSize: '32px',
      fill: '#ffffff',
      backgroundColor: '#00000088',
      padding: { left: 10, right: 10, top: 10, bottom: 10 }
    })
    .setInteractive({ useHandCursor: true })
    .setDepth(100);

    muteButton.on('pointerdown', () => {
      this.sound.mute = !this.sound.mute;
      muteButton.setText(this.sound.mute ? '🔇' : '🎵');
    });

    // Title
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

    const subjects = ['english', 'maths', 'bio', 'geo', 'it', 'gk', 'phy', 'chem'];
    const completedSubjects = JSON.parse(localStorage.getItem('completedSubjects') || '{}');
    console.log('✅ Completed Subjects:', completedSubjects);

    const allCompleted = subjects.every(sub => completedSubjects[sub]);

    const columns = 4;
    const startX = width / 2 - 380;
    const startY = height * 0.38;
    const gapX = 280;
    const gapY = 100;

    subjects.forEach((subject, index) => {
      const row = Math.floor(index / columns);
      const col = index % columns;
      const x = startX + col * gapX;
      const y = startY + row * gapY;

      const displayName = subjectDisplayNames[subject] || subject;


      const button = this.add.text(x, y, displayName, {
        fontSize: '30px',
        fill: '#00ffcc',
        fontFamily: 'Verdana',
        backgroundColor: '#00000099',
        padding: { left: 25, right: 25, top: 10, bottom: 10 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });

      button.on('pointerover', () => button.setStyle({ fill: '#ffff00' }));
      button.on('pointerout', () => button.setStyle({ fill: '#00ffcc' }));
      button.on('pointerdown', () => this.scene.start('GameplayScene', { subject }));

      if (completedSubjects[subject]) {
        this.add.text(x + 80, y - 30, '✅', {
          fontSize: '26px',
          fill: '#00ff00'
        }).setOrigin(0.5);
      }
    });

    // Boss button
    const bossButton = this.add.text(width / 2, startY + 2.5 * gapY, '👑 Boss Level', {
      fontSize: '36px',
      fill: allCompleted ? '#ffd700' : '#999999',
      backgroundColor: '#000000aa',
      padding: { left: 30, right: 30, top: 15, bottom: 15 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    bossButton.setAlpha(allCompleted ? 1 : 0.4);
    bossButton.on('pointerdown', () => {
      if (allCompleted) {
          this.scene.start('GameplayScene', { subject: 'boss', isBossLevel: true });
        } else {
          this.showPopup('⚠️ Complete all subjects to unlock the boss!');
        }
    });

    // Reset Progress Button
    const resetButton = this.add.text(width - 180, height - 40, '🔄 Reset Progress', {
      fontSize: '26px',
      fill: '#ff6666',
      backgroundColor: '#000000aa',
      padding: { left: 12, right: 12, top: 6, bottom: 6 }
    }).setInteractive({ useHandCursor: true }).setOrigin(1, 1);

    resetButton.on('pointerdown', () => {
      const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7).setDepth(200);
      const box = this.add.rectangle(width / 2, height / 2, 600, 300, 0xffffff)
        .setStrokeStyle(4, 0x000000).setDepth(201);
      const text = this.add.text(width / 2, height / 2 - 60, 'Are you sure you want to reset\nall progress?', {
        fontSize: '32px',
        fill: '#000000',
        align: 'center',
        fontFamily: 'Georgia'
      }).setOrigin(0.5).setDepth(201);

      const yesBtn = this.add.text(width / 2 - 100, height / 2 + 60, '✅ Yes', {
        fontSize: '28px',
        fill: '#00aa00',
        backgroundColor: '#eeeeee',
        padding: { left: 20, right: 20, top: 10, bottom: 10 }
      }).setInteractive({ useHandCursor: true }).setOrigin(0.5).setDepth(201);

      const noBtn = this.add.text(width / 2 + 100, height / 2 + 60, '❌ No', {
        fontSize: '28px',
        fill: '#aa0000',
        backgroundColor: '#eeeeee',
        padding: { left: 20, right: 20, top: 10, bottom: 10 }
      }).setInteractive({ useHandCursor: true }).setOrigin(0.5).setDepth(201);

      yesBtn.on('pointerdown', () => {
        localStorage.removeItem('completedSubjects');
        this.scene.restart();
      });

      noBtn.on('pointerdown', () => {
        overlay.destroy();
        box.destroy();
        text.destroy();
        yesBtn.destroy();
        noBtn.destroy();
      });
    });
    //back button
    const back = this.add.text(60, height * 0.12, '← Back', {
      fontSize: '26px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      backgroundColor: '#00000066',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });

    back.on('pointerdown', () => {
      this.scene.start('OptionSelectionScene');
    });
    
  }

  showPopup(message) {
    const width = this.sys.game.config.width;
    const height = this.sys.game.config.height;
  
    // Create full-screen black background
    const background = this.add.rectangle(0, 0, width * 2, height * 2, 0x000000, 0.8)
      .setOrigin(0)
      .setDepth(499);
  
    // Create the message text
    const popup = this.add.text(width / 2, height / 2, message, {
      fontSize: '32px',
      fill: '#ffffff',
      backgroundColor: '#222222', // Optional box padding around text
      padding: { left: 30, right: 30, top: 20, bottom: 20 }
    }).setOrigin(0.5).setDepth(500);
  
    // Auto-destroy both after 2 seconds
    this.time.delayedCall(2000, () => {
      popup.destroy();
      background.destroy();
    });
  }
  
}
