let randomNumber = parseInt(Math.random() * 100 + 1);

const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

let preveGuess = [];
let numGuess = 1;
let playGame = true;

if (playGame) {
  submit.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    validateGuess(guess);
  });
}

function validateGuess(guesses) {
  if (isNaN(guesses)) {
    displayMessage('❌ Please enter a valid number');
  } else if (guesses < 1) {
    displayMessage('⚠️ Please enter a number greater than 0');
  } else if (guesses > 100) {
    displayMessage('⚠️ Please enter a number less than 100');
  } else {
    preveGuess.push(guesses);

    if (numGuess === 10) {
      displayGuesses(guesses);
      displayMessage(`💀 Game Over! The number was ${randomNumber}`);
      endGame();
    } else {
      displayGuesses(guesses);
      checkGuess(guesses);
    }
  }
}

function checkGuess(guesses) {
  if (guesses === randomNumber) {
    displayMessage(`🎉 You guessed it right! It was ${randomNumber}`);
    endGame();
  } else if (guesses < randomNumber) {
    displayMessage('📉 Too low!');
  } else if (guesses > randomNumber) {
    displayMessage('📈 Too high!');
  }
}

function displayMessage(message) {
  lowOrHi.innerHTML = `<span>${message}</span>`;
}

function displayGuesses(guesses) {
  userInput.value = '';
  guessSlot.innerHTML = `<span>Your guesses:</span> ${preveGuess.join(', ')}`;
  numGuess++;
  remaining.innerHTML = `<span>You have</span> ${11 - numGuess} <span>guesses left</span>`;
}

function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  submit.setAttribute('disabled', '');

  const p = document.createElement('p');
  p.classList.add('button');
  p.innerHTML = `<button id="newGame">Start new game</button>`;
  startOver.appendChild(p);

  playGame = false;
  newGame();
}

function newGame() {
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function () {
    randomNumber = parseInt(Math.random() * 100 + 1);
    preveGuess = [];
    numGuess = 1;
    guessSlot.innerHTML = '';
    remaining.innerHTML = '10';
    lowOrHi.innerHTML = '';
    userInput.removeAttribute('disabled');
    submit.removeAttribute('disabled');
    startOver.removeChild(newGameButton.parentElement);

    playGame = true;
  });
}
