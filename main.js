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

/** Registra una jugada en la matriz bidimensional. */
function placeMove(row, col, symbol) {
  board[row][col] = symbol;
}

/** Aplica una jugada: actualiza la matriz y refleja el símbolo en la celda. */
function playMove(row, col, symbol, cellElement) {
  placeMove(row, col, symbol);
  cellElement.textContent = symbol;
}

function initApp() {
  renderBoard();
  syncBoardView();

  turn = Math.random() < 0.5 ? 0 : 1;
  isGameActive = true;
  renderPlayer();
}

document.addEventListener("DOMContentLoaded", initApp);