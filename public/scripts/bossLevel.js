import QuestionManager from './qm.js';
import gameState from './gameState.js';

// replace with actual storage or state logic
export function loadProgress() {
  const data = localStorage.getItem('quizProgress');
  return data ? JSON.parse(data) : {};
}

export function isBossLevelUnlocked() {
    const subjects = ['maths', 'phy', 'chem', 'bio', 'gk', 'it', 'english', 'geo'];
    const progress = gameState.progress;
  
    return subjects.every(subject => {
      const levels = progress[subject];
      return Array.isArray(levels) && levels.length === 12 && levels.every(v => v);
    });
  }

  export function createBossLevelManager() {
    if (!isBossLevelUnlocked()) {
      throw new Error("Boss level is locked. Complete all levels first.");
    }
  
    gameState.setLevel(null, 12, true); // Boss level = class 12 for now
    return new QuestionManager(null, 12, true);
  }
