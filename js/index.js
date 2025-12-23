// ============================== THEME MANAGEMENT ==============================
const themeToggleCheckbox = document.querySelector("#themeToggleCheckbox");
const htmlElement = document.documentElement;

// Initialize theme from localStorage or default to light
function initTheme() {
  const savedTheme = localStorage.getItem("thinkQuestTheme") || "light";
  setTheme(savedTheme);
  // Sync checkbox state with theme (dark = checked, light = unchecked)
  if (themeToggleCheckbox) {
    themeToggleCheckbox.checked = savedTheme === "dark";
  }
}

// Set theme
function setTheme(theme) {
  htmlElement.setAttribute("data-theme", theme);
  localStorage.setItem("thinkQuestTheme", theme);
  // Update checkbox state to match theme
  if (themeToggleCheckbox) {
    themeToggleCheckbox.checked = theme === "dark";
  }
}

// Toggle theme
function toggleTheme() {
  const currentTheme = htmlElement.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  setTheme(newTheme);
}

// Setup theme toggle checkbox event listener
function setupThemeToggle() {
  if (themeToggleCheckbox) {
    themeToggleCheckbox.addEventListener("change", function() {
      // Checkbox checked = dark mode, unchecked = light mode
      const newTheme = this.checked ? "dark" : "light";
      setTheme(newTheme);
    });
  }
}

// Initialize theme on page load
initTheme();

// Initialize theme toggle after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupThemeToggle);
} else {
  setupThemeToggle();
}

// ============================== GLOBAL STATE ==============================
const categories = document.querySelectorAll(".category");
let chooseCategory;
let wholeScore;
let userScore = 0;
let currentQuizData = {
  questions: [],
  userAnswers: [],
  category: "",
  categoryName: "",
  difficulty: "",
  type: "",
  numberOfQuestions: 0,
  score: 0,
  date: ""
};

// ============================== DOM ELEMENTS ==============================
const numberOfQuestions = document.querySelector("#numberOfQuestions");
const questionDifficulty = document.querySelector("#difficulty");
const questionType = document.querySelector("#type");
const submitButton = document.querySelector("#submitBtn");
const nextQuestion = document.querySelector("#nextQuestion");
const viewScore = document.querySelector("#viewScore");
const mainSection = document.querySelector("main");
const questionSection = document.querySelector(".questions-section");
const scoreSection = document.querySelector(".score-section");
const startNewQuiz = document.querySelector("#startNewQuiz");
const checkQuestion = document.querySelector("#checkQuestion");
const correctMsg = document.querySelector("#correctMsg");
const wrongMsg = document.querySelector("#wrongMsg");
const questionNumberError = document.querySelector("#questionNumberError");
const questionDifficultyError = document.querySelector("#questionDifficultyError");
const questionTypeError = document.querySelector("#questionTypeError");
const categoryError = document.querySelector("#categoryError");
const footerSection = document.querySelector("#footerSection");
const subtitle = document.querySelector("#subtitle");
const viewHistory = document.querySelector("#viewHistory");
const historyModal = document.querySelector("#historyModal");
const closeHistoryModal = document.querySelector("#closeHistoryModal");
const closeHistoryBtn = document.querySelector("#closeHistoryBtn");
const startNewQuizFromHistory = document.querySelector("#startNewQuizFromHistory");

// ============================== EVENT BINDING ==============================

// Handle category selection with radio button logic
categories.forEach(category => {
  category.addEventListener("click", () => {
    categories.forEach(c => {
      c.classList.remove("selected");
      c.querySelector("input[type='radio']").checked = false;
    });
    category.classList.add("selected");
    category.querySelector("input[type='radio']").checked = true;
    chooseCategory = category.dataset.category;
    // Store category name for history
    const categoryName = category.querySelector("h5").textContent;
    currentQuizData.categoryName = categoryName;
  });
});

submitButton.addEventListener("click", e => {
  e.preventDefault();
  const amount = numberOfQuestions.value;
  const difficulty = questionDifficulty.value;
  const type = questionType.value;
  const category = chooseCategory;

  startQuiz(amount, difficulty, type, category);
  viewScore.classList.add("d-none");
});

viewScore.addEventListener("click", () => {
  questionSection.classList.add("d-none");
  scoreSection.classList.remove("d-none");
  getScore();
});

startNewQuiz.addEventListener("click", () => {
  location.reload();
});

