// quiz.js

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 20;

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Hyper Text Meta Language",
      "Hyper Text Multiple Language",
      "Hyper Tool Multi Language"
    ],
    answer: 0
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Creative Style Sheets",
      "Computer Style Sheets"
    ],
    answer: 0
  },
  {
    question: "What does JS stand for?",
    options: [
      "JavaScript",
      "JavaSource",
      "JustScript",
      "JScript"
    ],
    answer: 0
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    options: [
      "<style>",
      "<script>",
      "<css>",
      "<link>"
    ],
    answer: 0
  },
  {
    question: "Which property is used to change the background color in CSS?",
    options: [
      "background-color",
      "color",
      "bgcolor",
      "background"
    ],
    answer: 0
  }
];

const displayName = document.getElementById('displayName');
const questionContainer = document.getElementById('question-container');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const optionsForm = document.getElementById('options-form');
const nextButton = document.getElementById('next-button');
const timerDisplay = document.getElementById('timer');
const resultContainer = document.getElementById('result-container');
const resultText = document.getElementById('result-text');
const restartButton = document.getElementById('restart-button');

function showUserNameFromURL() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name');
  if (name && displayName) {
    displayName.innerText = decodeURIComponent(name);
  }
}

function startTimer() {
  timeLeft = 20;
  timerDisplay.innerText = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.innerText = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      handleNext();
    }
  }, 1000);
}

function showQuestion() {
  clearInterval(timer);
  startTimer();
  const currentQuestion = questions[currentQuestionIndex];
  questionNumber.innerText = `Question ${currentQuestionIndex + 1}/${questions.length}`;
  questionText.innerText = currentQuestion.question;
  optionsForm.innerHTML = '';
  currentQuestion.options.forEach((option, index) => {
    const label = document.createElement('label');
    label.classList.add('flex', 'items-center', 'space-x-3');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = index;
    input.classList.add('appearance-none', 'w-5', 'h-5', 'rounded-full', 'border-2', 'border-[#5EB562]', 'checked:bg-[#5EB562]', 'cursor-pointer');
    label.appendChild(input);
    const span = document.createElement('span');
    span.innerText = option;
    label.appendChild(span);
    optionsForm.appendChild(label);
  });
}

function handleNext() {
  clearInterval(timer);
  const selectedOption = optionsForm.querySelector('input[name="answer"]:checked');
  if (selectedOption && parseInt(selectedOption.value) === questions[currentQuestionIndex].answer) {
    score++;
  }
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionContainer.classList.add('hidden');
  resultContainer.classList.remove('hidden');
  resultText.innerText = `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add('hidden');
  questionContainer.classList.remove('hidden');
  showQuestion();
}

window.addEventListener('DOMContentLoaded', () => {
  showUserNameFromURL();
  showQuestion();
  nextButton.addEventListener('click', handleNext);
  restartButton.addEventListener('click', restartQuiz);
});
