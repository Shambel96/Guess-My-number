document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  let score = 20;
  let highScore = 0;
  let secretNumber = Math.floor(Math.random() * 20) + 1;
  console.log(secretNumber, typeof secretNumber);
  document.querySelector(".letHigh").textContent = highScore;
  document.querySelector(".letScore").textContent = score;
  document.querySelector(".check").addEventListener("click", function () {
    const guess = Number(document.querySelector(".guess").value);
    console.log(typeof guess, guess);
    if (!guess) {
      if (score >= 1) {
        document.querySelector(".letScore").textContent = score = score - 1;
        document.querySelector(".message").textContent = "⛔ No number";
      } else {
        document.querySelector(".message").textContent =
          "You lost the game !!😭";
        document.querySelector(".letScore").textContent = score;
      }
    } else if (guess === secretNumber) {
      document.querySelector("body").style.backgroundColor = "green";
      document.querySelector(".secret").textContent = secretNumber;
      document.querySelector(".message").textContent =
        "🎉Bravo Congratulation Bruh!!😁😂.";
      if (score > highScore) {
        highScore = score;
        document.querySelector(".letHigh").textContent = highScore;
      } else {
        document.querySelector(".letHigh").textContent = highScore;
      }
    } else if (guess > secretNumber) {
      if (score >= 1) {
        document.querySelector(".letScore").textContent = score = score - 1;
        document.querySelector(".message").textContent = "📉Too high number";
      } else {
        document.querySelector(".message").textContent =
          "You lost the game !!😭";
        document.querySelector("body").style.backgroundColor = "gray";

        document.querySelector(".letScore").textContent = score;
      }
    } else {
      if (score >= 1) {
        document.querySelector(".letScore").textContent = score = score - 1;
        document.querySelector(".message").textContent = "📈Too low Number";
      } else {
        document.querySelector(".message").textContent =
          "You lost the game !!😭";
        document.querySelector(".letScore").textContent = score;
      }
    }
  });
  // for again button doing to retrieve game again from start without touching the high score
  document.querySelector(".again").addEventListener("click", function () {
    score = 20;
    secretNumber = Math.floor(Math.random() * 20) + 1;
    document.querySelector("body").style.backgroundColor = "black";
    document.querySelector(".letScore").textContent = score;
    document.querySelector(".secret").textContent = "?";
    document.querySelector(".message").textContent = "Guess starting....";
    document.querySelector(".guess").value = "";
  });
});

// This comments for the whole of this code.... we can make this code refactor i mean minimize it without changing the functionalities of the code....to decrease duplicate code in order to keep the rule of keep dry code in programming we follow the rule of Refactor.😜💯💯😜
