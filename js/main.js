let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // Rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // Columns
  [0, 4, 8],
  [2, 4, 6], // Diagonals
];

const cells = document.querySelectorAll(".cell");
const gameInfo = document.getElementById("gameInfo");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");
const scoreDraw = document.getElementById("scoreDraw");

// Initialize game
cells.forEach((cell) => {
  cell.addEventListener("click", handleCellClick);
});

function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (gameBoard[index] !== "" || !gameActive) {
    return;
  }

  makeMove(index, currentPlayer);
}

function makeMove(index, player) {
  gameBoard[index] = player;
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
  cell.classList.add("taken");

  if (checkWin()) {
    gameInfo.textContent = `Player ${currentPlayer} wins! 🎉`;
    gameInfo.classList.add("winner-animation");
    scores[currentPlayer]++;
    updateScoreDisplay();
    gameActive = false;
    highlightWinningCells();
    return;
  }

  if (checkDraw()) {
    gameInfo.textContent = "It's a draw! 🤝";
    scores.draw++;
    updateScoreDisplay();
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  gameInfo.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin() {
  return winConditions.some((condition) => {
    const [a, b, c] = condition;
    return (
      gameBoard[a] &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]
    );
  });
}

function checkDraw() {
  return gameBoard.every((cell) => cell !== "");
}

function highlightWinningCells() {
  winConditions.forEach((condition) => {
    const [a, b, c] = condition;
    if (
      gameBoard[a] &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]
    ) {
      cells[a].style.background = "rgba(46, 204, 113, 0.8)";
      cells[b].style.background = "rgba(46, 204, 113, 0.8)";
      cells[c].style.background = "rgba(46, 204, 113, 0.8)";
    }
  });
}

function updateScoreDisplay() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function resetGame() {
  currentPlayer = "X";
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  gameInfo.textContent = "Player X's turn";
  gameInfo.classList.remove("winner-animation");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "taken");
    cell.style.background = "rgba(255, 255, 255, 0.9)";
  });
}

// Add keyboard support
document.addEventListener("keydown", function (e) {
  if (e.key >= "1" && e.key <= "9") {
    const index = parseInt(e.key) - 1;
    if (gameBoard[index] === "" && gameActive) {
      makeMove(index, currentPlayer);
    }
  } else if (e.key === "r" || e.key === "R") {
    resetGame();
  }
});
