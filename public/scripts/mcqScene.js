import QuestionManager from './qm.js';
import gameState from './gameState.js';

let qm = null;

async function startLevel(subject, level, isBoss = false) {
  qm = new QuestionManager(subject, level, isBoss);
  await qm.loadQuestions();
  displayQuestion(qm.getCurrentQuestion());
}

function handleUserAnswer(selectedOption) {
  const isCorrect = qm.checkAnswer(selectedOption);
  showFeedback(isCorrect);

  if (isCorrect) {
    setTimeout(() => {
      if (qm.hasNextQuestion()) {
        qm.nextQuestion();
        displayQuestion(qm.getCurrentQuestion());
      } else {
        endLevel(qm.getScore());
      }
    }, 1000);
  } else {
    handleWrongAnswer();
  }
}

// have to implement

function displayQuestion(question) {
  // TODO: Update question text and options on screen
  document.getElementById('question').innerText = question.question;

  const optionsDiv = document.getElementById('options');
  optionsDiv.innerHTML = ''; // Clear previous

  question.options.forEach(option => {
    const btn = document.createElement('button');
    btn.textContent = option;
    btn.onclick = () => handleUserAnswer(option);
    optionsDiv.appendChild(btn);
  });

  console.log("Displaying question:", question);
}

function showFeedback(isCorrect) {
  // TODO: Show "Correct!" or "Incorrect!" on UI
  alert(isCorrect ? "✅ Correct!" : "❌ Incorrect!");
  console.log(isCorrect ? "✅ Correct!" : "❌ Incorrect!");
}

function handleWrongAnswer() {
  // TODO: Disable button or allow retry, depending on design
  alert(`🎉 Quiz Complete! Final Score: ${score}`);
  console.log("Handle incorrect answer behaviour here.");
}

function endLevel(score) {
    const subject = gameState.subject;
    const level = gameState.level;
  
    gameState.setScore(score);
  
    if (!gameState.isBoss) {
      gameState.updateProgress(subject, level);
    }
  
    gameState.setResult(score >= PASS_THRESHOLD ? "Passed" : "Failed");
  
    showResultsScreen(score);
  }
  
  window.startLevel = startLevel;
  window.handleUserAnswer = handleUserAnswer;