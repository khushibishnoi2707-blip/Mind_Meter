export default class GameplayScene extends Phaser.Scene {
  constructor() {
    super('GameplayScene');
  }

  init(data) {
    this.subject = data.subject || 'Subject';
    this.level = data.level || 1;
  }

  preload() {
    this.load.image('background', 'assets/background.png');
    this.load.image('blackboard', 'assets/blackboard.png');
  }

  create() {
    const { width, height } = this.sys.game.config;

    // Background
    this.add.image(0, 0, 'background')
      .setOrigin(0)
      .setDisplaySize(width, height);

    // Blackboard image centered but moved upwards
    this.add.image(width / 2, height * 0.45, 'blackboard')
      .setDisplaySize(1400, 700)
      .setOrigin(0.5);

    // Title (subject + class)
    this.add.text(width / 2, height * 0.12, `📘 ${this.subject} – Class ${this.level}`, {
      fontSize: '44px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5);

    // Back button (top left, aligned with title)
    const back = this.add.text(60, height * 0.12, '← Back', {
      fontSize: '26px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      backgroundColor: '#00000066',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });

    back.on('pointerdown', () => {
      this.scene.start('LevelSelectionScene', { subject: this.subject });
    });

    // Question text with increased letter spacing
    this.add.text(width / 2, height * 0.30, 'What is the correct answer?', {
      fontSize: '36px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#ffffff',
      strokeThickness: 2,
      letterSpacing: 3
    }).setOrigin(0.5);

    // 2x2 Grid Options
    const options = ['1) Option A', '2) Option B', '3) Option C', '4) Option D'];
    const optionStyle = {
      fontSize: '30px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      backgroundColor: '#00000033',
      padding: { left: 20, right: 20, top: 10, bottom: 10 },
      stroke: '#ffffff',
      strokeThickness: 1
    };

    const optionSpacingX = 350;
    const optionSpacingY = 80;
    const startX = width / 2 - optionSpacingX / 2;
    const startY = height * 0.40;

    options.forEach((text, index) => {
      const x = startX + (index % 2) * optionSpacingX;
      const y = startY + Math.floor(index / 2) * optionSpacingY;

      const btn = this.add.text(x, y, text, optionStyle)
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      btn.on('pointerover', () => btn.setStyle({ fill: '#ffff99' }));
      btn.on('pointerout', () => btn.setStyle({ fill: '#ffffff' }));
      btn.on('pointerdown', () => {
        btn.setStyle({ backgroundColor: '#226622' });
        // Future: Add feedback/logic here
      });
    });
  }
}
