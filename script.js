const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Mark Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2
  },
  {
    question: "Which is used to make websites interactive?",
    options: ["CSS", "HTML", "Python", "JavaScript"],
    answer: 3
  },
  {
    question: "Which tag is used for a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: 0
  },
  {
    question: "Which property changes text color in CSS?",
    options: ["font-color", "text-color", "color", "bgcolor"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");

function loadQuestion() {
  selectedOption = null;
  nextBtn.disabled = true;

  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  progress.textContent = `Question ${currentQuestion + 1} of 5`;

  q.options.forEach((opt, index) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = opt;

    div.onclick = () => {
      if (selectedOption !== null) return;

      selectedOption = index;
      nextBtn.disabled = false;

      const options = document.querySelectorAll(".option");

      options.forEach((o, i) => {
        if (i === q.answer) {
          o.classList.add("correct");
        } else if (i === selectedOption) {
          o.classList.add("wrong");
        }
      });

      if (selectedOption === q.answer) {
        score++;
      }
    };

    optionsEl.appendChild(div);
  });
}

nextBtn.onclick = () => {
  if (selectedOption === null) return;

  currentQuestion++;

  if (currentQuestion === questions.length) {
    showResult();   // ✅ only after last question
  } else {
    loadQuestion();
  }
};

function showResult() {
  document.querySelector(".quiz-container").style.display = "none";

  const result = document.getElementById("result");
  result.classList.remove("hidden");
  result.style.display = "flex"; // ✅ force center layout

  const percentage = Math.round((score / questions.length) * 100);

  document.getElementById("finalScore").textContent = `${score}/5`;
  document.getElementById("percentage").textContent = `Percentage: ${percentage}%`;

  let message = "";

  if (score === 5) {
    message = "🔥 Excellent! You're a Web Dev Pro!";
  } else if (score >= 3) {
    message = "👍 Good Job!";
  } else {
    message = "📚 Keep Learning!";
  }

  document.getElementById("message").textContent = message;

  if (score > 2) startConfetti();
}

/* 🎉 CONFETTI */
function startConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 100 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 8 + 2,
    speed: Math.random() * 3 + 2
  }));

  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach(p => {
      p.y += p.speed;
      if (p.y > canvas.height) p.y = 0;

      ctx.fillStyle = `hsl(${Math.random()*360}, 100%, 50%)`;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(update);
  }

  update();
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;

  document.querySelector(".quiz-container").style.display = "block";

  const result = document.getElementById("result");
  result.classList.add("hidden");
  result.style.display = "none";

  loadQuestion();
}
loadQuestion();