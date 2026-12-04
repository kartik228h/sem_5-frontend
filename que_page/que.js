
const questions = [
    {
        id: 1,
        question: "Which keyword declares a variable that can be reassigned?",
        options: ["let", "const", "return", "import"],
        answer: "let"
    },
    {
        id: 2,
        question: "Which value represents a true boolean?",
        options: ["true", "\"true\"", "1", "yes"],
        answer: "true"
    },
    {
        id: 3,
        question: "What does `2 + 3` evaluate to in JavaScript?",
        options: ["5", "23", "6", "undefined"],
        answer: "5"
    },
    {
        id: 4,
        question: "Which operator checks strict equality?",
        options: ["===", "=", "==", "!==="],
        answer: "==="
    },
    {
        id: 5,
        question: "Which array method adds an item to the end of an array?",
        options: ["push()", "pop()", "shift()", "slice()"],
        answer: "push()"
    },
    {
        id: 6,
        question: "What is the first index in a JavaScript array?",
        options: ["0", "1", "-1", "It has no index"],
        answer: "0"
    },
    {
        id: 7,
        question: "Which statement runs code when a condition is true?",
        options: ["if", "for", "break", "switchTo"],
        answer: "if"
    },
    {
        id: 8,
        question: "Which symbol starts a single-line comment?",
        options: ["//", "<!--", "**", "##"],
        answer: "//"
    },
    {
        id: 9,
        question: "Which function writes a message to the browser console?",
        options: ["console.log()", "print()", "alert.log()", "write()"],
        answer: "console.log()"
    },
    {
        id: 10,
        question: "Which keyword declares a function?",
        options: ["function", "method", "define", "func"],
        answer: "function"
    },
    {
        id: 11,
        question: "What does `typeof 42` return?",
        options: ["\"number\"", "\"string\"", "\"boolean\"", "\"object\""],
        answer: "\"number\""
    },
    {
        id: 12,
        question: "Which value means a variable has not been assigned a value?",
        options: ["undefined", "empty", "nullish", "false"],
        answer: "undefined"
    }
];

const quizSize = 10;
const quizDurationSeconds = 10 * 60;

function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[index]];
    }
    return shuffled;
}

const selectedQuestions = shuffle(questions).slice(0, quizSize);
const optionSets = selectedQuestions.map(question => shuffle(question.options));
const answers = new Array(selectedQuestions.length).fill(null);

const timerElement = document.querySelector("#timer");
const questionCountElement = document.querySelector("#question-count");
const answeredCountElement = document.querySelector("#answered-count");
const progressTrack = document.querySelector(".progress-track");
const progressBar = document.querySelector("#progress-bar");
const questionSection = document.querySelector("#question-section");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const submitButton = document.querySelector("#submit-button");
const quizContent = document.querySelector("#quiz-content");
const resultPanel = document.querySelector("#result-panel");
const resultTitle = document.querySelector("#result-title");
const resultMessage = document.querySelector("#result-message");

let currentIndex = 0;
let remainingSeconds = quizDurationSeconds;
let quizFinished = false;
let timerInterval;

function renderQuestion() {
    const question = selectedQuestions[currentIndex];
    questionCountElement.textContent = `Question ${currentIndex + 1} of ${selectedQuestions.length}`;
    answeredCountElement.textContent =
        `${answers.filter(answer => answer !== null).length} answered`;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === selectedQuestions.length - 1;

    const progress = ((currentIndex + 1) / selectedQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    progressTrack.setAttribute("aria-valuenow", String(currentIndex + 1));

    questionSection.replaceChildren();
    const questionLabel = document.createElement("p");
    questionLabel.className = "question-label";
    questionLabel.textContent = "Your question";
    questionSection.append(questionLabel);
    questionSection.append(renderQuestionComponent({
        question: question.question,
        options: optionSets[currentIndex],
        selectedOption: answers[currentIndex],
        onSelect: option => {
            answers[currentIndex] = option;
            answeredCountElement.textContent =
                `${answers.filter(answer => answer !== null).length} answered`;
        }
    }));
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function updateTimer() {
    timerElement.textContent = formatTime(remainingSeconds);
    timerElement.classList.toggle("is-urgent", remainingSeconds <= 2 * 60);
}

function finishQuiz(isTimeUp = false) {
    if (quizFinished) return;

    quizFinished = true;
    window.clearInterval(timerInterval);
    quizContent.hidden = true;
    resultPanel.hidden = false;
    resultTitle.textContent = isTimeUp ? "Time is up!" : "Your answers are submitted";
    const answered = answers.filter(answer => answer !== null).length;
    const score = answers.filter(
        (answer, index) => answer === selectedQuestions[index].answer
    ).length;
    const percentage = Math.round((score / selectedQuestions.length) * 100);
    resultMessage.textContent =
        `You scored ${score} of ${selectedQuestions.length} (${percentage}%). You answered ${answered} of ${selectedQuestions.length} questions.`;
}

previousButton.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex -= 1;
        renderQuestion();
    }
});

nextButton.addEventListener("click", () => {
    if (currentIndex < selectedQuestions.length - 1) {
        currentIndex += 1;
        renderQuestion();
    }
});

submitButton.addEventListener("click", () => finishQuiz());

renderQuestion();
updateTimer();
timerInterval = window.setInterval(() => {
    remainingSeconds -= 1;
    updateTimer();

    if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        updateTimer();
        finishQuiz(true);
    }
}, 1000);
