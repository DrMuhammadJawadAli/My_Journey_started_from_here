let randomNumber = parseInt(Math.random() * 100 + 1);
console.log(randomNumber);

const total_guess_heading = document.querySelector("#total_guess");
const UserInput = document.querySelector(".UserInput");
const submit = document.querySelector("#submit");
const guessSubmit = document.querySelector(".guessSubmit");
const startOver = document.querySelector(".reslutParas");
const Previous_Guesses = document.querySelector(".Previous_Guesses");
const last_result = document.querySelector(".lastResult");
const lowOrHi = document.querySelector(".lowOrHi");
const p = document.createElement("p");

let prevGuess = [];
let numGuess = 1;
let playGame = true;
if (playGame) {
  submit.addEventListener("click", function (e) {
    e.preventDefault();
    const guess = parseInt(UserInput.value);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert("Please select the valid number");
  } else if (guess < 1) {
    alert("Please select the valid number which is equal or bigger than 1");
  } else if (guess > 100) {
    alert("Please select the number which is less then 100");
  } else {
    prevGuess.push(guess);

    if (numGuess >= 10) {
      displayGuess(guess);
      displayMessage(`Game is over: Random Number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }

  function checkGuess(guess) {
    if (guess === randomNumber) {
      displayMessage(`Your guess is right`);
    } else if (guess < randomNumber) {
      displayMessage(`Your guess is too Low`);
    } else if (guess > randomNumber) {
      displayMessage(`Your guess is too High`);
    }
  }

  function displayGuess(guess) {
    UserInput.value = "";
    Previous_Guesses.innerHTML += `${guess} , `;
    last_result.innerHTML = `${10 - numGuess}`;
    numGuess++;
  }

  function displayMessage(message) {
    lowOrHi.innerHTML = ` <h3>${message}</h3>`;
  }
  function endGame() {
    UserInput.value = "";
    UserInput.setAttribute("disabled", "");
    p.classList.add("button");
    p.innerHTML = `<h2 id="newGame" > Start New Game </h2>`;

    startOver.appendChild(p);
    console.log(p.innerHTML);

    playGame = false;
    newGame();
  }

  function newGame() {
    const newGameButton = document.querySelector("#newGame");
    newGameButton.addEventListener("click", function (e) {
      randomNumber = parseInt(Math.random() * 100 + 1);
      prevGuess = [];
      numGuess = 0;
      Previous_Guesses.innerHTML = "";
      last_result.innerHTML = `${10 - numGuess}`;
      UserInput.removeAttribute("disabled");
      startOver.removeChild(p);
      playGame = true;
    });
  }
}