// History Modal Event Listeners
if (viewHistory) {
  viewHistory.addEventListener("click", () => {
    openHistoryModal();
  });
}

if (closeHistoryModal) {
  closeHistoryModal.addEventListener("click", () => {
    closeHistoryModalFunc();
  });
}

if (closeHistoryBtn) {
  closeHistoryBtn.addEventListener("click", () => {
    closeHistoryModalFunc();
  });
}

if (startNewQuizFromHistory) {
  startNewQuizFromHistory.addEventListener("click", () => {
    closeHistoryModalFunc();
    location.reload();
  });
}

// Close modal on overlay click
if (historyModal) {
  const overlay = historyModal.querySelector(".history-modal-overlay");
  if (overlay) {
    overlay.addEventListener("click", () => {
      closeHistoryModalFunc();
    });
  }
}

// ============================== FORM UTILITIES ==============================

function clearInputs() {
  numberOfQuestions.value = '';
  questionDifficulty.selectedIndex = 0;
  questionType.selectedIndex = 0;
  categories.forEach(category => {
    category.classList.remove("selected");
    category.querySelector("input[type='radio']").checked = false;
  });
  chooseCategory = undefined;
}

function valuesAreGood() {
  const valueOfQuestions = Number(numberOfQuestions.value.trim());

  if (!numberOfQuestions.value.trim() || isNaN(valueOfQuestions) || valueOfQuestions < 1 || valueOfQuestions > 20) {
    questionNumberError.classList.remove("d-none");
    return false;
  }
  questionNumberError.classList.add("d-none");

  if (questionDifficulty.selectedIndex === 0) {
    questionDifficultyError.classList.remove("d-none");
    return false;
  }
  questionDifficultyError.classList.add("d-none");

  if (questionType.selectedIndex === 0) {
    questionTypeError.classList.remove("d-none");
    return false;
  }
  questionTypeError.classList.add("d-none");

  const isSelected = [...categories].some(category => category.classList.contains("selected"));
  if (!isSelected) {
    categoryError.classList.remove("d-none");
    return false;
  }
  categoryError.classList.add("d-none");

  return true;
}

// ============================== DATA HANDLING ==============================

async function getData(amount, difficulty, type, category) {
  const api = await fetch(`https://opentdb.com/api.php?amount=${amount}&category=${category}&difficulty=${difficulty}&type=${type}`);
  const response = await api.json();
  return response;
}

function getAnswers(questionList, questionIndex) {
  let answersArray = [...questionList[questionIndex].incorrect_answers];
  answersArray.push(questionList[questionIndex].correct_answer);
  return shuffleArray(answersArray);
}

