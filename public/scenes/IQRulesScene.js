export default class IQRulesScene extends Phaser.Scene {
  constructor() {
    super('IQRulesScene');
  }

  preload() {
    this.load.image('iqBg', '/assets/iqTestbg.png');
    this.load.image('whiteboard', '/assets/whiteboard.png');
  }

  create() {
    const { width, height } = this.sys.game.config;

    // Background
    this.add.image(width / 2, height / 2, 'iqBg').setDisplaySize(width, height);

    // Whiteboard
    const board = this.add.image(width / 2, height / 2 + 50, 'whiteboard');
    board.setScale(2.5); // Adjust as needed

    // Title
    this.add.text(width / 2, height * 0.15, 'SCORING RULES', {
      fontSize: '38px',
      fill: '#000000',
      fontFamily: 'Permanent Marker',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Rules Text (left-aligned)
    const rulesText = 
      "1. There are no wrong answers.\n\n" +
      "2. Your answers are judged based on how close they are to the closest answers.\n\n" +
      "3. There is a 20-second timer. Each remaining second adds +1 to your score.\n\n" +
      "4. Don’t worry if the timer runs out — you won’t fail.";

    this.add.text(width / 2 - 270, height * 0.24, rulesText, {
      fontSize: '26px',
      fill: '#1e1e1e',
      fontFamily: 'Permanent Marker', // Or any marker-style font you've imported
      align: 'left',
      wordWrap: { width: 600 }
    }).setOrigin(0, 0);

    // Have Fun Message
    this.add.text(width / 2, height * 0.6, ' HAVE FUN! ', {
      fontSize: '30px',
      fill: '#004488',
      fontFamily: 'Permanent Marker'
    }).setOrigin(0.5);

    //back button
    const back = this.add.text(60, height * 0.12, '← Back', {
      fontSize: '26px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      backgroundColor: '#000000ff',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });

    back.on('pointerdown', () => {
      this.scene.start('OptionSelectionScene');
    });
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

    // Continue Button
    const continueBtn = this.add.text(width / 2, height * 0.9, 'Start Test ▶️', {
      fontSize: '48px',
      fill: '#ffffff',
      backgroundColor: '#333333',
      padding: { left: 20, right: 20, top: 10, bottom: 10 },
      fontFamily: 'Arial'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    continueBtn.on('pointerdown', () => {
      this.scene.start('IQQuestionScene');
    });
  }
}
