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

function playMove(row, col, symbol, cellElement) {
  placeMove(row, col, symbol);
  cellElement.textContent = symbol;
  cellElement.disabled = true;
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

  // COMMIT 10: tras cada jugada se evalúa si el juego debe bloquearse
  if (checkGameEnd()) return;

  turn = 1;
  renderPlayer();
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

// COMMIT 10: lock the game when it ends

/**
 * Evalúa el estado del juego tras cada jugada. Si hay ganador o empate,
 * bloquea la partida llamando a endGame(). El mensaje final se define
 * en el Commit 11; por ahora endGame() solo desactiva el tablero.
 * @returns {boolean} true si el juego terminó (ganador o empate)
 */
function checkGameEnd() {
  if (hasWinningCombination("O") || hasWinningCombination("X") || isBoardFull()) {
    endGame();
    return true;
  }
  return false;
}

/**
 * Finaliza la partida: marca isGameActive en false (bloqueando cualquier
 * clic futuro vía handleCellClick) y deshabilita todas las celdas restantes,
 * incluidas las que seguían vacías.
 */
function endGame() {
  isGameActive = false;
  document.querySelectorAll(".cell").forEach((cell) => (cell.disabled = true));
}

function initApp() {
  renderBoard();
  bindCellEvents();
  syncBoardView();

  turn = Math.random() < 0.5 ? 0 : 1;
  isGameActive = true;
  renderPlayer();
}

document.addEventListener("DOMContentLoaded", initApp);