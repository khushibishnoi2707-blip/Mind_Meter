export default class QuestionManager {
  constructor(subject = null, level = null, isBossLevel = false) {
    this.subject = subject;
    this.level = level;
    this.isBossLevel = isBossLevel;
    this.currentGradeIndex = 0;
    this.grades = Array.from({ length: 12 }, (_, i) => i + 1);
    this.questions = [];
    this.currentIndex = 0;
    this.score = 0;

    // map for normalized subject filenames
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
    const normalizedSubject = this.subjectMap[this.subject] || this.subject.toLowerCase();
    this.questions = [];
    if (this.isBossLevel) {
      // Load 1 question from class_12 of EACH subject
      const subjects = ['maths', 'phy', 'chem', 'bio', 'gk', 'it', 'english', 'geo'];
      this.questions = [];
  
      for (const subject of subjects) {
        const path = `/questions/class_12/${subject}.json`;
        // console.log("👑 Boss Level - loading from:", path);
  
        const response = await fetch(path);
        if (!response.ok) throw new Error(`Failed to load ${path}`);
  
        const allQuestions = await response.json();
        const randomIndex = Math.floor(Math.random() * allQuestions.length);
        this.questions.push(allQuestions[randomIndex]);
      }
  
      this.currentIndex = 0;
      return;
    }
    //console.log("Loading question from: ")
    for (let i = 1; i <= 12; i++) {
      const path = `/questions/class_${i}/${normalizedSubject}.json`;
      // console.log("🎓 Loading question from:", path);
  
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
  
      const allQuestions = await response.json();
      const randomIndex = Math.floor(Math.random() * allQuestions.length);
      const question = allQuestions[randomIndex];
      question.grade = i; // attach the actual grade number
      this.questions.push(question);
    }
  
    this.currentIndex = 0;
  }
  
  
  async loadBossLevelQuestions() {
    const subjects = ['maths', 'phy', 'chem', 'bio', 'gk', 'it', 'english', 'geo'];
    const classNum = this.level;
    const bossQuestions = [];

    for (const subject of subjects) {
      const path = `/questions/class_${classNum}/${subject}.json`;
      // console.log("📦 Loading boss question from:", path);

      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);

      const subjectQuestions = await response.json();
      const randomIndex = Math.floor(Math.random() * subjectQuestions.length);
      bossQuestions.push(subjectQuestions[randomIndex]);
    }

    return bossQuestions;
  }
  getCurrentGrade() {
    // console.log("Returning grade:", this.grade);
    return this.grades[this.currentGradeIndex];
  }
  
  // shuffleQuestions() {
  //   for (let i = this.questions.length - 1; i > 0; i--) {
  //     const j = Math.floor(Math.random() * (i + 1));
  //     [this.questions[i], this.questions[j]] = [this.questions[j], this.questions[i]];
  //   }
  // }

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
  advanceGrade() {
    this.currentGradeIndex++;
    return this.currentGradeIndex < this.grades.length; // returns false after grade 12
  }
  

  getScore() {
    return this.score;
  }

  reset() {
    this.currentIndex = 0;
    this.score = 0;
    // this.shuffleQuestions();
  }  
}

// console.log("✅ QuestionManager loaded");
