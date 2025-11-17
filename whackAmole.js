const scoreDisplay = document.querySelector('#score');
const timeLeftDisplay = document.querySelector('#timeLeft');
const maxScoreDisplay = document.querySelector('#maxScore');
const startBtn = document.querySelector('#startBtn');
const holes = document.querySelectorAll('.hole');
const moles = document.querySelectorAll('.mole');
const hitsDisplay = document.querySelector('#hits');
const pauseBtn = document.querySelector('#pauseBtn');
const resumeBtn = document.querySelector('#resumeBtn');
const resetBtn = document.querySelector('#resetStreakBtn');
const lastScoreDisplay = document.querySelector('.lastscore');
const fastestDisplay=document.querySelector('.fastest');

var score = 0;
var hits = 0;
var timeleft = 60;
var time = timeleft;
var bestScore = 0;
var playGame = false; // so that user can click the buttons only after clicking start game
var gameld = null;
var pause = false;
var pausetime = 0;
var min = 100;
var max = 500;
var lastScore = 0;
var fastest=0;
var moleStartTime=0;
let timeTaken=0;

function main() {
    onLoad();
    display();
}

function onLoad() {
    let temp = localStorage.getItem('highScore');
    if (temp != null) {
        bestScore = temp;
    }
    else {
        bestScore = 0;
    }
}

function display() {
    scoreDisplay.textContent = score;
    timeLeftDisplay.textContent = time;
    maxScoreDisplay.textContent = bestScore;
    scoreDisplay.style.color = "white";
    hitsDisplay.textContent = hits;
}

main();

function randomTimeGenerator(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}

function timer() {
    random();
    let gameTimer = setInterval(() => {
        if (!pause) {
            if (time === -1) {
                clearInterval(gameTimer);
                playGame = false;
                moles.forEach(mole => mole.classList.remove('up'));
                alert(`Your score is ${score}`); 

                lastScore = score;  // 7. "Last Game Score" Using sessionStorage
                sessionStorage.setItem('lastScore', lastScore);
                lastScoreDisplay.textContent = `Last Game Score : ${lastScore}`;

                score = 0;
                hits = 0;
                scoreDisplay.textContent = score;
                hitsDisplay.textContent = "0";
                startBtn.textContent = "Play Again"; //3. Start Button Says "Play Again"

                sessionStorage.setItem('fastestHit', fastest);   // 8. "Fastest Hit" Timer Using sessionStorage
                fastestDisplay.textContent=`Fastest: ${fastest}ms`;
            } else {
                timeLeftDisplay.textContent = time;
                time--;
            }
        } else {
            clearInterval(gameTimer);
            pausetime = time;
        }
    }, 1000);
}

function random() {

    let speedMin = min; // 4. Mole Speed Increases (Time Left < 10)
    let speedMax = max;

    if (time < 10) {
        speedMin = 80;
        speedMax = 200;
    }

    var randomTime = randomTimeGenerator(speedMin, speedMax);

    if (!playGame) {
        return
    };
    moles.forEach(mole => mole.classList.remove('up'));
    let index = Math.floor(Math.random() * holes.length);
    let hole = holes[index];
    let mole = moles[index];
    if (!pause) {
        setTimeout(() => {
            mole.classList.add('up');
            moleStartTime=Date.now();
            hole.addEventListener('click', () => {
                if (!playGame || pause) return;
                if (mole.classList.contains('up')) {

                    timeTaken = Date.now() - moleStartTime;  // 8. "Fastest Hit" Timer Using sessionStorage
                    console.log(timeTaken);
                    if (fastest === 0 || timeTaken < fastest) {
                        fastest = timeTaken;
                    }

                    
                    mole.classList.remove('up');
                    score++;
                    hits++; //5. Hit Counter (Separate from Score)
                    hitsDisplay.textContent = hits;

                    scoreDisplay.textContent = score;

                    let whack = document.createElement('div'); //2. "Whack!" Message on Hit
                    whack.classList.add('whack-text');
                    whack.textContent = "Whack!";
                    hole.appendChild(whack);

                    setTimeout(() => {
                        whack.remove();
                    }, 100);

                    if (score > bestScore) {
                        bestScore = score;
                        localStorage.setItem('highScore', bestScore);
                        maxScoreDisplay.textContent = bestScore;

                        maxScoreDisplay.style.textShadow = "0 0 5px yellow" // 6. "New Record!" Glow on Best Score
                        setInterval(() => {
                            maxScoreDisplay.style.textShadow = "none"
                        }, 1000)
                    }
                    if (score > 50) {
                        scoreDisplay.style.color = "gold"; //1. Score Turns Gold When > 50
                    }

                    random();
                }
            })
        }, randomTime)
    }
}

function startGame() {
    if (playGame) return;
    time = timeleft;
    score = 0;
    hits = 0;
    hitsDisplay.textContent = "0";
    playGame = true;
    pause = false;
    lastScoreDisplay.textContent="";
    timer();
    display();
}

startBtn.addEventListener('click', startGame);

resetBtn.addEventListener('click', () => {
    localStorage.clear();
    bestScore = 0;
    maxScoreDisplay.textContent = bestScore;
    display();
})

pauseBtn.addEventListener('click', () => {
    pause = true;
})

resumeBtn.addEventListener('click', () => {
    pause = false;
    timeleft = pausetime;
    timer();
})
