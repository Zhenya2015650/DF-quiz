const quemed = [
  {
    question: "What are the names of the characters that have a 100 percent chance of appearing every 5 zones?",
    answers: ["Minions", "Boss", "Mini-boss", "Ultra-rare"],
    correct: 2
  },
  {
    question: "On what update will be Meistro?",
    answers: ["1.82", "1.15", "0.93", "1.36"],
    correct: 3
  },
  {
    question: "What mini-boss be on update 1.12,3?",
    answers: ["Garden", "Train-down", "fisher", "miner"],
    correct: 0
  },
  {
    question: "What plush has got 80 hp?",
    answers: ["Shrubi", "Dexter", "Koda", "JellyBell"],
    correct: 2
  }
];

const queasy = [
  {
    question: "What name of evil plush?",
    answers: ["twisted", "eviles", "reject", "rakers"],
    correct: 2
  },
  {
    question: "What name of seller of plush?",
    answers: ["Dolly", "Dexter", "Dyle", "Dandy"],
    correct: 0
  },
  {
    question: "What rarity has got beginer chapter?",
    answers: ["beginer", "comon", "beginses", "comonker"],
    correct: 1
  },
  {
    question: "What rarity JellyBell?",
    answers: ["Boss", "Main", "Rare", "Ultra"],
    correct: 0
  }
];

const quehar = [
  {
    question: "When was be kelly event?",
    answers: ["1.09,7", "1.0,2", "1.3,5", "0.3,8"],
    correct: 2
  },
  {
    question: "How many plush now?",
    answers: ["38", "39", "40", "45"],
    correct: 1
  }
];

let score = 0;
let currentQuestion = 0;
let questions = [];

const easyBtn = document.querySelector(".easy");
const mediumBtn = document.querySelector(".medium");
const hardBtn = document.querySelector(".hard");

const main = document.querySelector(".main");
const questionBlock = document.querySelector(".question");

const questionText = document.querySelector(".zone");
const answerButtons = document.querySelectorAll(".zone1");
const nextBtn = document.querySelector(".next");

const recordText = document.querySelector(".r");
const result = document.querySelector(".result");

let record = localStorage.getItem("record") || 0;
recordText.textContent = record;

// Запуск гри
function startQuiz(level) {
  questions = level;
  currentQuestion = 0;
  score = 0;

  main.style.display = "none";
  questionBlock.style.display = "block";

  showQuestion();
}

// Показ питання
function showQuestion() {
  const q = questions[currentQuestion];

  questionText.textContent = q.question;
  result.textContent = "";

  answerButtons.forEach((btn, index) => {
    btn.textContent = q.answers[index];
    btn.disabled = false;
    btn.style.backgroundColor = "";
  });
}

// Перевірка відповіді
answerButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const correctAnswer = questions[currentQuestion].correct;

    answerButtons.forEach(b => {
      b.disabled = true;
    });

    if (index === correctAnswer) {
      btn.style.backgroundColor = "green";
      result.textContent = "✅ Correct!";
      result.style.color = "green";
      score++;
    } else {
      btn.style.backgroundColor = "red";
      answerButtons[correctAnswer].style.backgroundColor = "green";

      result.textContent =
        `❌ Wrong! Correct answer: ${questions[currentQuestion].answers[correctAnswer]}`;
      result.style.color = "red";
    }
  });
});

// Наступне питання
nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
});

// Кінець гри
function finishQuiz() {
  alert(`Quiz finished!\nYour score: ${score}/${questions.length}`);

  if (score > record) {
    record = score;
    localStorage.setItem("record", record);
    recordText.textContent = record;
  }

  questionBlock.style.display = "none";
  main.style.display = "block";
}

// Вибір складності
easyBtn.addEventListener("click", () => {
  startQuiz(queasy);
});

mediumBtn.addEventListener("click", () => {
  startQuiz(quemed);
});

hardBtn.addEventListener("click", () => {
  startQuiz(quehar);
});