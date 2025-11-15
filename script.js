const questions = [
    {
        question: "Which skill is expected to be the most in-demand in 2025?",
        choices: ["Data Entry", "Generative AI & Automation", "Basic Programming", "Mechanical Drafting"],
        correct: "Generative AI & Automation"
    },
    {
        question: "Which online platform launched the “SkillBoost 2025” certificate programs?",
        choices: ["Coursera", "Udemy", "LinkedIn Learning", "Skillshare"],
        correct: "LinkedIn Learning"
    },
    {
        question: "Which is the most trending design course in 2025?",
        choices: ["Logo Design Essentials", "Webflow Development", "Figma UI/UX Advanced", "Photoshop Basics"],
        correct: "Figma UI/UX Advanced"
    },
    {
        question: "Which field recently introduced a major AI-integrated curriculum update?",
        choices: ["Civil Engineering", "Healthcare", "Hotel Management", "Fashion Designing"],
        correct: "Healthcare"
    },
    {
        question: "What emerging technology is transforming the finance sector in 2025?",
        choices: ["Blockchain and Cryptocurrencies", "Traditional Banking", "Manual Accounting", "Paper-based Transactions"],
        correct: "Blockchain and Cryptocurrencies"
    },
    {
        question: "Which programming language is gaining popularity for AI development in 2025?",
        choices: ["Python", "Java", "C++", "Ruby"],
        correct: "Python"
    },
    {
        question: "Which global tech company became the first to cross a $4 trillion valuation?",
        choices: ["Microsoft", "Apple", "Google", "Nvidia"],
        correct: "Microsoft"
    },
    {
        question: "What is the primary focus of the 'Metaverse' trend in 2025?",
        choices: ["Virtual Reality and Augmented Reality", "Traditional Social Media", "2D Gaming", "Print Media"],
        correct: "Virtual Reality and Augmented Reality"
    },
    {
        question: "Which initiative was launched by the Indian government in 2025 to boost AI adoption?",
        choices: ["Make in India 3.0", "Digital India AI Mission", "Skill India Tech Upgrade", "BharatNet Ultra"],
        correct: "Digital India AI Mission"
    },
    {
        question: "What is a key skill for professionals to thrive in the 2025 job market?",
        choices: ["Adaptability and Continuous Learning", "Fixed Skill Sets", "Ignoring Technology", "Avoiding Change"],
        correct: "Adaptability and Continuous Learning"
    }
];

let questionIndex = 0;
let score = 0;
let timer;
let timeLeft = 10;

const questionDisplay = document.getElementById("question-display");
const answerChoices = document.getElementById("answer-choices");
const nextButton = document.getElementById("next-button");
const timerDisplay = document.getElementById("timer");
const resultDisplay = document.getElementById("result-display");
const restartButton = document.getElementById("restart-button");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function startTimer() {
    timeLeft = 10;
    timerDisplay.textContent = `Time Left: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Time Left: ${timeLeft}s`;

        if (timeLeft === 0) {
            clearInterval(timer);
            highlightCorrectAnswer();
            disableButtons();
            setTimeout(nextQuestion, 1500);
        }
    }, 1000);
}

function loadQuestion() {
    clearInterval(timer);
    startTimer();

    let q = questions[questionIndex];
    questionDisplay.textContent = q.question;

    answerChoices.innerHTML = "";
    let choices = shuffle([...q.choices]);

    choices.forEach(choice => {
        let btn = document.createElement("button");
        btn.textContent = choice;
        btn.className = "choice-btn";
        btn.onclick = () => checkAnswer(btn, q.correct);
        answerChoices.appendChild(btn);
    });
}

function checkAnswer(selectedBtn, correct) {
    clearInterval(timer);

    if (selectedBtn.textContent === correct) {
        score++;
        selectedBtn.style.background = "green";
    } else {
        selectedBtn.style.background = "red";
        highlightCorrectAnswer();
    }

    disableButtons();
    setTimeout(nextQuestion, 800);
}

function highlightCorrectAnswer() {
    let correct = questions[questionIndex].correct;
    [...answerChoices.children].forEach(btn => {
        if (btn.textContent === correct) {
            btn.style.background = "green";
            btn.style.color = "white";
        }
    });
}

function disableButtons() {
    [...answerChoices.children].forEach(btn => (btn.disabled = true));
}

function nextQuestion() {
    questionIndex++;

    if (questionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    questionDisplay.style.display = "none";
    answerChoices.style.display = "none";
    nextButton.style.display = "none";
    timerDisplay.style.display = "none";

    resultDisplay.textContent = `You scored ${score} out of ${questions.length}!`;
    restartButton.style.display = "block";
}

function startQuiz() {
    questionIndex = 0;
    score = 0;

    shuffle(questions);

    questionDisplay.style.display = "block";
    answerChoices.style.display = "block";
    nextButton.style.display = "block";
    timerDisplay.style.display = "block";
    resultDisplay.textContent = "";
    restartButton.style.display = "none";

    loadQuestion();
}

nextButton.onclick = nextQuestion;
restartButton.onclick = startQuiz;

startQuiz();
