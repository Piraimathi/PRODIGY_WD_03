
// Get HTML elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const humanBtn = document.getElementById("humanBtn");
const aiBtn = document.getElementById("aiBtn");
const restartBtn = document.getElementById("restartBtn");

// Game variables
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let gameMode = "";

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Start Human vs Human
humanBtn.addEventListener("click", () => {
    gameMode = "human";
    startGame();
});

// Start Human vs AI
aiBtn.addEventListener("click", () => {
    gameMode = "ai";
    startGame();
});

// Start a new game
function startGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winning-cell", "mark-x", "mark-o");
    });

    if (gameMode === "human") {
        statusText.textContent = "Player X's Turn";
    } else {
        statusText.textContent = "Your Turn! (X)";
    }
}

// Handle cell clicks
cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        if (gameMode === "ai" && currentPlayer === "O") {
            return;
        }

        makeMove(index);
    });
});

// Place X or O
function makeMove(index) {
    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    cells[index].classList.add(
        currentPlayer === "X" ? "mark-x" : "mark-o"
    );

    const winningCombo = checkWinner();

    if (winningCombo) {
        statusText.textContent =
            currentPlayer === "O" && gameMode === "ai"
            ? "AI Wins! 🤖"
            : `Player ${currentPlayer} Wins! 🎉`;

        winningCombo.forEach(index => {
            cells[index].classList.add("winning-cell");
        });

        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    if (gameMode === "ai" && currentPlayer === "O") {
        statusText.textContent = "AI is thinking... 🤖";
        setTimeout(aiMove, 500);
    } else if (gameMode === "human") {
        statusText.textContent =
            `Player ${currentPlayer}'s Turn`;
    } else {
        statusText.textContent = "Your Turn! (X)";
    }
}

// Check winning combinations
function checkWinner() {
    for (const condition of winningConditions) {
        const [a, b, c] = condition;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return condition;
        }
    }

    return null;
}

// Restart the game
restartBtn.addEventListener("click", () => {
    if (gameMode !== "") {
        startGame();
    } else {
        statusText.textContent = "Select a game mode";
    }
});

// Check winner for any given board
function getWinnerSymbol(state) {
    for (const condition of winningConditions) {
        const [a, b, c] = condition;

        if (
            state[a] !== "" &&
            state[a] === state[b] &&
            state[b] === state[c]
        ) {
            return state[a];
        }
    }

    return null;
}

// Minimax Algorithm
function minimax(state, depth, isMaximizing) {
    const winner = getWinnerSymbol(state);

    if (winner === "O") return 10 - depth;
    if (winner === "X") return depth - 10;
    if (!state.includes("")) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {
            if (state[i] === "") {
                state[i] = "O";

                let score = minimax(state, depth + 1, false);

                state[i] = "";

                bestScore = Math.max(bestScore, score);
            }
        }

        return bestScore;

    } else {
        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {
            if (state[i] === "") {
                state[i] = "X";

                let score = minimax(state, depth + 1, true);

                state[i] = "";

                bestScore = Math.min(bestScore, score);
            }
        }

        return bestScore;
    }
}

// Find the best move for AI
function findBestMove() {
    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}

// AI makes its move
function aiMove() {
    if (!gameActive || gameMode !== "ai") return;

    const bestMove = findBestMove();

    if (bestMove !== -1) {
        makeMove(bestMove);
    }
}