function shuffleArray(array) {
  const arr = [...array]; // Create a copy to avoid mutating original
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function correctAnswer(questionsList, questionIndex) {
  return questionsList[questionIndex].correct_answer;
}

// ============================== QUESTION DISPLAY ==============================

function addAnswers(questionsList, questionIndex) {
  const answerBox = document.querySelector("#answers-container");
  const answers = getAnswers(questionsList, questionIndex);

  let htmlAnswers = answers.map(answer => `
    <div class="col-md-6 col-12">
      <div class="answer-option" data-answer="${answer}">
        <span class="checkbox"></span>
        <p class="answer-text">${answer}</p>
      </div>
    </div>`).join("");

  answerBox.innerHTML = htmlAnswers;
  checkboxTool();
  // Disable check button when new answers are loaded
  checkQuestion.disabled = true;
  checkQuestion.classList.add("disabled");
}

function addQuestion(questionsList, questionIndex) {
  const questionName = document.querySelector("#question-name");
  questionName.innerHTML = questionsList[questionIndex].question;
  addAnswers(questionsList, questionIndex);

  // Update progress bar
  updateProgressBar(questionIndex + 1, questionsList.length);

  checkQuestion.classList.remove("d-none");
  viewScore.classList.add("d-none");
}

function updateProgressBar(current, total) {
  const progressBar = document.querySelector("#progressBar");
  const percentage = (current / total) * 100;
  if (progressBar) {
    progressBar.style.width = percentage + "%";
  }
}

function checkboxTool() {
  const answerOptions = document.querySelectorAll(".answer-option");

  answerOptions.forEach(option => {
    option.addEventListener("click", () => {
      // Remove selection from all options
      answerOptions.forEach(opt => {
        opt.querySelector(".checkbox").classList.remove("checkbox-selected");
        opt.classList.remove("answer-selected");
        opt.setAttribute("data-selected", "false");
      });
      // Add selection to clicked option
      option.querySelector(".checkbox").classList.add("checkbox-selected");
      option.classList.add("answer-selected");
      option.setAttribute("data-selected", "true");
      
      // Enable check button when answer is selected
      checkQuestion.disabled = false;
      checkQuestion.classList.remove("disabled");
    });
  });
}

// ============================== QUIZ LOGIC ==============================

async function startQuiz(amount, difficulty, type, category) {
  if (!valuesAreGood()) return;

  let questionCounter = 0;
  nextQuestion.classList.add("d-none");
  viewScore.classList.add("d-none");  

  // Reset quiz data
  currentQuizData = {
    questions: [],
    userAnswers: [],
    category: category,
    categoryName: currentQuizData.categoryName || "",
    difficulty: difficulty,
    type: type,
    numberOfQuestions: amount,
    score: 0,
    date: ""
  };

  const data = await getData(amount, difficulty, type, category);
  const questions = data.results;

  // Store questions for history
  currentQuizData.questions = questions.map(q => ({
    question: q.question,
    correct_answer: q.correct_answer,
    incorrect_answers: q.incorrect_answers,
    type: q.type
  }));

  const wholeNumberOfQuestions = document.querySelector("#whole-number");
  const currentQuestionNumber = document.querySelector("#current-number");
  currentQuestionNumber.textContent = questionCounter + 1;
  wholeNumberOfQuestions.textContent = questions.length;
  wholeScore = questions.length;

  mainSection.classList.add("d-none");
  questionSection.classList.remove("d-none");
  footerSection.classList.add("d-none");
  subtitle.classList.add("d-none");
  
  // Initialize progress bar
  updateProgressBar(1, questions.length);
  
  addQuestion(questions, questionCounter);

  checkQuestion.addEventListener("click", () => handleAnswerCheck(questions, questionCounter));

  nextQuestion.addEventListener("click", () => {
    questionCounter++;
    if (questionCounter < questions.length) {
      currentQuestionNumber.textContent = questionCounter + 1;
      addQuestion(questions, questionCounter);
    }

    correctMsg.style.top = "-110%";
    wrongMsg.style.top = "-110%";

    checkQuestion.classList.remove("d-none");
    checkQuestion.disabled = true;
    checkQuestion.classList.add("disabled");
    nextQuestion.classList.add("d-none");

    if (questionCounter === questions.length - 1) {
      nextQuestion.classList.add("d-none");
    }
  });
}

function handleAnswerCheck(questions, questionIndex) {
  const answers = getAnswers(questions, questionIndex);
  const correct = correctAnswer(questions, questionIndex);
  const allAnswersBox = document.querySelectorAll(".answer-option");
  const allAnswers = document.querySelectorAll(".answer-text");

  let userAnswer = null;

  allAnswersBox.forEach((box, i) => {
    const answerText = allAnswers[i].innerHTML;
    if (box.dataset.selected === "true") {
      userAnswer = answerText;
    }
    if (answerText === correct) {
      box.classList.add("correct-answer");
    } else {
      box.classList.add("incorrect-answer");
    }
    box.style.pointerEvents = "none";
  });

  // Store user answer for history
  currentQuizData.userAnswers[questionIndex] = userAnswer || "";

  if (userAnswer === correct) {
    correctMsg.style.top = "50px";
    userScore++;
    setTimeout(() => correctMsg.style.top = "-110%", 3000);
  } else {
    wrongMsg.style.top = "50px";
    setTimeout(() => wrongMsg.style.top = "-110%", 3000);
  }

  checkQuestion.classList.add("d-none");
  checkQuestion.disabled = true;
  nextQuestion.classList.remove("d-none");

  if (questionIndex === questions.length - 1) {
    nextQuestion.classList.add("d-none");
    viewScore.classList.remove("d-none");
    // Save quiz data to localStorage when quiz completes
    saveQuizHistory();
  }
}

function getScore() {
  document.querySelector("#userScore").textContent = userScore;
  document.querySelector("#wholeScore").textContent = wholeScore;
  
  // Update quiz data with final score
  currentQuizData.score = userScore;
  
  // Calculate percentage
  const percentage = Math.round((userScore / wholeScore) * 100);
  
  // Update score indicator
  const scoreIndicatorFill = document.querySelector("#scoreIndicatorFill");
  const scorePercentage = document.querySelector("#scorePercentage");
  if (scoreIndicatorFill) {
    scoreIndicatorFill.style.width = percentage + "%";
  }
  if (scorePercentage) {
    scorePercentage.textContent = percentage + "%";
  }
  
  // Update performance feedback
  const performanceFeedback = document.querySelector("#performanceFeedback");
  if (performanceFeedback) {
    if (percentage >= 80) {
      performanceFeedback.textContent = "Excellent work! 🎉";
      performanceFeedback.className = "performance-feedback mb-4 feedback-excellent";
    } else if (percentage >= 50) {
      performanceFeedback.textContent = "Great job! 💪";
      performanceFeedback.className = "performance-feedback mb-4 feedback-good";
    } else {
      performanceFeedback.textContent = "Nice try! Practice makes perfect 🙂";
      performanceFeedback.className = "performance-feedback mb-4 feedback-ok";
    }
  }
}

// ============================== QUIZ HISTORY ==============================

function saveQuizHistory() {
  currentQuizData.date = new Date().toLocaleString();
  localStorage.setItem("thinkQuestQuizHistory", JSON.stringify(currentQuizData));
}

function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

function openHistoryModal() {
  const historyData = localStorage.getItem("thinkQuestQuizHistory");
  
  if (!historyData) {
    alert("No previous quiz found. Complete a quiz first!");
    return;
  }

  const history = JSON.parse(historyData);
  
  if (!history || !history.questions || history.questions.length === 0) {
    alert("No previous quiz found. Complete a quiz first!");
    return;
  }

  // Display quiz summary
  document.querySelector("#historyCategory").textContent = history.categoryName || "Unknown";
  document.querySelector("#historyDifficulty").textContent = history.difficulty ? history.difficulty.charAt(0).toUpperCase() + history.difficulty.slice(1) : "Unknown";
  document.querySelector("#historyQuestions").textContent = history.numberOfQuestions || history.questions.length;
  document.querySelector("#historyScore").textContent = `${history.score || 0} / ${history.questions.length}`;
  document.querySelector("#historyDate").textContent = history.date || "Unknown";

  // Display questions review
  const questionsList = document.querySelector("#questionsList");
  questionsList.innerHTML = "";

  history.questions.forEach((q, index) => {
    const userAnswer = history.userAnswers[index] || "";
    const correctAnswer = q.correct_answer;
    const isCorrect = userAnswer === correctAnswer;
    
    // Get all answers
    const allAnswers = [...q.incorrect_answers, correctAnswer];
    // Shuffle to match original order (we'll need to store this or reconstruct)
    const shuffledAnswers = shuffleArray([...allAnswers]);
    
    const questionCard = document.createElement("div");
    questionCard.className = "history-question-card";
    
    // Decode HTML entities
    const decodedQuestion = decodeHTML(q.question);
    const decodedAnswers = shuffledAnswers.map(a => decodeHTML(a));
    const decodedUserAnswer = userAnswer ? decodeHTML(userAnswer) : "";
    const decodedCorrectAnswer = decodeHTML(correctAnswer);
    
    questionCard.innerHTML = `
      <div class="history-question-header">
        <span class="question-number">Question ${index + 1}</span>
        <span class="question-status ${isCorrect ? 'correct' : 'incorrect'}">
          <i class="fas ${isCorrect ? 'fa-check-circle' : 'fa-times-circle'} me-1"></i>
          ${isCorrect ? 'Correct' : 'Incorrect'}
        </span>
      </div>
      <p class="history-question-text">${decodedQuestion}</p>
      <div class="history-answers">
        ${decodedAnswers.map(answer => {
          let answerClass = "history-answer";
          let icon = "";
          if (answer === decodedCorrectAnswer) {
            answerClass += " correct-answer-history";
            icon = '<i class="fas fa-check-circle me-2"></i>';
          } else if (answer === decodedUserAnswer && !isCorrect) {
            answerClass += " incorrect-answer-history";
            icon = '<i class="fas fa-times-circle me-2"></i>';
          }
          return `
            <div class="${answerClass}">
              ${icon}
              <span>${answer}</span>
            </div>
          `;
        }).join("")}
      </div>
    `;
    questionsList.appendChild(questionCard);
  });

  // Show modal
  historyModal.classList.remove("d-none");
  document.body.style.overflow = "hidden";
}

function closeHistoryModalFunc() {
  historyModal.classList.add("d-none");
  document.body.style.overflow = "auto";
}
