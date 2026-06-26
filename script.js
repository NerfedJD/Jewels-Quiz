document.addEventListener("DOMContentLoaded", function () {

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

// ===== Questions (20 Math) =====
const questions = [
{ question:"5 + 3?", answers:["6","7","8","9"], correct:"8" },
{ question:"10 - 4?", answers:["5","6","7","8"], correct:"6" },
{ question:"4 + 7?", answers:["10","11","12","13"], correct:"11" },
{ question:"9 - 5?", answers:["3","4","5","6"], correct:"4" },
{ question:"6 + 6?", answers:["10","11","12","13"], correct:"12" },
{ question:"13 - 7?", answers:["5","6","7","8"], correct:"6" },
{ question:"2 × 4?", answers:["6","8","10","12"], correct:"8" },
{ question:"10 ÷ 2?", answers:["4","5","6","7"], correct:"5" },
{ question:"8 + 5?", answers:["11","12","13","14"], correct:"13" },
{ question:"15 - 6?", answers:["8","9","10","11"], correct:"9" },
{ question:"5 × 2?", answers:["8","9","10","12"], correct:"10" },
{ question:"20 ÷ 5?", answers:["3","4","5","6"], correct:"4" },
{ question:"7 + 8?", answers:["13","14","15","16"], correct:"15" },
{ question:"18 - 9?", answers:["7","8","9","10"], correct:"9" },
{ question:"3 × 5?", answers:["10","12","15","18"], correct:"15" },
{ question:"12 ÷ 2?", answers:["5","6","7","8"], correct:"6" },
{ question:"9 + 9?", answers:["16","17","18","19"], correct:"18" },
{ question:"14 - 8?", answers:["5","6","7","8"], correct:"6" },
{ question:"10 + 10?", answers:["18","19","20","21"], correct:"20" },
{ question:"4 × 5?", answers:["16","18","20","24"], correct:"20" }
];

// ===== Helpers =====
function shuffle(arr){
for(let i=arr.length-1;i>0;i--){
let j=Math.floor(Math.random()*i);
[arr[i],arr[j]]=[arr[j],arr[i]];
}
return arr;
}

function showScreen(screen){
[startScreen,quizScreen,resultScreen,certificateScreen]
.forEach(s=>s.classList.add("hidden"));
screen.classList.remove("hidden");
}

// ===== Start =====
startBtn.onclick = function(){
playerName = playerNameInput.value || "Player";
score = 0;
currentQuestion = 0;

quizQuestions = shuffle([...questions]);

showScreen(quizScreen);
loadQuestion();
};

// ===== Load =====
function loadQuestion(){
const q = quizQuestions[currentQuestion];

questionCounter.textContent =
`Question ${currentQuestion+1} / ${quizQuestions.length}`;

progressBar.style.width =
((currentQuestion+1)/quizQuestions.length)*100 + "%";

questionText.textContent = q.question;

answersDiv.innerHTML = "";

q.answers.forEach(a=>{
const btn = document.createElement("button");
btn.className = "answer-btn";
btn.textContent = a;

btn.onclick = ()=>{
if(a === q.correct) score++;

feedbackDiv.textContent = (a === q.correct) ? "Correct!" : "Wrong!";
loadNext();
};

answersDiv.appendChild(btn);
});
}

// ===== Next =====
function loadNext(){
setTimeout(()=>{
currentQuestion++;
if(currentQuestion < quizQuestions.length){
loadQuestion();
}else{
showResult();
}
},800);
}

// ===== Result =====
function showResult(){
showScreen(resultScreen);

finalMessage.textContent =
score >= 15 ? "Amazing!" :
score >= 10 ? "Great job!" : "Keep practicing!";

scoreDisplay.textContent =
`Score: ${score} / ${quizQuestions.length}`;

certificateName.textContent = playerName;
}

// ===== Buttons =====
playAgainBtn.onclick = ()=>location.reload();
certificateBtn.onclick = ()=>showScreen(certificateScreen);
backBtn.onclick = ()=>showScreen(resultScreen);
printBtn.onclick = ()=>window.print();

});
