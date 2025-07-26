import MainMenuScene from './scenes/MainMenuScene.js';
import SubjectSelectionScene from './scenes/SubjectSelectionScene.js';
import LevelSelectionScene from './scenes/LevelSelectionScene.js';
import GameplayScene from './scenes/GameplayScene.js';
import OptionSelectionScene from './scenes/OptionSelectionScene.js';
import IQQuestionScene from './scenes/IQQuestionScene.js';

const config = {
  type: Phaser.AUTO,
  width: 1920,
  height: 1080,
  scene: [
    MainMenuScene,
    SubjectSelectionScene,
    LevelSelectionScene,
    GameplayScene,
    OptionSelectionScene,
    IQQuestionScene
  ],
  audio: {
    disableWebAudio: false
  },
  disableVisibilityChange: true,
  scale: {
    mode: Phaser.Scale.ENVELOP,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

new Phaser.Game(config);
