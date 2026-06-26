// ===== Elements =====

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const certificateScreen = document.getElementById("certificateScreen");

const startBtn = document.getElementById("startBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const certificateBtn = document.getElementById("certificateBtn");
const printBtn = document.getElementById("printBtn");
const backBtn = document.getElementById("backBtn");

const playerNameInput = document.getElementById("playerName");

const questionText = document.getElementById("questionText");
const answersDiv = document.getElementById("answers");
const feedbackDiv = document.getElementById("feedback");

const progressBar = document.getElementById("progressBar");
const questionCounter = document.getElementById("questionCounter");

const finalMessage = document.getElementById("finalMessage");
const scoreDisplay = document.getElementById("scoreDisplay");
const certificateName = document.getElementById("certificateName");

// ===== Game Variables =====

let playerName = "";
let score = 0;
let currentQuestion = 0;
let quizQuestions = [];

// ===== Messages =====

const correctMessages = [
"Awesome!",
"Great Job!",
"Fantastic!",
"Excellent!",
"You got it!"
];

const tryMessages = [
"Nice try!",
"Keep going!",
"Good effort!",
"You can do it!",
"Keep learning!"
];

// ===== Quiz Questions =====

const questions = [

{
question:"What is 5 + 3?",
answers:["6","7","8","9"],
correct:"8"
},

{
question:"What is 10 - 4?",
answers:["5","6","7","8"],
correct:"6"
},

{
question:"What is 4 + 7?",
answers:["10","11","12","13"],
correct:"11"
},

{
question:"What is 9 - 5?",
answers:["3","4","5","6"],
correct:"4"
},

{
question:"What is 6 + 6?",
answers:["10","11","12","13"],
correct:"12"
},

{
question:"What is 13 - 7?",
answers:["5","6","7","8"],
correct:"6"
},

{
question:"What is 2 × 4?",
answers:["6","8","10","12"],
correct:"8"
},

{
question:"What is 10 ÷ 2?",
answers:["4","5","6","7"],
correct:"5"
},

{
question:"What is 8 + 5?",
answers:["11","12","13","14"],
correct:"13"
},

{
question:"What is 15 - 6?",
answers:["8","9","10","11"],
correct:"9"
},

{
question:"What is 5 × 2?",
answers:["8","9","10","12"],
correct:"10"
},

{
question:"What is 20 ÷ 5?",
answers:["3","4","5","6"],
correct:"4"
},

{
question:"What is 7 + 8?",
answers:["13","14","15","16"],
correct:"15"
},

{
question:"What is 18 - 9?",
answers:["7","8","9","10"],
correct:"9"
},

{
question:"What is 3 × 5?",
answers:["10","12","15","18"],
correct:"15"
},

{
question:"What is 12 ÷ 2?",
answers:["5","6","7","8"],
correct:"6"
},

{
question:"What is 9 + 9?",
answers:["16","17","18","19"],
correct:"18"
},

{
question:"What is 14 - 8?",
answers:["5","6","7","8"],
correct:"6"
},

{
question:"What is 10 + 10?",
answers:["18","19","20","21"],
correct:"20"
},

{
question:"What is 4 × 5?",
answers:["16","18","20","24"],
correct:"20"
}

];
// ===== Shuffle =====

function shuffle(array){

for(let i=array.length-1;i>0;i--){

const j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];

}

return array;

}

// ===== Change Screens =====

function showScreen(screen){

[startScreen,quizScreen,resultScreen,certificateScreen]
.forEach(s=>s.classList.add("hidden"));

screen.classList.remove("hidden");

}

// ===== Start Quiz =====

function startQuiz(){

playerName = playerNameInput.value.trim();

if(playerName===""){
playerName="Super Star";
}

score=0;
currentQuestion=0;

quizQuestions=shuffle([...questions]);

showScreen(quizScreen);

loadQuestion();

}

// ===== Load Question =====

