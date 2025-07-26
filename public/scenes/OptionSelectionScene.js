export default class OptionSelectionScene extends Phaser.Scene {
    constructor() {
      super('OptionSelectionScene');
    }
  
    preload() {
      this.load.image('bg', 'assets/background.png'); // Optional: your background
    }
  
    create() {
      const { width, height } = this.sys.game.config;
  
      // Background
      this.add.image(width / 2, height / 2, 'bg').setDisplaySize(width, height);
  
      // Title
      this.add.text(width / 2, 120, 'Select Your Challenge Mode', {
        font: '52px Arial Black',
        fill: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
      }).setOrigin(0.5);
  
      // --- Button: Are You Smarter Than a Grade? ---
      const smarterButton = this.add.rectangle(width / 2, 350, 600, 90, 0xffffff)
        .setStrokeStyle(4, 0x000000)
        .setInteractive({ useHandCursor: true });
      const smarterText = this.add.text(width / 2, 350, 'Are You Smarter Than a Grade?', {
        font: '28px Arial',
        fill: '#000000',
        fontStyle: 'bold'
      }).setOrigin(0.5);
  
      // --- Button: Check Your IQ ---
      const iqButton = this.add.rectangle(width / 2, 500, 400, 90, 0xffffff)
        .setStrokeStyle(4, 0x000000)
        .setInteractive({ useHandCursor: true });
      const iqText = this.add.text(width / 2, 500, 'Check Your IQ', {
        font: '28px Arial',
        fill: '#000000',
        fontStyle: 'bold'
      }).setOrigin(0.5);
  
      // --- Hover Effects ---
      const hoverIn = btn => btn.setFillStyle(0xeeeeee);
      const hoverOut = btn => btn.setFillStyle(0xffffff);
  
      smarterButton.on('pointerover', () => hoverIn(smarterButton));
      smarterButton.on('pointerout', () => hoverOut(smarterButton));
      iqButton.on('pointerover', () => hoverIn(iqButton));
      iqButton.on('pointerout', () => hoverOut(iqButton));
  
      // --- Click Actions ---
      smarterButton.on('pointerdown', () => {
        this.scene.start('SubjectSelectionScene'); // updated as per your flow
      });
  
      iqButton.on('pointerdown', () => {
        this.scene.start('IQQuestionScene');
      });
    }
  }
  