import QuestionManager from '../scripts/qm.js';
import gameState from '../scripts/gameState.js';


export default class GameplayScene extends Phaser.Scene {
  constructor() {
    super('GameplayScene');
    this.qm = null;
    this.optionButtons = [];
  }

  async init(data) {
    const { subject, level, isBoss = false } = data;
    gameState.setLevel(subject, level, isBoss);
    this.subject = subject || 'Boss Mode';
    this.level = level || 1;

    this.qm = new QuestionManager(subject, level, isBoss);
    await this.qm.loadQuestions();
    this.currentQuestion = this.qm.getCurrentQuestion();
  }

  preload() {
    this.load.image('background', '/assets/background.png');
    this.load.image('blackboard', '/assets/blackboard.png');
  }

  create() {
    const { width, height } = this.sys.game.config;

    this.add.image(0, 0, 'background').setOrigin(0).setDisplaySize(width, height);
    this.add.image(width / 2, height * 0.45, 'blackboard').setDisplaySize(1400, 700).setOrigin(0.5);

    this.add.text(width / 2, height * 0.12, `📘 ${this.subject} – Class ${this.level}`, {
      fontSize: '44px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5);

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

    this.questionText = this.add.text(width / 2, height * 0.30, '', {
      fontSize: '36px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#ffffff',
      strokeThickness: 2,
      letterSpacing: 3,
      wordWrap: { width: 1200 }
    }).setOrigin(0.5);

    this.createOptionButtons();

    // Show the first question
    this.displayQuestion(this.currentQuestion);
  }

  createOptionButtons() {
    const { width, height } = this.sys.game.config;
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

    for (let i = 0; i < 4; i++) {
      const x = startX + (i % 2) * optionSpacingX;
      const y = startY + Math.floor(i / 2) * optionSpacingY;

      const btn = this.add.text(x, y, '', optionStyle)
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      btn.on('pointerover', () => btn.setStyle({ fill: '#ffff99' }));
      btn.on('pointerout', () => btn.setStyle({ fill: '#ffffff' }));
      btn.on('pointerdown', () => this.handleUserAnswer(btn.text));

      this.optionButtons.push(btn);
    }
  }

  displayQuestion(question) {
    this.questionText.setText(question.question);
    question.options.forEach((opt, i) => {
      this.optionButtons[i].setText(opt).setStyle({ backgroundColor: '#00000033' }).setVisible(true);
    });
  }

  handleUserAnswer(selectedOption) {
    const isCorrect = this.qm.checkAnswer(selectedOption);
    this.showFeedback(isCorrect);

    this.time.delayedCall(1000, () => {
      if (this.qm.hasNextQuestion()) {
        this.qm.nextQuestion();
        this.displayQuestion(this.qm.getCurrentQuestion());
      } else {
        this.endLevel();
      }
    });
  }

  showFeedback(isCorrect) {
    const text = this.add.text(960, 850, isCorrect ? '✅ Correct!' : '❌ Wrong!', {
      fontSize: '36px',
      fill: isCorrect ? '#00ff00' : '#ff0000',
      fontFamily: 'Special Elite'
    }).setOrigin(0.5);

    this.time.delayedCall(800, () => text.destroy());
  }

  endLevel() {
    const score = this.qm.getScore();
    gameState.setScore(score);

    if (!gameState.isBoss) {
      gameState.updateProgress(gameState.subject, gameState.level);
    }

    this.scene.start('MainMenuScene'); // or a results scene
  }
}
