const STORAGE_KEY = 'gameProgress';

class GameState {
  constructor() {
    this.subject = null;
    this.level = null;
    this.isBoss = false;
    this.score = 0;
    this.result = null;
    this.progress = this.loadProgress();
  }

  setLevel(subject, level, isBoss = false) {
    this.subject = subject;
    this.level = level;
    this.isBoss = isBoss;
  }

  setScore(score) {
    this.score = score;
  }

  setResult(result) {
    this.result = result;
  }

  updateProgress(subject, level) {
    if (!this.progress[subject]) {
      this.progress[subject] = Array(12).fill(false);
    }
    this.progress[subject][level - 1] = true;
    this.saveProgress();
  }

  isLevelCompleted(subject, level) {
    return this.progress[subject]?.[level - 1] || false;
  }

  loadProgress() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  }

  saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
  }

  resetProgress() {
    this.progress = {};
    localStorage.removeItem(STORAGE_KEY);
  }

  getProgress(subject) {
    if (!this.progress[subject]) {
      return [];
    }
    return this.progress[subject]
      .map((done, idx) => done ? idx + 1 : null)
      .filter(level => level !== null);
  }

  getNextLevel(subject) {
    if (!this.progress[subject]) return 1;

    for (let i = 0; i < 12; i++) {
      if (!this.progress[subject][i]) {
        return i + 1;
      }
    }
    return null; // all levels complete
  }
}

const gameState = new GameState();
export default gameState;
