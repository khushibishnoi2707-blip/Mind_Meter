export default class OptionSelectionScene extends Phaser.Scene {
    constructor() {
      super('OptionSelectionScene');
    }
  
    preload() {
      this.load.image('bg', 'assets/background.png'); 
    }
  
    create() {
      const { width, height } = this.sys.game.config;
  

      this.add.image(width / 2, height / 2, 'bg').setDisplaySize(width, height);
  

      this.add.text(width / 2, 120, 'Select Your Challenge Mode', {
        font: '52px Arial Black',
        fill: '#ffffff',
        stroke: '#000000',
        strokeThickness: 4
      }).setOrigin(0.5);
  
      // school test button
      const smarterButton = this.add.rectangle(width / 2, 350, 400, 90, 0xffffff)
        .setStrokeStyle(4, 0x000000)
        .setInteractive({ useHandCursor: true });
      const smarterText = this.add.text(width / 2, 350, 'Grade test', {
        font: '28px Arial',
        fill: '#000000',
        fontStyle: 'bold'
      }).setOrigin(0.5);
  
      // iq test button
      const iqButton = this.add.rectangle(width / 2, 500, 400, 90, 0xffffff)
        .setStrokeStyle(4, 0x000000)
        .setInteractive({ useHandCursor: true });
      const iqText = this.add.text(width / 2, 500, 'Check Your IQ', {
        font: '28px Arial',
        fill: '#000000',
        fontStyle: 'bold'
      }).setOrigin(0.5);
  
      //mute button
      const muteButton = this.add.text(15, 15, this.sound.mute ? '🔇' : '🎵', {
        fontSize: '32px',
        fill: '#ffffff',
        backgroundColor: '#00000088',
        padding: { left: 10, right: 10, top: 10, bottom: 10 }
      })
      .setInteractive({ useHandCursor: true })
      .setScrollFactor?.(0)
      .setDepth(100); 
      
      muteButton.on('pointerdown', () => {
        this.sound.mute = !this.sound.mute;
        muteButton.setText(this.sound.mute ? '🔇' : '🎵');
      });


      const hoverIn = btn => btn.setFillStyle(0xeeeeee);
      const hoverOut = btn => btn.setFillStyle(0xffffff);
  
      smarterButton.on('pointerover', () => hoverIn(smarterButton));
      smarterButton.on('pointerout', () => hoverOut(smarterButton));
      iqButton.on('pointerover', () => hoverIn(iqButton));
      iqButton.on('pointerout', () => hoverOut(iqButton));
  
 
      smarterButton.on('pointerdown', () => {
        this.scene.start('SubjectSelectionScene'); 
      });
  
      iqButton.on('pointerdown', () => {
        this.scene.start('IQQuestionScene');
      });
    }
  }
  