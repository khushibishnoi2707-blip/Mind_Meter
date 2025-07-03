export default class QuestionManager {
  constructor(subject = null, level = null, isBossLevel = false) {
    this.subject = subject;
    this.level = level;
    this.isBossLevel = isBossLevel;

    this.questions = [];
    this.currentIndex = 0;
    this.score = 0;

    // ✅ Map for normalized subject filenames
    this.subjectMap = {
      English: 'english',
      Maths: 'maths',
      Physics: 'phy',
      Chemistry: 'chem',
      Biology: 'bio',
      Geography: 'geo',
      GK: 'gk',
      IT: 'it'
    };
  }

  async loadQuestions() {
    if (this.isBossLevel) {
      this.questions = await this.loadBossLevelQuestions();
    } else {
      const normalizedSubject = this.subjectMap[this.subject] || this.subject.toLowerCase();
      const path = `/questions/class_${this.level}/${normalizedSubject}.json`;
      console.log("📁 Loading question file:", path);

      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      this.questions = await response.json();
    }

    this.shuffleQuestions();
  }

  async loadBossLevelQuestions() {
    const subjects = ['maths', 'phy', 'chem', 'bio', 'gk', 'it', 'english', 'geo'];
    const classNum = this.level;
    const bossQuestions = [];

    for (const subject of subjects) {
      const path = `/questions/class_${classNum}/${subject}.json`;
      console.log("📦 Loading boss question from:", path);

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

console.log("✅ QuestionManager loaded");
