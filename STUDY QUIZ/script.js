//dom elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSPan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");


const quizQuestions = [
 {
    question: "When designing a website, what does a wireframe represent?",
    answers: [
        {text: "a) Kamogelo", correct: false},
        {text: "b) A blueorint of the web page structure", correct: true},
        {text: "c) The programming code for functionality ", correct: false},
        {text: "d) The final colored graphics of the site", correct: false},
    ],
 },
 {
    question: "What is the primary purpose of vesion control system in sofware development?",
    answers: [
        {text: "a) To increase computer processing speed", correct: false},
        {text: "b) To create database diagrams", correct: false},
        {text: "c) To manage changes to source code over time and allow collaboration", correct: true},
        {text: "d) To test user interface colors", correct: false},
    ],
 },
 {
    question: "What does the acronym 'RAD' stand for in software development?",
    answers: [
        {text: "a) Reliable Application Design", correct: false},
        {text: "b) Rapid Application Development", correct: true},
        {text: "c) Rapid Automated debugging", correct: false},
        {text: "d) Realistic Algorithm Development", correct: false},
    ],
 },
 {
    question: "which of these is not a programming language?",
    answers: [
        {text: "a) Java", correct: "false"},
        {text: "b) Python", correct: "false"},
        {text: "c) Figma", correct: "true"},
        {text: "d) Javascript", correct: "false"},
    ],
 },
 {
    question: "When a developer says they are 'debugging' a program, what are they actually doing?",
    answers: [
        {text: "a) Installing a new operating system", correct: false},
        {text: "b) Designing the graphics and colors for the website", correct: false},
        {text: "c) Presenting the software to the client for the first time", correct: false},
        {text: "d) finding and correcting errors in the programs code", correct: true},
    ],
 },
 {
    question: "What is the main purpose of an API(Application Programming Interface) in modern software development?",
    answers: [
    {text: "a) To design user interface buttons", correct:false},
    {text: "b) To act as a physical hard drive for the server", correct:false},
    {text: "c) To allow two different software applications to communicate and exchange data", correct:true},
    {text: "d) To replace the need for a database", correct:false},
    ],
 },
 {
    question: "What is the difference between 'Authentication' and 'Authorization' in software security?",
    answers: [
        {text: "a) There is no difference, they mean the same thing.", correct:false},
        {text: "b) Authentication is for database, Authorization is for web.", correct:false},
        {text: "c) Authorization happens before a user provides a password.", correct:false},
        {text: "d) Authentication verifies who a user is, Authorization determines what they are allowed to do.", correct:true},
    ],
 },
 {
    question: "What is a 'Logic Error' in a program?",
    answers: [
        {text: "a) An Error that prevents the program from compiling.", correct: false},
        {text: "b) An Error that occurs when the program runs but produces the wrong output.", correct: true},
        {text: "c) A physical fault in the computer's memory.", correct: false},
        {text: "d) A mistake in the spelling of a variable name.", correct: false},
    ],
 },
];

//quiz state varables
let currentQuestionIndex = 0;
let score = 0;
//eyetsa gore is wa double clicka dai deng ka mistake e sa adda score gai two ko answeng ei one
let answersDisabled = false;

totalQuestionSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    //resert vars 
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    //reset state
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSPan.textContent = currentQuestionIndex + 1;

    //progress bar

    const progressPercent = ((currentQuestionIndex) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    //This it what makes the previous question not to appear on the next ones
    
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        //dataset is where i store my button elements 

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}  

function selectAnswer(event){
    if(answersDisabled) return;

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";


    //this is my feedback
    Array.from(answersContainer.children).forEach((button) =>{
        if(button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });


    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(()=> {
        currentQuestionIndex++;

        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) *100;

    if (percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good effort! Keep learning!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Try again to improve!";
    } else {
        resultMessage.textContent = "Keep studying! You'll get better!";
    }
}


function restartQuiz() {
    resultScreen.classList.remove("active");

    startQuiz();
}