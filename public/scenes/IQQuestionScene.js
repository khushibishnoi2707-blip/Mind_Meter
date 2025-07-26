export default class IQQuestionScene extends Phaser.Scene {
    constructor() {
      super('IQQuestionScene');
      this.currentIndex = 0;
      this.questions = [];
      this.questionText = null;
      this.optionButtons = [];
    }
  
    preload() {
      this.load.image('bg', 'assets/background.png'); // Optional background
    }
  
    create() {
      const { width, height } = this.sys.game.config;
      this.add.image(width / 2, height / 2, 'bg').setDisplaySize(width, height);
  
      this.questions = [
        {
          question: "Which figure completes the pattern?",
          options: ["A) Square", "B) Triangle", "C) Circle", "D) Hexagon"]
        },
        {
          question: "Which number logically follows: 2, 4, 8, 16, ?",
          options: ["A) 24", "B) 32", "C) 30", "D) 40"]
        },
        {
          question: "Which is the odd one out?",
          options: ["A) Apple", "B) Banana", "C) Mango", "D) Elephant"]
        }
      ];
  
      this.showQuestion();
    }
  
    showQuestion() {
      const { width } = this.sys.game.config;
      const q = this.questions[this.currentIndex];
  
      // Destroy previous question text if exists
      if (this.questionText) {
        this.questionText.destroy();
      }
  
      // Destroy previous options if any
      this.optionButtons.forEach(el => el.destroy());
      this.optionButtons = [];
  
      // Show current question
      this.questionText = this.add.text(width / 2, 150, q.question, {
        font: '36px Arial',
        fill: '#ffffff',
        wordWrap: { width: 1400 }
      }).setOrigin(0.5);
  
      // Show options
      q.options.forEach((opt, i) => {
        const y = 300 + i * 100;
  
        const btn = this.add.rectangle(width / 2, y, 800, 70, 0xffffff)
          .setStrokeStyle(3, 0x000000)
          .setInteractive({ useHandCursor: true });
  
        const label = this.add.text(width / 2, y, opt, {
          font: '28px Arial',
          fill: '#000000'
        }).setOrigin(0.5);
  
        btn.on('pointerdown', () => {
          btn.setFillStyle(0x90ee90); // Light green for correct
          this.time.delayedCall(1000, () => this.nextQuestion());
        });
  
        this.optionButtons.push(btn, label);
      });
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
  
      if (this.questionText) this.questionText.destroy();
      this.optionButtons.forEach(el => el.destroy());
  
      this.add.text(width / 2, height / 2 - 50, '🎉 Test Completed!', {
        font: '48px Arial',
        fill: '#00ffcc'
      }).setOrigin(0.5);
  
      const backBtn = this.add.text(width / 2, height / 2 + 50, '← Back to Menu', {
        font: '28px Arial',
        fill: '#ffffff',
        backgroundColor: '#00000088',
        padding: { left: 20, right: 20, top: 10, bottom: 10 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
  
      backBtn.on('pointerdown', () => {
        this.scene.start('MainMenuScene');
      });
    }
  }
  