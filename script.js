const game = document.querySelector(".game");
const player = document.querySelector(".player");
const scoreEl = document.getElementById("score");
const gameOverScreen = document.getElementById("gameOver");

let score = 0;
let speed = 8;
let isGameOver = false;

// Movimento do carro
document.addEventListener("keydown", (e) => {
  if (isGameOver) return;

  let left = player.offsetLeft;

  if (e.key === "ArrowLeft" && left > 0) {
    player.style.left = left - 20 + "px";
  }

  if (e.key === "ArrowRight" && left < 260) {
    player.style.left = left + 20 + "px";
  }
});

// Criar carros inimigos
function createEnemy() {
  if (isGameOver) return;

  const enemy = document.createElement("div");
  enemy.classList.add("car", "enemy");
  enemy.style.left = Math.floor(Math.random() * 260) + "px";
  game.appendChild(enemy);

  let enemyInterval = setInterval(() => {
    let enemyTop = enemy.offsetTop;

    if (enemyTop > 500) {
      enemy.remove();
      clearInterval(enemyInterval);
      score++;
      scoreEl.textContent = score;
      if (score % 5 === 0) speed++;
    }

    // Colisão
    if (
      enemy.offsetTop + 70 > player.offsetTop &&
      enemy.offsetTop < player.offsetTop + 70 &&
      enemy.offsetLeft < player.offsetLeft + 40 &&
      enemy.offsetLeft + 40 > player.offsetLeft
    ) {
      endGame();
      clearInterval(enemyInterval);
    }

    enemy.style.top = enemyTop + speed + "px";
  }, 20);

}

// Game Over
function endGame() {
  isGameOver = true;
  gameOverScreen.style.display = "flex";
}

// Loop de criação de inimigos
setInterval(createEnemy, 1500);
