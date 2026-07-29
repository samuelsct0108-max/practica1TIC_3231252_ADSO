/**
 * ============================================================================
 * TRES EN RAYA - Jugador (O) vs PC (X)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// Configuración y estado del juego
// ----------------------------------------------------------------------------

const BOARD_SIZE = 3;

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

/** Matriz 3x3 que representa el estado real del juego. "" = casilla vacía. */
let board = createEmptyBoard();

/** 0 = Jugador (O) | 1 = PC (X) */
let turn = 0;
let isGameActive = true;

function createEmptyBoard() {
  return [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];
}

// ----------------------------------------------------------------------------
// Renderizado
// ----------------------------------------------------------------------------

/** Construye dinámicamente el tablero (filas y celdas) dentro de #board. */
function renderBoard() {
  const boardContainer = document.querySelector("#board");
  boardContainer.classList.add("board");
  boardContainer.innerHTML = "";

  for (let row = 0; row < BOARD_SIZE; row++) {
    const rowElement = document.createElement("div");
    rowElement.classList.add("row");

    for (let col = 0; col < BOARD_SIZE; col++) {
      rowElement.appendChild(createCellElement(row, col));
    }

    boardContainer.appendChild(rowElement);
  }
}

function createCellElement(row, col) {
  const cellElement = document.createElement("button");
  cellElement.classList.add("cell");
  cellElement.dataset.row = row;
  cellElement.dataset.col = col;
  return cellElement;
}

/** Sincroniza el contenido visual de cada celda con el estado de `board`. */
function syncBoardView() {
  document.querySelectorAll(".cell").forEach((cellElement) => {
    const { row, col } = getCellPosition(cellElement);
    cellElement.textContent = board[row][col];
  });
}

/** Muestra en pantalla de quién es el turno, o un mensaje final si se indica. */
function renderPlayer(message) {
  const playerElement = document.querySelector("#player");
  playerElement.textContent =
    message ?? (turn === 0 ? "Turno de: Jugador (O)" : "Turno de: PC (X)");
}

function getCellPosition(cellElement) {
  return {
    row: Number(cellElement.dataset.row),
    col: Number(cellElement.dataset.col),
  };
}

// ----------------------------------------------------------------------------
// Lógica de jugadas
// ----------------------------------------------------------------------------

function placeMove(row, col, symbol) {
  board[row][col] = symbol;
}

/** Aplica una jugada: actualiza matriz, vista, bloquea la celda y la anima. */
function playMove(row, col, symbol, cellElement) {
  placeMove(row, col, symbol);
  cellElement.textContent = symbol;
  cellElement.disabled = true;
  cellElement.classList.add("placed");
}

/** Turno de la PC: elige una casilla vacía al azar y juega automáticamente. */
function pcPlays() {
  if (!isGameActive) return;

  const emptyCells = getEmptyCells();
  const { row, col } = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const cellElement = document.querySelector(
    `.cell[data-row="${row}"][data-col="${col}"]`
  );

  playMove(row, col, "X", cellElement);

  if (checkGameEnd()) return;

  turn = 0;
  renderPlayer();
}

function getEmptyCells() {
  const emptyCells = [];
  board.forEach((rowArr, row) => {
    rowArr.forEach((value, col) => {
      if (value === "") emptyCells.push({ row, col });
    });
  });
  return emptyCells;
}

// ----------------------------------------------------------------------------
// Reglas del juego (ganador / empate / fin de partida)
// ----------------------------------------------------------------------------

function hasWinningCombination(symbol) {
  return WINNING_COMBINATIONS.some((combination) =>
    combination.every(([row, col]) => board[row][col] === symbol)
  );
}

function isBoardFull() {
  return board.every((row) => row.every((cell) => cell !== ""));
}

/**
 * Evalúa el estado del juego tras cada jugada. Si hay ganador o empate,
 * finaliza la partida con el mensaje correspondiente.
 * @returns {boolean} true si el juego terminó
 */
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

/** Bloquea el tablero, muestra el mensaje final y revela el botón de reinicio. */
function endGame(message) {
  isGameActive = false;
  document.querySelectorAll(".cell").forEach((cell) => (cell.disabled = true));
  renderPlayer(message);
  document.querySelector("#restart-btn").style.display = "inline-block";
}

// ----------------------------------------------------------------------------
// Eventos
// ----------------------------------------------------------------------------

function handleCellClick(event) {
  const cellElement = event.currentTarget;
  const { row, col } = getCellPosition(cellElement);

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

// ----------------------------------------------------------------------------
// Ciclo de vida del juego (inicio / reinicio)
// ----------------------------------------------------------------------------

/** Deja el tablero listo para jugar: construye la vista y decide quién empieza. */
function setupRound() {
  renderBoard();
  bindCellEvents();
  syncBoardView();
  renderPlayer();

  if (turn === 1) {
    setTimeout(pcPlays, 400);
  }
}

/** Reinicia todas las variables de estado y arranca una nueva ronda. */
function restartGame() {
  board = createEmptyBoard();
  isGameActive = true;
  turn = Math.random() < 0.5 ? 0 : 1;

  document.querySelector("#restart-btn").style.display = "none";
  setupRound();
}

function initApp() {
  turn = Math.random() < 0.5 ? 0 : 1;
  isGameActive = true;

  document.querySelector("#restart-btn").addEventListener("click", restartGame);
  setupRound();
}

document.addEventListener("DOMContentLoaded", initApp);