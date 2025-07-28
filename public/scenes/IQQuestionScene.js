
export default class IQQuestionScene extends Phaser.Scene {
  constructor() {
    super('IQQuestionScene');
    this.currentIndex = 0;
    this.questions = [];
    this.totalScore = 0;
    this.questionText = null;
    this.optionButtons = [];
    this.totalIQScore = 0;
    this.timeBonus = 0;

  }

  preload() {
    this.load.image('iqBg', '/assets/iqTestbg.png');
    this.load.json('iqTest', '/questions/iqTest.json');
  }

  async create() {
    const { width, height } = this.sys.game.config;
    this.currentIndex = 0;
    this.timerText = null;
    this.timeLeft = 20;
    this.timerEvent = null;
    this.optionButtons = [];
    this.locked = false;
  
    // Load JSON with fetch
    try {
      const response = await fetch('questions/iqTest.json');
      const allQuestions = await response.json();
  
      const shuffledQuestions = Phaser.Utils.Array.Shuffle(allQuestions);
      this.questions = shuffledQuestions.slice(0, 10);
  
      if (!this.questions || this.questions.length === 0) {
        console.warn('No IQ questions loaded.');
        return;
      }
  
      this.add.image(width / 2, height / 2, 'iqBg').setDisplaySize(width, height);
  
      this.timerText = this.add.text(width / 2, 75, '⏱️ 20', {
        fontSize: '48px',
        fill: '#ffffff',
        fontFamily: 'Arial',
      }).setOrigin(0.5, 0);
  
      this.timerEvent = this.time.addEvent({
        delay: 1000,
        callback: this.updateTimer,
        callbackScope: this,
        loop: true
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
      //back button
      const back = this.add.text(60, height * 0.12, '← Back', {
        fontSize: '26px',
        fill: '#ffffff',
        fontFamily: 'Special Elite',
        backgroundColor: '#000000ff',
        padding: { left: 20, right: 20, top: 10, bottom: 10 }
      }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
  
      back.on('pointerdown', () => {
        this.scene.start('IQRulesScene');
      });
  
      this.showQuestion();
    } catch (err) {
      console.error('Failed to load IQ questions:', err);
    }
  }
  
  
  showQuestion() {
    const { width, height } = this.sys.game.config;
    const question = this.questions[this.currentIndex];
    if (!question) return;
    this.locked = false;
    // Clear old question and options
    if (this.questionText) this.questionText.destroy();
    this.optionButtons.forEach(btn => btn.destroy());
    this.optionButtons = [];
    
    // Reset timer for this question
    this.timeLeft = 20;
    if (this.timerEvent) this.timerEvent.remove(false); // stop previous timer
    this.timerText.setText(`⏱️ ${this.timeLeft}`);
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      callback: this.updateTimer,
      callbackScope: this,
      loop: true
    });
  
    // Display question
    this.questionText = this.add.text(width / 2, height * 0.4, question.question, {
      fontSize: '32px',
      fill: '#4B3B2A',
      backgroundColor: '#D2B48C',
      fontFamily: 'Special Elite',
      padding: { left: 20, right: 20, top: 15, bottom: 15 },
      align: 'center',
      wordWrap: { width: width * 0.8 }
    }).setOrigin(0.5);
  
    // Display options
    this.optionButtons = question.options.map((option, idx) => {
      return this.add.text(width / 2, height * 0.5 + idx * 75, option.text, {
        fontSize: '28px',
        fill: '#3A2F23',
        backgroundColor: '#F5DEB3',
        fontFamily: 'Special Elite',
        padding: { left: 20, right: 20, top: 10, bottom: 10 },
        align: 'center'
      }).setOrigin(0.5).setInteractive({ useHandCursor: true })
        .on('pointerdown', () => {
          if (this.locked) return;     // prevent double-clicking
          this.locked = true;
    
          this.totalIQScore += option.score;
          this.timeBonus += this.timeLeft;
    
          this.time.delayedCall(300, () => {
            this.nextQuestion();      // slight delay for UX
          });
        });
    });
  }
  
  updateTimer() {
    if (this.timeLeft > 0) {
      this.timeLeft--;
      this.timerText.setText(`⏱️ ${this.timeLeft}`);
    }
  }

  nextQuestion() {
    this.currentIndex++;
    if (this.currentIndex < this.questions.length) {
      this.showQuestion();
    } else {
      this.showEndScreen();
    }
  }

  showEndScreen() {
    const { width, height } = this.sys.game.config;
  
    // Stop and hide timer
    if (this.timerEvent) this.timerEvent.remove(false);
    if (this.timerText) this.timerText.destroy();
  
    // Bonus and total score calculation
    const bonus = this.timeLeft;
    const finalScore = this.totalIQScore + this.timeBonus;
  
    if (this.questionText) this.questionText.destroy();
    this.optionButtons.forEach(el => el.destroy());
  
    this.add.text(width / 2, height / 2 - 300, '🎉 Test Completed!', {
      font: '48px Arial',
      fill: '#00ffcc'
    }).setOrigin(0.5);
  
    this.add.text(width / 2, height * 0.3, `🧠 IQ Score: ${this.totalIQScore}`, {
      fontSize: '44px',
      fontFamily: 'Arial Black',
      fill: '#ffffff',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0.5);
    
    this.add.text(width / 2, height * 0.38, `⏱️ Time Bonus: +${this.timeBonus}`, {
      fontSize: '42px',
      fontFamily: 'Arial Black',
      fill: '#00ffcc',
      padding: { left: 10, right: 10, top: 10, bottom: 10 }
    }).setOrigin(0.5);
    
    this.add.text(width / 2, height * 0.46, `💯 Final Score: ${finalScore}`, {
      fontSize: '50px',
      fontFamily: 'Arial Black',
      fill: '#ffff00',
      padding: { left: 30, right: 30, top: 10, bottom: 10 }
    }).setOrigin(0.5);
  
    const backBtn = this.add.text(width / 2, height / 2 + 80, '← Back to Menu', {
      fontSize: '28px',
      fill: '#ffffff',
      backgroundColor: '#000000ff',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
  
    backBtn.on('pointerdown', () => {
      this.scene.start('OptionSelectionScene');
    });
  }
  
}
