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

let playerName = "";
let score = 0;
let currentQuestion = 0;
let quizQuestions = [];

const correctMessages = [
"🎉 Awesome!",
"🌟 Super Smart!",
"🦄 Great Job!",
"✨ Fantastic!",
"🥳 You got it!"
];

const tryMessages = [
"😊 Nice try!",
"🌈 Keep going!",
"💖 You're doing great!",
"⭐ Good effort!",
"🌸 Keep having fun!"
];

const questions = [
{
question:"What color is the sky on a sunny day?",
answers:["Blue","Purple","Orange","Pink"],
correct:"Blue"
},
{
question:"Which animal says 'Meow'?",
answers:["Cat","Dog","Cow","Duck"],
correct:"Cat"
},
{
question:"How many legs does a spider have?",
answers:["8","4","2","10"],
correct:"8"
},
{
question:"Which shape is round?",
answers:["Circle","Square","Triangle","Rectangle"],
correct:"Circle"
},
{
question:"Which fruit is yellow?",
answers:["Banana","Apple","Grape","Cherry"],
correct:"Banana"
},
{
question:"How many fingers are on one hand?",
answers:["5","3","7","10"],
correct:"5"
},
{
question:"Which animal can fly?",
answers:["Bird","Fish","Dog","Cat"],
correct:"Bird"
},
{
question:"What do bees make?",
answers:["Honey","Milk","Juice","Cake"],
correct:"Honey"
},
{
question:"What do you wear on your feet?",
answers:["Shoes","Hat","Gloves","Scarf"],
correct:"Shoes"
},
{
question:"What shines at night?",
answers:["Moon","Banana","Chair","Book"],
correct:"Moon"
},
{
question:"Would you like ice cream?",
answers:[
"YES 🍦",
"YES PLEASE 🍦🍦",
"OF COURSE 🍦🍦🍦"
],
correct:"ALL"
}
];

function shuffle(array){

for(let i=array.length-1;i>0;i--){

const j=Math.floor(Math.random()*(i+1));

[array[i],array[j]]=[array[j],array[i]];
}

return array;
}

function showScreen(screen){

[startScreen,quizScreen,resultScreen,certificateScreen]
.forEach(s=>s.classList.add("hidden"));

screen.classList.remove("hidden");
}

function startQuiz(){

playerName = playerNameInput.value.trim();

if(playerName === ""){
playerName = "Super Star";
}

score = 0;
currentQuestion = 0;

quizQuestions = shuffle([...questions]);

showScreen(quizScreen);

loadQuestion();
}

function loadQuestion(){

feedbackDiv.innerHTML = "";

const q = quizQuestions[currentQuestion];

questionCounter.textContent =
`Question ${currentQuestion+1} of ${quizQuestions.length}`;

progressBar.style.width =
`${(currentQuestion/quizQuestions.length)*100}%`;

questionText.textContent = q.question;

answersDiv.innerHTML = "";

const shuffledAnswers =
shuffle([...q.answers]);

shuffledAnswers.forEach(answer=>{

const btn = document.createElement("button");

btn.className = "answer-btn";

btn.textContent = answer;

btn.onclick = ()=>checkAnswer(answer,q,btn);

answersDiv.appendChild(btn);

});

}

function checkAnswer(answer,q,button){

const buttons =
document.querySelectorAll(".answer-btn");

buttons.forEach(btn=>btn.disabled=true);

let correct = false;

if(q.correct === "ALL"){
correct = true;
}
else{
correct = answer === q.correct;
}

if(correct){

score++;

button.classList.add("correct");

feedbackDiv.textContent =
correctMessages[
Math.floor(Math.random()*correctMessages.length)
];

playHappySound();
createConfetti();

}else{

button.classList.add("wrong");

feedbackDiv.textContent =
tryMessages[
Math.floor(Math.random()*tryMessages.length)
];

playOopsSound();
}

setTimeout(()=>{

currentQuestion++;

if(currentQuestion < quizQuestions.length){

loadQuestion();

}else{

showResults();

}

},1500);

}

function showResults(){

showScreen(resultScreen);

let message = "";

if(score <= 3){

message =
"🐣 You're learning and that's amazing!";

}else if(score <= 7){

message =
"🌟 Great job, Junior Genius!";

}else{

message =
"👑 WOW! You're a Super Brain Champion!";

}

finalMessage.textContent = message;

scoreDisplay.innerHTML =
`<strong>Score:</strong> ${score} / ${quizQuestions.length}`;

certificateName.textContent = playerName;

createConfetti();

}

function createConfetti(){

const container =
document.getElementById("confettiContainer");

for(let i=0;i<40;i++){

const piece =
document.createElement("div");

piece.className = "confetti";

piece.style.left =
Math.random()*100 + "vw";

piece.style.background =
[
"#ff8ec7",
"#8fd3ff",
"#ffe27a",
"#8ff0b8",
"#b18cff"
][Math.floor(Math.random()*5)];

piece.style.animationDuration =
(2 + Math.random()*2) + "s";

container.appendChild(piece);

setTimeout(()=>{
piece.remove();
},4000);

}

}

function playHappySound(){

try{

const ctx =
new (window.AudioContext ||
window.webkitAudioContext)();

const osc =
ctx.createOscillator();

const gain =
ctx.createGain();

osc.type="sine";
osc.frequency.value=700;

osc.connect(gain);
gain.connect(ctx.destination);

osc.start();

gain.gain.setValueAtTime(
0.15,
ctx.currentTime
);

gain.gain.exponentialRampToValueAtTime(
0.0001,
ctx.currentTime+0.3
);

osc.stop(ctx.currentTime+0.3);

}catch(e){}

}

function playOopsSound(){

try{

const ctx =
new (window.AudioContext ||
window.webkitAudioContext)();

const osc =
ctx.createOscillator();

const gain =
ctx.createGain();

osc.type="triangle";
osc.frequency.value=300;

osc.connect(gain);
gain.connect(ctx.destination);

osc.start();

gain.gain.setValueAtTime(
0.12,
ctx.currentTime
);

gain.gain.exponentialRampToValueAtTime(
0.0001,
ctx.currentTime+0.25
);

osc.stop(ctx.currentTime+0.25);

}catch(e){}

}

certificateBtn.onclick = ()=>{

showScreen(certificateScreen);

};

backBtn.onclick = ()=>{

showScreen(resultScreen);

};

printBtn.onclick = ()=>{

window.print();

};

playAgainBtn.onclick = ()=>{

showScreen(startScreen);

playerNameInput.value = "";

};

startBtn.onclick = startQuiz;