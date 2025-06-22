export default class QuestionManager {
  

  constructor(subject = null, level = null, isBossLevel = false) {
    this.subject = subject;
    this.level = level;
    this.isBossLevel = isBossLevel;

    this.questions = [];
    this.currentIndex = 0;
    this.score = 0;
    
  }

  async loadQuestions() {
    if (this.isBossLevel) {
      this.questions = await this.loadBossLevelQuestions();
    } else {
      const path = `/questions/class_${this.level}/${this.subject}.json`;
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      this.questions = await response.json();
    }

    this.shuffleQuestions();
  }

  async loadBossLevelQuestions() {
    const subjects = ['maths', 'phy', 'chem', 'bio', 'gk', 'it', 'english', 'geo'];
    const bossQuestions = [];
  
    for (const subject of subjects) {
      const randomClass = Math.floor(Math.random() * 4) + 9; // 9, 10, 11, or 12
      const path = `/questions/class_${randomClass}/${subject}.json`;
  
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      
      const subjectQuestions = await response.json();
      const randomIndex = Math.floor(Math.random() * subjectQuestions.length);
  
      bossQuestions.push(subjectQuestions[randomIndex]);
    } 
    return bossQuestions;
  }

  shuffleQuestions() {
    for (let i = this.questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
    }
  }

  getCurrentQuestion() {
    return this.questions[this.currentIndex];
  }

  checkAnswer(selectedOption) {
    const correct = this.getCurrentQuestion().answer;
    const isCorrect = selectedOption === correct;

    if (this.isBossLevel || this.level > 5) {
      this.score += isCorrect ? 1 : -1;
      if (this.score < 0) this.score = 0;
    } else {
      this.score += isCorrect ? 1 : 0;
    }

    return isCorrect;
  }

  hasNextQuestion() {
    return this.currentIndex < this.questions.length - 1;
  }

  nextQuestion() {
    if (this.hasNextQuestion()) {
      this.currentIndex++;
      return true;
    }
    return false;
  }

  getScore() {
    return this.score;
  }

  reset() {
    this.currentIndex = 0;
    this.score = 0;
    this.shuffleQuestions();
  }
}
console.log("qm.js loaded");