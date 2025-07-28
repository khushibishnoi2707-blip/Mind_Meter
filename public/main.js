import MainMenuScene from './scenes/MainMenuScene.js';
import SubjectSelectionScene from './scenes/SubjectSelectionScene.js';
import GameplayScene from './scenes/GameplayScene.js';
import OptionSelectionScene from './scenes/OptionSelectionScene.js';
import IQQuestionScene from './scenes/IQQuestionScene.js';
import ResultScene from './scenes/ResultScene.js';
import IQRulesScene from './scenes/IQRulesScene.js';

WebFont.load({
  google: {
    families: ['Permanent Marker']
  },
  active: () => {
    const config = {
      type: Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      scene: [
        MainMenuScene,
        SubjectSelectionScene,
        GameplayScene,
        OptionSelectionScene,
        IQQuestionScene,
        ResultScene,
        IQRulesScene,
      ],
      audio: {
        disableWebAudio: false
      },
      disableVisibilityChange: true,
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
    };

    new Phaser.Game(config);
  }
});