function loadQuestion() {

feedbackDiv.textContent = "";

const q = quizQuestions[currentQuestion];

questionCounter.textContent =
`Question ${currentQuestion + 1} of ${quizQuestions.length}`;

progressBar.style.width =
`${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

questionText.textContent = q.question;

answersDiv.innerHTML = "";

const shuffledAnswers = shuffle([...q.answers]);

shuffledAnswers.forEach(answer => {

const btn = document.createElement("button");

btn.className = "answer-btn";

btn.textContent = answer;

btn.onclick = () => checkAnswer(answer, q, btn);

answersDiv.appendChild(btn);

});

}

// ===== Check Answer =====

function checkAnswer(answer, q, button) {

const buttons = document.querySelectorAll(".answer-btn");

buttons.forEach(btn => btn.disabled = true);

if (answer === q.correct) {

score++;

button.classList.add("correct");

feedbackDiv.textContent =
correctMessages[
Math.floor(Math.random() * correctMessages.length)
];

playHappySound();

createConfetti();

} else {

button.classList.add("wrong");

buttons.forEach(btn => {

if (btn.textContent === q.correct) {
btn.classList.add("correct");
}

});

feedbackDiv.textContent =
tryMessages[
Math.floor(Math.random() * tryMessages.length)
];

playOopsSound();

}

setTimeout(() => {

currentQuestion++;

if (currentQuestion < quizQuestions.length) {

loadQuestion();

} else {

showResults();

}

}, 1500);

}

// ===== Show Results =====

function showResults() {

showScreen(resultScreen);

let message = "";

if (score <= 3) {

message = "Good try! Keep learning!";

}
else if (score <= 7) {

message = "Great job! You're doing really well!";

}
else if (score <= 9) {

message = "Excellent! You're a quiz superstar!";

}
else {

message = "Perfect Score! Amazing work!";

}

finalMessage.textContent = message;

scoreDisplay.innerHTML =
`<strong>Score:</strong> ${score} / ${quizQuestions.length}`;

certificateName.textContent = playerName;

createConfetti();

  }

// ===== Confetti =====

function createConfetti() {

const container = document.getElementById("confettiContainer");

for (let i = 0; i < 40; i++) {

const piece = document.createElement("div");

piece.className = "confetti";

piece.style.left = Math.random() * 100 + "vw";

piece.style.background = [
"#ff8ec7",
"#8fd3ff",
"#ffe27a",
"#8ff0b8",
"#b18cff"
][Math.floor(Math.random() * 5)];

piece.style.animationDuration =
(2 + Math.random() * 2) + "s";

container.appendChild(piece);

setTimeout(() => {
piece.remove();
}, 4000);

}

}

// ===== Happy Sound =====

function playHappySound() {

try {

const ctx =
new (window.AudioContext || window.webkitAudioContext)();

const osc = ctx.createOscillator();
const gain = ctx.createGain();

osc.type = "sine";
osc.frequency.value = 700;

osc.connect(gain);
gain.connect(ctx.destination);

gain.gain.setValueAtTime(0.15, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(
0.0001,
ctx.currentTime + 0.3
);

osc.start();
osc.stop(ctx.currentTime + 0.3);

} catch (e) {}

}

// ===== Wrong Answer Sound =====

function playOopsSound() {

try {

const ctx =
new (window.AudioContext || window.webkitAudioContext)();

const osc = ctx.createOscillator();
const gain = ctx.createGain();

osc.type = "triangle";
osc.frequency.value = 300;

osc.connect(gain);
gain.connect(ctx.destination);

gain.gain.setValueAtTime(0.12, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(
0.0001,
ctx.currentTime + 0.25
);

osc.start();
osc.stop(ctx.currentTime + 0.25);

} catch (e) {}

}

// ===== Buttons =====

certificateBtn.onclick = () => {

showScreen(certificateScreen);

};

backBtn.onclick = () => {

showScreen(resultScreen);

};

printBtn.onclick = () => {

window.print();

};

playAgainBtn.onclick = () => {

showScreen(startScreen);

playerNameInput.value = "";

score = 0;
currentQuestion = 0;

progressBar.style.width = "0%";

feedbackDiv.textContent = "";

};

startBtn.onclick = startQuiz;
