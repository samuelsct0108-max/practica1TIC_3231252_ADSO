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
  // COMMIT 7: se deshabilita la celda justo después de jugar, para que
  // un segundo clic sobre el mismo botón no pueda disparar otra jugada
  // antes de que el navegador re-renderice o el turno cambie.
  cellElement.disabled = true;
}

// COMMIT 6: prevent selecting already occupied cells
// COMMIT 7: prevent multiple clicks on the same cell

/**
 * Maneja el clic sobre una celda.
 * - Si el juego no está activo, se ignora (evita jugar tras el fin de partida,
 *   aunque el bloqueo completo llega en el Commit 10).
 * - Si no es el turno del jugador, se ignora.
 * - Si la celda ya tiene un valor, se ignora (Commit 6).
 * - Tras jugar, la celda queda disabled, así un doble clic físico sobre el
 *   mismo botón no puede ejecutar handleCellClick dos veces (Commit 7).
 */
function handleCellClick(event) {
  const cellElement = event.currentTarget;
  const row = Number(cellElement.dataset.row);
  const col = Number(cellElement.dataset.col);

  if (!isGameActive) return;
  if (turn !== 0) return;
  if (board[row][col] !== "") return;

  playMove(row, col, "O", cellElement);

  turn = 1;
  renderPlayer();
}

function bindCellEvents() {
  document.querySelectorAll(".cell").forEach((cellElement) => {
    cellElement.addEventListener("click", handleCellClick);
  });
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