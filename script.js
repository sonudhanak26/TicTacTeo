const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const turnText = document.getElementById("turn");
const winnerText = document.getElementById("winner");
const restartBtn = document.getElementById("restart");
const scoreText = document.getElementById("score");

let currentPlayer = "X";
let gameState = Array(9).fill("");
let gameActive = true;
let xWins = 0;
let oWins = 0;

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]             // diagonals
];

function handleClick(e) {
  const index = e.target.dataset.index;
  if (gameState[index] || !gameActive) return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  checkWinner();
}

function checkWinner() {
  let winner = null;

  winPatterns.forEach(pattern => {
    const [a, b, c] = pattern;
    if (
      gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      winner = gameState[a];
    }
  });

  if (winner) {
    gameActive = false;
    winnerText.textContent = `${winner} Won! 🎉`;
    if (winner === "X") xWins++;
    else oWins++;
    updateScore();
    return;
  }

  if (!gameState.includes("")) {
    gameActive = false;
    winnerText.textContent = "Draw! 😐";
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  turnText.textContent = `${currentPlayer}'s turn`;
}

function updateScore() {
  scoreText.textContent = `X Won - ${xWins} | O Won - ${oWins}`;
}

function restartGame() {
  gameState = Array(9).fill("");
  cells.forEach(cell => (cell.textContent = ""));
  currentPlayer = "X";
  gameActive = true;
  winnerText.textContent = "";
  turnText.textContent = "X's turn";
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);
