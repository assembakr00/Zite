document.getElementById('year').textContent = new Date().getFullYear();

const welcomeScreen = document.getElementById("welcome-screen");
const siteContent = document.getElementById("site-content");
const bestProjectsPage = document.getElementById("best-projects");
const bestProjectsButton = document.getElementById("best-projects-toggle");
const welcomeChoice = document.getElementById("welcome-choice");
const guessGame = document.getElementById("guess-game");
const quizResult = document.getElementById("quiz-result");
const quizQuestion = document.getElementById("quiz-question");
const hintButton = document.getElementById("hint-button");
const quizHint = document.getElementById("quiz-hint");
const questionNumber = document.getElementById("question-number");
const quizAnswers = document.getElementById("quiz-answers");
const quizAnswerForm = document.getElementById("quiz-answer-form");
const typedAnswer = document.getElementById("typed-answer");
const answerFeedback = document.getElementById("answer-feedback");
const nextQuestion = document.getElementById("next-question");

const questions = [
    {
        question: "Which tools did I use to build this website?",
        type: "choice",
        options: ["HTML, CSS, and JavaScript", "React and Tailwind", "Python and Flask"],
        answer: "HTML, CSS, and JavaScript",
        hint: "One builds the page, one styles it, and one adds interactions."
    },
    {
        question: "Which game engine do I mainly use?",
        type: "choice",
        options: ["Godot", "Unity", "Unreal Engine"],
        answer: "Godot",
        hint: "It's the game engine listed as my main one."
    },
    {
        question: "Which database do I list alongside SQL?",
        type: "typed",
        answers: ["PostgreSQL", "Postgres"],
        answer: "PostgreSQL",
        hint: "Its name starts with “Post”."
    },
    {
        question: "What is the 2 hyphenated words i like to use in most of my games?",
        type: "typed",
        answers: ["Trust-Me", "Trust Me"],
        answer: "Trust-Me",
        hint: "It starts with “Trust”."
    },
    {
        question: "Which languages do I list under backend and core languages?",
        type: "choice",
        options: ["Python and Golang", "Java and Ruby", "C# and Swift"],
        answer: "Python and Golang",
        hint: "One is Python; the other is often called Go."
    },
    {
        question: "Which code editor do I use?",
        type: "typed",
        answers: ["Visual Studio Code", "VS Code", "Vscode"],
        answer: "Vscode",
        hint: "People often shorten it to VS Code."
    },
    {
        question: "Which terminal setup do I use?",
        type: "choice",
        options: ["WSL", "PowerShell", "Command Prompt"],
        answer: "WSL",
        hint: "It's a Linux environment that runs on Windows."
    }
];

welcomeScreen.hidden = false;
siteContent.inert = true;

let questionIndex = 0;
let correctAnswers = 0;

function skipWelcome() {
    welcomeScreen.hidden = true;
    siteContent.inert = false;
}

function startQuiz() {
    welcomeScreen.hidden = false;
    siteContent.inert = true;
    welcomeChoice.hidden = true;
    guessGame.hidden = false;
    quizResult.hidden = true;
    questionIndex = 0;
    correctAnswers = 0;
    showQuestion();
}

bestProjectsButton.addEventListener("click", () => {
    const showProjects = bestProjectsPage.hidden;
    bestProjectsPage.hidden = !showProjects;
    siteContent.hidden = showProjects;
    bestProjectsButton.textContent = showProjects ? "Back to site" : "Best Projects";
    bestProjectsButton.setAttribute("aria-expanded", showProjects);
});

function showQuestion() {
    const question = questions[questionIndex];
    questionNumber.textContent = questionIndex + 1;
    quizQuestion.textContent = question.question;
    quizHint.textContent = question.hint;
    quizHint.hidden = true;
    hintButton.hidden = false;
    answerFeedback.textContent = "";
    nextQuestion.hidden = true;
    quizAnswers.replaceChildren();
    quizAnswers.hidden = question.type !== "choice";
    quizAnswerForm.hidden = question.type !== "typed";
    typedAnswer.value = "";
    typedAnswer.disabled = false;
    quizAnswerForm.querySelector("button").disabled = false;

    if (question.type === "choice") {
        question.options.forEach((option) => {
            const button = document.createElement("button");
            button.className = "welcome-button quiz-answer";
            button.type = "button";
            button.textContent = option;
            button.addEventListener("click", () => checkAnswer(option));
            quizAnswers.append(button);
        });
    }
}

function checkAnswer(answer) {
    const question = questions[questionIndex];
    const answers = question.answers || [question.answer];
    const isCorrect = answers.some((correctAnswer) =>
        correctAnswer.toLowerCase().trim() === answer.toLowerCase().trim()
    );

    if (isCorrect) {
        correctAnswers++;
    }

    answerFeedback.textContent = isCorrect ? "Correct!" : "Not quite!";
    hintButton.hidden = true;
    quizAnswers.querySelectorAll("button").forEach((button) => {
        button.disabled = true;
    });
    typedAnswer.disabled = true;
    quizAnswerForm.querySelector("button").disabled = true;
    nextQuestion.textContent = questionIndex === questions.length - 1
        ? "Done for now"
        : "Next question";
    nextQuestion.hidden = false;
}

hintButton.addEventListener("click", () => {
    quizHint.hidden = false;
    hintButton.hidden = true;
});

document.getElementById("skip-welcome").addEventListener("click", skipWelcome);

document.getElementById("play-game").addEventListener("click", () => {
    startQuiz();
});

document.getElementById("back-to-welcome").addEventListener("click", () => {
    guessGame.hidden = true;
    welcomeChoice.hidden = false;
});

quizAnswerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkAnswer(typedAnswer.value);
});

nextQuestion.addEventListener("click", () => {
    if (questionIndex === questions.length - 1) {
        guessGame.hidden = true;
        quizResult.hidden = false;
        document.getElementById("quiz-mark").textContent =
            `You got ${correctAnswers} out of ${questions.length} correct!`;
        return;
    }

    questionIndex++;
    showQuestion();
});

document.getElementById("back-to-welcome-result").addEventListener("click", () => {
    quizResult.hidden = true;
    welcomeChoice.hidden = false;
});

document.getElementById("replay-game-link").addEventListener("click", (event) => {
    event.preventDefault();
    startQuiz();
});

const themebutton = document.getElementById("theme-toggle")
const themeIcon = themebutton.querySelector("img");
const htmlElement = document.documentElement;


themebutton.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "light" ? "dark" : "light";

    htmlElement.setAttribute("data-theme", nextTheme);
    themebutton.setAttribute("aria-label", `Switch to ${nextTheme === "light" ? "dark" : "light"} theme`);
    themeIcon.src = nextTheme === "light" ? "art/Sun.png" : "art/Moon.png";
    themeIcon.alt = nextTheme === "light" ? "Sun" : "Moon";

});


const menuButton = document.getElementById("menu-toggle");
const sideMenu = document.getElementById("side-menu");

menuButton.addEventListener("click", () => {
    sideMenu.classList.toggle("open");
});



const closeButton = document.getElementById("menu-close");

closeButton.addEventListener("click", () => {
    sideMenu.classList.remove("open");
});

sideMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        sideMenu.classList.remove("open");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        sideMenu.classList.remove("open");
    }
});