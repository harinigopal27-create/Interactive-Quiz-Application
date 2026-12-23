const questions = [
    {
        question: "Which language is used to structure web pages?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-style", "background", "color", "text-size"],
        answer: 2
    },
    {
        question: "Which keyword declares a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: 2
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1
    },
    {
        question: "Which SQL command retrieves data?",
        options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
        answer: 2
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which method converts JSON text into a JavaScript object?",
        options: [
            "JSON.stringify()",
            "JSON.parse()",
            "JSON.convert()",
            "JSON.object()"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: ["<!-- -->", "##", "//", "**"],
        answer: 2
    },
    {
        question: "Which technology is commonly used for styling web pages?",
        options: ["CSS", "SQL", "JDBC", "Spring"],
        answer: 0
    }
];

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const questionNumber = document.getElementById("questionNumber");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressBar = document.getElementById("progressBar");
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");

let currentQuestion = 0;
let score = 0;
let answered = false;

document.getElementById("startBtn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
document.getElementById("restartBtn").addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    answered = false;

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionElement.textContent = current.question;
    optionsElement.innerHTML = "";
    feedback.textContent = "";
    nextBtn.disabled = true;

    current.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option";
        button.textContent = option;

        button.addEventListener("click", () => selectAnswer(index));

        optionsElement.appendChild(button);
    });

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "View Results →"
            : "Next Question →";
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].answer;
    const optionButtons = optionsElement.querySelectorAll(".option");

    optionButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== correctIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
        feedback.textContent = "✓ Correct answer! Well done.";
        feedback.style.color = "#219653";
    } else {
        feedback.textContent =
            "✗ Incorrect. The correct answer is " +
            questions[currentQuestion].options[correctIndex] + ".";
        feedback.style.color = "#d64d4d";
    }

    scoreDisplay.textContent = `Score: ${score}`;
    nextBtn.disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage = Math.round((score / questions.length) * 100);

    document.getElementById("finalScore").textContent =
        `${score}/${questions.length}`;

    document.getElementById("percentage").textContent =
        `You scored ${percentage}%`;

    let message = "Good effort! Keep practicing and try again.";

    if (percentage === 100) {
        message = "Excellent! Perfect score. You are a quiz champion!";
    } else if (percentage >= 70) {
        message = "Great job! You have a strong understanding.";
    } else if (percentage >= 40) {
        message = "Good attempt! Keep learning and improving.";
    }

    document.getElementById("resultMessage").textContent = message;
}
