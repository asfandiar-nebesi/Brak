"use strict";

/*
 * =========================
 * Настройки
 * =========================
 */

const correctPassword = "блинблинский";


/*
 * =========================
 * Переменные
 * =========================
 */

let answer1 = "";
let answer2 = "";
let answer3 = "";


/*
 * =========================
 * Получаем элементы
 * =========================
 */

const passwordScreen =
  document.getElementById("passwordScreen");

const quizScreen =
  document.getElementById("quizScreen");

const resultScreen =
  document.getElementById("resultScreen");

const passwordForm =
  document.getElementById("passwordForm");

const passwordInput =
  document.getElementById("password");

const passwordError =
  document.getElementById("passwordError");

const question1 =
  document.getElementById("question1");

const question2 =
  document.getElementById("question2");

const question3 =
  document.getElementById("question3");

const reasonInput =
  document.getElementById("reason");

const solutionInput =
  document.getElementById("solution");

const reasonButton =
  document.getElementById("reasonButton");

const finishButton =
  document.getElementById("finishButton");

const restartButton =
  document.getElementById("restartButton");

const resultAnswer1 =
  document.getElementById("resultAnswer1");

const resultReason =
  document.getElementById("resultReason");

const resultSolution =
  document.getElementById("resultSolution");


/*
 * =========================
 * Пароль
 * =========================
 */

passwordForm.addEventListener("submit", function (event) {
  event.preventDefault();

  checkPassword();
});


function checkPassword() {
  const password =
    passwordInput.value.trim();

  if (password === correctPassword) {
    passwordScreen.classList.add("hidden");

    quizScreen.classList.remove("hidden");

    passwordError.textContent = "";

    passwordInput.value = "";

    return;
  }

  passwordError.textContent =
    "Неверный пароль 💔";

  passwordInput.focus();
}


/*
 * =========================
 * Вопрос 1
 * =========================
 */

const answerButtons =
  document.querySelectorAll(
    "[data-answer]"
  );

answerButtons.forEach((button) => {
  button.addEventListener("click", () => {
    answerQuestion1(
      button.dataset.answer
    );
  });
});


function answerQuestion1(answer) {
  answer1 = answer;

  question1.classList.add("hidden");

  question2.classList.remove("hidden");

  reasonInput.focus();
}


/*
 * =========================
 * Вопрос 2
 * =========================
 */

reasonButton.addEventListener(
  "click",
  answerQuestion2
);


function answerQuestion2() {
  const reason =
    reasonInput.value.trim();

  if (!reason) {
    alert(
      "Пожалуйста, напишите ответ 💜"
    );

    reasonInput.focus();

    return;
  }

  answer2 = reason;

  question2.classList.add("hidden");

  question3.classList.remove("hidden");

  solutionInput.focus();
}


/*
 * =========================
 * Вопрос 3
 * =========================
 */

finishButton.addEventListener(
  "click",
  finishQuiz
);


function finishQuiz() {
  const solution =
    solutionInput.value.trim();

  if (!solution) {
    alert(
      "Пожалуйста, напишите способ решения 💜"
    );

    solutionInput.focus();

    return;
  }

  answer3 = solution;

  showResults();
}


/*
 * =========================
 * Результаты
 * =========================
 */

function showResults() {
  quizScreen.classList.add("hidden");

  resultScreen.classList.remove("hidden");

  resultAnswer1.textContent = answer1;

  resultReason.textContent = answer2;

  resultSolution.textContent = answer3;
}


/*
 * =========================
 * Перезапуск
 * =========================
 */

restartButton.addEventListener(
  "click",
  restartQuiz
);


function restartQuiz() {
  answer1 = "";
  answer2 = "";
  answer3 = "";

  reasonInput.value = "";
  solutionInput.value = "";

  question1.classList.remove("hidden");

  question2.classList.add("hidden");

  question3.classList.add("hidden");

  resultScreen.classList.add("hidden");

  passwordScreen.classList.remove("hidden");

  passwordError.textContent = "";

  passwordInput.value = "";

  passwordInput.focus();
}


/*
 * =========================
 * Плавающие сердечки
 * =========================
 */

let heartCount = 0;

const MAX_HEARTS = 25;


function createHeart() {
  if (heartCount >= MAX_HEARTS) {
    return;
  }

  const heart =
    document.createElement("div");

  heart.className = "heart";

  heart.textContent =
    Math.random() > 0.5
      ? "♥"
      : "♡";

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.fontSize =
    15 + Math.random() * 30 + "px";

  const duration =
    4 + Math.random() * 5;

  heart.style.animationDuration =
    duration + "s";

  document.body.appendChild(heart);

  heartCount++;

  setTimeout(() => {
    heart.remove();

    heartCount--;
  }, duration * 1000);
}


/*
 * Создаём сердечко каждые 500 мс
 */

setInterval(createHeart, 500);
