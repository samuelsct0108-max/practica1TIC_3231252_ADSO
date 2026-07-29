// COMMIT 1: initial project structure

// COMMIT 2: build the board dynamically

/** Tamaño del tablero (3x3), evita números mágicos repetidos. */
const BOARD_SIZE = 3;

/** Genera dinámicamente filas y celdas dentro de #board. */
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

function initApp() {
  renderBoard();
  console.log("Tres en Raya: tablero construido dinámicamente.");
}

document.addEventListener("DOMContentLoaded", initApp);