let questions = [];

let index = 0;
let score = 0;

const scoreElement = document.getElementById("score");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("result");

// Перемешивание массива
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Загружаем вопросы из JSON
async function loadQuestions() {
  try {
    const response = await fetch("questions.json");

    if (!response.ok) {
      throw new Error("Не удалось загрузить questions.json");
    }

    questions = await response.json();

    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("В файле нет вопросов");
    }

    shuffle(questions);
    showQuestion();
  } catch (error) {
    questionElement.textContent = "Ошибка загрузки теста";
    scoreElement.textContent = error.message;
  }
}

// Показываем вопрос
function showQuestion() {
  const current = questions[index];
  const progress = ((index + 1) / questions.length) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
  scoreElement.textContent = `Вопрос ${index + 1} из ${questions.length} | Очки: ${score}`;

  questionElement.textContent = current.q;

  answersElement.innerHTML = "";
  resultElement.textContent = "";

  const options = shuffle([...current.options]);

  options.forEach((option) => {
    const button = document.createElement("button");

    button.textContent = option;

    button.addEventListener("click", () => {
      checkAnswer(button, option);
    });

    answersElement.appendChild(button);
  });
}

// Проверяем ответ
function checkAnswer(button, answer) {
  const current = questions[index];

  const buttons = answersElement.querySelectorAll("button");

  buttons.forEach((item) => {
    item.disabled = true;
  });

  if (answer === current.correct) {
    button.classList.add("correct");

    score++;

    questionElement.textContent = "Верно!";
  } else {
    button.classList.add("wrong");

    questionElement.textContent = `Ошибка! Правильно: ${current.correct}`;

    buttons.forEach((item) => {
      if (item.textContent === current.correct) {
        item.classList.add("correct");
      }
    });
  }

  const nextButton = document.createElement("button");

  nextButton.textContent = "Далее →";
  nextButton.classList.add("next");

  nextButton.addEventListener("click", nextQuestion);

  answersElement.appendChild(nextButton);
}

// Следующий вопрос
function nextQuestion() {
  index++;

  if (index < questions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

// Завершение теста
function finishQuiz() {
  const percent = Math.round((score / questions.length) * 100);

  scoreElement.textContent = "Тестирование завершено";

  questionElement.textContent = `Результат: ${score} из ${questions.length} (${percent}%)`;

  answersElement.innerHTML = "";

  const restartButton = document.createElement("button");

  restartButton.textContent = "Начать сначала";
  restartButton.addEventListener("click", restartQuiz);

  answersElement.appendChild(restartButton);
}

// Начать заново
function restartQuiz() {
  index = 0;
  score = 0;

  shuffle(questions);

  showQuestion();
}

// Запуск программы
loadQuestions();
