export default class ResultScene extends Phaser.Scene {
    constructor() {
      super('ResultScene');
    }
  
    create(data) {
    

      const { score, subject, level, isBossLevel } = data;
      const { width, height } = this.sys.game.config;
      console.log("🧪 DEBUG – ResultScene data:", { score, subject, level, isBossLevel });
      const passed = isBossLevel ? score === 8 : score >= 10;
  
      // Add dark background
      this.add.rectangle(0, 0, width * 2, height * 2, 0x000000, 0.75).setOrigin(0);
  
      // Title
      const titleText = isBossLevel
        ? '👑 Boss Level Results'
        : `📘 Subject: ${subject.charAt(0).toUpperCase() + subject.slice(1)}`;
  
      this.add.text(width / 2, height * 0.2, titleText, {
        fontSize: '56px',
        fill: '#ffffff',
        fontFamily: 'Georgia',
        fontStyle: 'bold',
        stroke: '#000000',
        strokeThickness: 5
      }).setOrigin(0.5);
  
      // Result
      const resultText = passed ? '✅ Passed!' : '❌ Failed';
      this.add.text(width / 2, height * 0.4, resultText, {
        fontSize: '48px',
        fill: passed ? '#00ff00' : '#ff4444',
        fontFamily: 'Verdana',
        stroke: '#000000',
        strokeThickness: 4
      }).setOrigin(0.5);
  
      // Score (only for non-boss)
      if (!isBossLevel) {
        const scoreText = `Score: ${score} / 12`;
        this.add.text(width / 2, height * 0.5, scoreText, {
          fontSize: '40px',
          fill: '#ffffff',
          fontFamily: 'Verdana'
        }).setOrigin(0.5);
      }
  
      // Save progress (only for passed non-boss)
      if (!isBossLevel && passed && subject) {
        const completedSubjects = JSON.parse(localStorage.getItem('completedSubjects') || '{}');
        completedSubjects[subject.toLowerCase()] = true;
        localStorage.setItem('completedSubjects', JSON.stringify(completedSubjects));
      }
  
      // Back button
      const button = this.add.text(width / 2, height * 0.78, '🏠 Back to Subjects', {
        fontSize: '32px',
        fill: '#ffff00',
        backgroundColor: '#000000',
        padding: { left: 25, right: 25, top: 15, bottom: 15 }
      }).setInteractive({ useHandCursor: true }).setOrigin(0.5);
  
      button.on('pointerdown', () => {
        this.scene.start('SubjectSelectionScene');
      });
    }
  }
  