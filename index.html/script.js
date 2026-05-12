let gameRunning = false;
let playerX = 130;
let score = 0;
let player;

const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", startGame);
document.addEventListener("keydown", movePlayer);

function startGame() {
  gameRunning = true;
  score = 0;
  playerX = 130;

  scoreDisplay.innerText = "Score: 0";

  // reset game area with razor
  gameArea.innerHTML = `
    <div id="player">
      <div class="blade"></div>
      <div class="handle"></div>
    </div>
  `;

  player = document.getElementById("player");
  player.style.left = playerX + "px";

  gameLoop();
  spawnObstacle();
}

function movePlayer(e) {
  if (!gameRunning) return;

  if (e.key === "ArrowLeft" && playerX > 0) {
    playerX -= 20;
  }

  if (e.key === "ArrowRight" && playerX < 250) {
    playerX += 20;
  }

  player.style.left = playerX + "px";
}

function spawnObstacle() {
  if (!gameRunning) return;

  const obs = document.createElement("div");
  obs.className = "obstacle";
  obs.style.left = Math.random() * 280 + "px";

  gameArea.appendChild(obs);

  let fall = setInterval(() => {
    let top = obs.offsetTop;
    obs.style.top = top + 5 + "px";

    // collision detection
    if (
      top > 450 &&
      obs.offsetLeft < playerX + 50 &&
      obs.offsetLeft + 20 > playerX
    ) {
      endGame();
      clearInterval(fall);
    }

    // remove if off screen
    if (top > 500) {
      obs.remove();
      clearInterval(fall);
    }

  }, 30);

  setTimeout(spawnObstacle, 1000);
}

function gameLoop() {
  if (!gameRunning) return;

  score++;
  scoreDisplay.innerText = "Score: " + score;

  setTimeout(gameLoop, 200);
}

function endGame() {
  gameRunning = false;
  alert("Game Over! Score: " + score);
}