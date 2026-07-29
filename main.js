// COMMIT 1: initial project structure
// COMMIT 2: build the board dynamically

const BOARD_SIZE = 3;

function renderBoard() {
  const boardContainer = document.querySelector("#board");
  boardContainer.classList.add("board");
  boardContainer.innerHTML = "";

  for (let row = 0; row < BOARD_SIZE; row++) {
    const rowElement = document.createElement("div");
    rowElement.classList.add("row");

    for (let col = 0; col < BOARD_SIZE; col++) {
      const cellElement = document.createElement("button");
      cellElement.classList.add("cell");
      cellElement.dataset.row = row;
      cellElement.dataset.col = col;
      rowElement.appendChild(cellElement);
    }

    boardContainer.appendChild(rowElement);
  }
}

// COMMIT 3: create and implement the 2D board array

let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

function syncBoardView() {
  document.querySelectorAll(".cell").forEach((cellElement) => {
    const row = Number(cellElement.dataset.row);
    const col = Number(cellElement.dataset.col);
    cellElement.textContent = board[row][col];
  });
}

// COMMIT 4: implement the turn system

let turn = 0;
let isGameActive = true;

function renderPlayer(message) {
  const playerElement = document.querySelector("#player");
  if (message) {
    playerElement.textContent = message;
    return;
  }
  playerElement.textContent =
    turn === 0 ? "Turno de: Jugador (O)" : "Turno de: PC (X)";
}

// COMMIT 5: save moves correctly into the matrix

function placeMove(row, col, symbol) {
  board[row][col] = symbol;
}

/**
 * Aplica una jugada: actualiza la matriz, refleja el símbolo en pantalla,
 * deshabilita la celda y agrega la clase "placed" para disparar la
 * animación CSS de aparición (Commit 13).
 */
function playMove(row, col, symbol, cellElement) {
  placeMove(row, col, symbol);
  cellElement.textContent = symbol;
  cellElement.disabled = true;
  // COMMIT 13: dispara la animación @keyframes pop definida en style.css
  cellElement.classList.add("placed");
}

// COMMIT 6 & 7: prevent occupied cells and multiple clicks

function handleCellClick(event) {
  const cellElement = event.currentTarget;
  const row = Number(cellElement.dataset.row);
  const col = Number(cellElement.dataset.col);

  if (!isGameActive) return;
  if (turn !== 0) return;
  if (board[row][col] !== "") return;

  playMove(row, col, "O", cellElement);

  if (checkGameEnd()) return;

  turn = 1;
  renderPlayer();
  setTimeout(pcPlays, 400);
}

function bindCellEvents() {
  document.querySelectorAll(".cell").forEach((cellElement) => {
    cellElement.addEventListener("click", handleCellClick);
  });
}

// COMMIT 8: detect winner

const WINNING_COMBINATIONS = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]],
];

function hasWinningCombination(symbol) {
  return WINNING_COMBINATIONS.some((combination) =>
    combination.every(([row, col]) => board[row][col] === symbol)
  );
}

// COMMIT 9: detect draw

function isBoardFull() {
  return board.every((row) => row.every((cell) => cell !== ""));
}

// COMMIT 10 & 11: lock the game and show the final message

function checkGameEnd() {
  if (hasWinningCombination("O")) {
    endGame("¡Ganaste! Jugador (O) es el ganador 🎉");
    return true;
  }
  if (hasWinningCombination("X")) {
    endGame("La PC (X) ha ganado 🤖");
    return true;
  }
  if (isBoardFull()) {
    endGame("Empate 🤝");
    return true;
  }
  return false;
}

function endGame(message) {
  isGameActive = false;
  document.querySelectorAll(".cell").forEach((cell) => (cell.disabled = true));
  renderPlayer(message);
  document.querySelector("#restart-btn").style.display = "inline-block";
}

function pcPlays() {
  if (!isGameActive) return;

  const emptyCells = [];
  board.forEach((rowArr, row) => {
    rowArr.forEach((value, col) => {
      if (value === "") emptyCells.push({ row, col });
    });
  });

  const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const cellElement = document.querySelector(
    `.cell[data-row="${row}"][data-col="${col}"]`
  );

  playMove(row, col, "X", cellElement);

  if (checkGameEnd()) return;

  turn = 0;
  renderPlayer();
}

// COMMIT 12: implement the restart button

function restartGame() {
  board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];
  isGameActive = true;
  turn = Math.random() < 0.5 ? 0 : 1;

  renderBoard();
  bindCellEvents();
  syncBoardView();
  renderPlayer();

  document.querySelector("#restart-btn").style.display = "none";

  if (turn === 1) {
    setTimeout(pcPlays, 400);
  }
}

function initApp() {
  renderBoard();
  bindCellEvents();
  syncBoardView();

  turn = Math.random() < 0.5 ? 0 : 1;
  isGameActive = true;
  renderPlayer();

  document.querySelector("#restart-btn").addEventListener("click", restartGame);

  if (turn === 1) {
    setTimeout(pcPlays, 400);
  }
}

document.addEventListener("DOMContentLoaded", initApp);