import QuestionManager from '../scripts/qm.js';
import gameState from '../scripts/gameState.js';

export default class GameplayScene extends Phaser.Scene {
  constructor() {
    super('GameplayScene');
    this.qm = null;
    this.optionButtons = [];
    this.questionText = null;
    this.timerText = null;
    this.timerEvent = null;
    this.timeLeft = 30;
  }

  init(data) {

    const { subject, isBossLevel = false } = data;
    const level = isBossLevel ? 12 : this.getNextLevel(subject);
    gameState.setLevel(subject, level, isBossLevel);
  }

  preload() {
    this.load.image('background', '/assets/background.png');
    this.load.image('blackboard', '/assets/blackboard.png');
    this.load.audio('correctSound', '/assets/correct.mp3');
    this.load.audio('wrongSound', '/assets/wrong.mp3');

  }

  async create() {
    const subjectDisplayNames = {
      english: 'English',
      maths: 'Maths',
      bio: 'Biology',
      geo: 'Geography',
      it: 'IT',
      gk: 'GK',
      phy: 'Physics',
      chem: 'Chemistry',
      boss: 'Boss'
    };
    
    const { width, height } = this.sys.game.config;
    const { subject, level, isBoss } = gameState;
    const isMusicMuted = this.registry.get('musicMuted');
    const isSfxMuted = this.registry.get('sfxMuted');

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

    this.classLabel = this.add.text(width / 2, height * 0.12, '', {
      fontSize: '44px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5);
    
    this.qm = new QuestionManager(subject, 1, isBoss);
    try {
      await this.qm.loadQuestions();
      this.qm.reset();
    } catch (err) {
      console.error('❌ Error loading questions:', err);
      this.add.text(width / 2, height / 2, 'Failed to load questions.', {
        fontSize: '32px', fill: '#ff0000'
      }).setOrigin(0.5);
      return;
    }

    this.currentQuestion = this.qm.getCurrentQuestion();
    // console.log("Loaded question object:", this.currentQuestion);
    if (!this.currentQuestion) {
      console.warn('⚠ No question loaded');
      this.add.text(width / 2, height / 2, 'No questions available.', {
        fontSize: '32px', fill: '#ff0000'
      }).setOrigin(0.5);
      return;
    }

    // Background
    this.add.image(0, 0, 'background').setOrigin(0).setDisplaySize(width, height);
    this.add.image(width / 2, height * 0.45, 'blackboard').setDisplaySize(1400, 700).setOrigin(0.5);

    // Title
    const titleText = this.isBossLevel
  ? `👑 ${subject} – Boss Level`
  : `📘 ${subject} – Class ${level}`;

    this.classLabel = this.add.text(width / 2, height * 0.12, '', {
      fontSize: '44px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5);
    

    // Back Button
    const back = this.add.text(60, height * 0.12, '← Back', {
      fontSize: '26px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      backgroundColor: '#000000ff',
      padding: { left: 20, right: 20, top: 10, bottom: 10 }
    }).setOrigin(0, 0.5).setInteractive({ useHandCursor: true });

    back.on('pointerdown', () => {
      this.scene.start('SubjectSelectionScene');
    });
    

    // Question Text
    this.questionText = this.add.text(width / 2, height * 0.30, '', {
      fontSize: '36px',
      fill: '#ffffff',
      fontFamily: 'Pencilant',
      stroke: '#ffffff',
      strokeThickness: 1,
      letterSpacing: 3,
      wordWrap: { width: 1200 }
    }).setOrigin(0.5);

    // Timer Text
    this.timerText = this.add.text(width - 100, height * 0.22, '⏳ 30', {
      fontSize: '32px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(1, 0.5);

    // Option Buttons
    this.createOptionButtons();

    this.time.delayedCall(50, () => {
      this.displayQuestion(this.currentQuestion);
    });
  }
  getNextLevel(subject) {
    const progress = gameState.getProgress(subject);
    for (let lvl = 1; lvl <= 12; lvl++) {
      if (!progress.includes(lvl)) return lvl;
    }
    return 12; // fallback
  }
  

  createOptionButtons() {
    this.optionButtons.forEach(btn => btn.destroy());
    this.optionButtons = [];
    const { width, height } = this.sys.game.config;
    const optionStyle = {
      fontSize: '30px',
      fill: '#ffffff',
      fontFamily: 'Pencilant',
      backgroundColor: '#00000033',
      padding: { left: 20, right: 20, top: 10, bottom: 10 },
      stroke: '#ffffff',
      strokeThickness: 1,
      wordWrap: { width: 300 },
      align: 'center'
    };

    const optionSpacingX = 350;
    const optionSpacingY = 120;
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
    const subjectDisplayNames = {
      english: 'English',
      maths: 'Maths',
      bio: 'Biology',
      geo: 'Geography',
      it: 'IT',
      gk: 'GK',
      phy: 'Physics',
      chem: 'Chemistry',
      boss: 'Boss'
    };
  
    const displaySubject = subjectDisplayNames[gameState.subject] || gameState.subject;
    if (gameState.isBoss) {
      this.classLabel.setText('👑 BOSS');
    } else {
      const currentClass = this.qm.grades[this.qm.currentIndex] || (this.qm.currentIndex + 1);
      this.classLabel.setText(`📘 ${displaySubject} – Class ${currentClass}`);
    }

  
    if (!question || !Array.isArray(question.options)) {
      console.warn("❗ Question or options missing:", question);
      return;
    }
  
    this.questionText.setText(question.question);
    question.options.forEach((opt, i) => {
      if (this.optionButtons[i]) {
        this.optionButtons[i]
          .setText(opt)
          .setStyle({ backgroundColor: '#00000033' })
          .setVisible(true);
      }
    });
    this.input.setDefaultCursor('default');
    this.input.mousePointer.reset();
    
    this.startQuestionTimer();
    this.enableOptionButtons(); 

  }
  

  startQuestionTimer() {
    if (this.timerEvent) this.timerEvent.remove(false);
  
    this.timeLeft = 30;
    this.timerText.setText('⏳ 30');
  
    const startTime = this.time.now;
  
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        const elapsed = Math.floor((this.time.now - startTime) / 1000);
        this.timeLeft = 30 - elapsed;
        this.timerText.setText(`⏳ ${this.timeLeft}`);
  
        if (this.timeLeft <= 0) {
          this.timerEvent.remove(false);
          this.handleTimeUp();
        }
      }
    });
  }
  

  handleTimeUp() {
    this.disableOptionButtons(); // prevent clicking after time is up
    this.showFeedback(false, true);
  
    this.time.delayedCall(1000, () => {
      if (this.qm.hasNextQuestion()) {
        this.qm.nextQuestion();
        this.displayQuestion(this.qm.getCurrentQuestion());
      } else {
        this.endLevel();
      }
    });
  }
  
  disableOptionButtons() {
    this.optionButtons.forEach(btn => btn.disableInteractive());
  }
  
  enableOptionButtons() {
    this.optionButtons.forEach(btn => btn.setInteractive());
  }
  

  handleUserAnswer(selectedOption) {
    if (this.timerEvent) this.timerEvent.remove(false);
  
    this.disableOptionButtons(); // 👈 prevent spamming
    const isCorrect = this.qm.checkAnswer(selectedOption);
    this.showFeedback(isCorrect);
  
    this.sound.play(isCorrect ? 'correctSound' : 'wrongSound', { volume: 0.3 });
  
    this.time.delayedCall(1000, () => {
      if (gameState.isBoss && !isCorrect) {
        this.scene.start('SubjectSelectionScene');
      } else if (this.qm.hasNextQuestion()) {
        this.qm.nextQuestion();
        this.displayQuestion(this.qm.getCurrentQuestion());
      } else {
        this.endLevel();
      }
    });
  }  
  
  showFeedback(isCorrect, timedOut = false) {
    const message = isCorrect
      ? '✅ Correct!'
      : timedOut
        ? '⏰ Time Over!'
        : '❌ Wrong!';
  
    const { width, height } = this.sys.game.config;
  
    // create a background box behind the text
    const bg = this.add.rectangle(width / 2, height * 0.8, 600, 120, 0x000000, 0.7)
      .setOrigin(0.5)
      .setStrokeStyle(4, isCorrect ? 0x00ff00 : 0xff0000);
  
    // add the feedback text
    const text = this.add.text(width / 2, height * 0.8, message, {
      fontSize: '52px',
      fill: '#ffffff',
      fontFamily: 'Special Elite',
      align: 'center'
    }).setOrigin(0.5);
  
    // play sound only if not correct and sfx not muted
    const isSfxMuted = this.registry.get('sfxMuted');
    if (!isCorrect && !isSfxMuted) {
      this.sound.play('wrongSound', { volume: 0.3 });
    }
  
    // destroy both after a delay
    this.time.delayedCall(1000, () => {
      text.destroy();
      bg.destroy();
    });
  }
  
  

  endLevel() {
    const score = this.qm.getScore();
    gameState.setScore(score);
    // console.log('Score:', score, 'Level:', gameState.level, 'Subject:', gameState.subject);
    if (!gameState.isBoss) {
      gameState.updateProgress(gameState.subject, gameState.level);
    }
    if (gameState.level === 12 && score >= 10) {
      const completedSubjects = JSON.parse(localStorage.getItem('completedSubjects') || '{}');
      completedSubjects[gameState.subject] = true;
      localStorage.setItem('completedSubjects', JSON.stringify(completedSubjects));
    }

    this.scene.start('ResultScene', {
      subject: gameState.subject,
      level: gameState.level,
      score: score,
      isBossLevel: gameState.isBoss
    });
    
  }
  
}
