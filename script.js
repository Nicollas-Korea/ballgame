const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");

let score = 0;
let timeLeft = 10;
let gameInterval;
let spawnInterval;

const breads = [
  { emoji: "🥐", score: 1 }, // 소라빵 느낌
  { emoji: "🍩", score: 1 }, // 마카롱 대체
  { emoji: "🍞", score: 10 } // 식빵 (보너스)
];

function randomPosition() {
  const x = Math.random() * (gameArea.clientWidth - 50);
  const y = Math.random() * (gameArea.clientHeight - 50);
  return { x, y };
}

function spawnBread() {
  const bread = document.createElement("div");
  bread.classList.add("bread");

  const randomBread = breads[Math.floor(Math.random() * breads.length)];
  bread.textContent = randomBread.emoji;

  const { x, y } = randomPosition();
  bread.style.left = x + "px";
  bread.style.top = y + "px";

  bread.onclick = () => {
    score += randomBread.score;
    scoreDisplay.textContent = "점수: " + score;
    bread.remove();
  };

  gameArea.appendChild(bread);

  // 0.5초 후 자동 제거 (빠른 등장/소멸)
  setTimeout(() => {
    bread.remove();
  }, 500);
}

function startGame() {
  score = 0;
  timeLeft = 10;
  scoreDisplay.textContent = "점수: 0";
  timerDisplay.textContent = "남은 시간: 10";

  // 기존 요소 제거
  gameArea.innerHTML = "";

  // 빵 생성 (0.5초 간격)
  spawnInterval = setInterval(spawnBread, 500);

  // 타이머
  gameInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = "남은 시간: " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameInterval);
      clearInterval(spawnInterval);
      alert("게임 종료! 점수: " + score);
    }
  }, 1000);
}

startBtn.addEventListener("click", startGame);