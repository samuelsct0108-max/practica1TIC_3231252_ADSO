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

/** Matriz 3x3 que representa el estado real del juego. "" = casilla vacía. */
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

/** Sincroniza visualmente el tablero HTML con el estado de `board`. */
function syncBoardView() {
  document.querySelectorAll(".cell").forEach((cellElement) => {
    const row = Number(cellElement.dataset.row);
    const col = Number(cellElement.dataset.col);
    cellElement.textContent = board[row][col];
  });
}

function initApp() {
  renderBoard();
  syncBoardView();
  console.log("Tres en Raya: tablero y matriz listos.");
}

document.addEventListener("DOMContentLoaded", initApp);