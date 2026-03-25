/* ============================================
   TICTACTOE GAME LOGIC WITH MINIMAX AI
   ============================================ */

class TicTacToeGame {
    constructor() {
        // Game state
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X'; // Player is X, AI is O
        this.gameActive = false;
        this.difficulty = 'easy';
        this.gameResult = null; // 'win', 'lose', 'draw'

        // AI Settings
        this.aiPlayer = 'O';
        this.humanPlayer = 'X';
        this.aiThinkingDelay = 800; // Realism factor
    }

    /**
     * Initialize game state
     */
    init(difficulty = 'easy') {
        this.board = ['', '', '', '', '', '', '', '', ''];
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.difficulty = difficulty;
        this.gameResult = null;
    }

    /**
     * Check if game board is full
     */
    isBoardFull() {
        return this.board.every(cell => cell !== '');
    }

    /**
     * Get all empty cells
     */
    getEmptyCells() {
        return this.board
            .map((cell, index) => cell === '' ? index : null)
            .filter(cell => cell !== null);
    }

    /**
     * Make a move in the game
     * @param {number} index - Cell index (0-8)
     * @param {string} player - 'X' or 'O'
     */
    makeMove(index, player) {
        if (this.board[index] === '') {
            this.board[index] = player;
            return true;
        }
        return false;
    }

    /**
     * Undo a move
     */
    undoMove(index) {
        this.board[index] = '';
    }

    /**
     * Check if a player has won
     * @param {string} player - 'X' or 'O'
     * @returns {object} - { isWinner: boolean, winningCombination: array }
     */
    checkWinner(player) {
        const winningCombinations = [
            // Rows
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            // Columns
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            // Diagonals
            [0, 4, 8],
            [2, 4, 6]
        ];

        for (const combination of winningCombinations) {
            const [a, b, c] = combination;
            if (this.board[a] === player && 
                this.board[b] === player && 
                this.board[c] === player) {
                return { isWinner: true, combination };
            }
        }

        return { isWinner: false, combination: [] };
    }

    /**
     * Evaluate board state for minimax
     * @param {string} player - The AI player
     * @returns {number} - Score based on game state
     */
    evaluateBoard(player) {
        const opponent = player === 'O' ? 'X' : 'O';

        // Check if AI won
        if (this.checkWinner(player).isWinner) {
            return 10;
        }

        // Check if opponent won
        if (this.checkWinner(opponent).isWinner) {
            return -10;
        }

        // Game is a draw
        return 0;
    }

    /**
     * MINIMAX ALGORITHM - Core AI decision making
     * 
     * How it works:
     * 1. The algorithm recursively explores all possible game states
     * 2. It assigns scores based on win/loss/draw outcomes:
     *    - AI winning move: +10
     *    - Player winning move: -10
     *    - Draw: 0
     * 3. Maximizing player (AI) chooses moves that maximize the score
     * 4. Minimizing player (Human) is assumed to play optimally (minimize AI score)
     * 5. The algorithm uses memoization and depth-based pruning for difficulty levels
     *
     * @param {string} player - Current player ('X' or 'O')
     * @param {number} depth - Recursion depth (used for scoring and difficulty)
     * @returns {number} - Best score achievable from this position
     */
    minimax(player, depth = 0) {
        const aiPlayer = this.aiPlayer;
        const scores = {
            [aiPlayer]: 10 - depth,      // AI win (slightly less at deeper levels)
            [this.humanPlayer]: depth - 10, // Player win (less bad at deeper levels)
            draw: 0
        };

        // Check terminal states
        const aiWinCheck = this.checkWinner(aiPlayer);
        if (aiWinCheck.isWinner) return scores[aiPlayer];

        const playerWinCheck = this.checkWinner(this.humanPlayer);
        if (playerWinCheck.isWinner) return scores[this.humanPlayer];

        if (this.isBoardFull()) return scores.draw;

        // Get empty cells
        const emptyCells = this.getEmptyCells();

        // Maximizing player - AI tries to get highest score
        if (player === aiPlayer) {
            let bestScore = -Infinity;

            for (const index of emptyCells) {
                this.makeMove(index, aiPlayer);
                const score = this.minimax(this.humanPlayer, depth + 1);
                this.undoMove(index);
                bestScore = Math.max(score, bestScore);
            }

            return bestScore;
        }
        // Minimizing player - Human tries to get lowest score
        else {
            let bestScore = Infinity;

            for (const index of emptyCells) {
                this.makeMove(index, this.humanPlayer);
                const score = this.minimax(aiPlayer, depth + 1);
                this.undoMove(index);
                bestScore = Math.min(score, bestScore);
            }

            return bestScore;
        }
    }

    /**
     * Find the best move for AI using minimax
     * Explores all possible future game states to find optimal move
     * 
     * @param {number} maxDepth - Maximum depth to search (for difficulty levels)
     * @returns {number} - Best move index
     */
    findBestMove(maxDepth = Infinity) {
        const emptyCells = this.getEmptyCells();

        if (emptyCells.length === 0) return -1;

        let bestScore = -Infinity;
        let bestMove = emptyCells[0];

        for (const index of emptyCells) {
            this.makeMove(index, this.aiPlayer);
            let score = this.minimax(this.humanPlayer, 0);

            // Apply difficulty-based depth limiting
            if (this.difficulty === 'medium') {
                score = this.minimaxLimited(this.humanPlayer, 0, 4);
            }

            this.undoMove(index);

            if (score > bestScore) {
                bestScore = score;
                bestMove = index;
            }
        }

        return bestMove;
    }

    /**
     * Limited minimax for Medium difficulty
     * Only searches up to a certain depth
     */
    minimaxLimited(player, depth, maxDepth) {
        if (depth >= maxDepth) {
            // Evaluate position heuristically at max depth
            return this.heuristicEval();
        }

        const aiPlayer = this.aiPlayer;
        const scores = {
            [aiPlayer]: 10 - depth,
            [this.humanPlayer]: depth - 10,
            draw: 0
        };

        if (this.checkWinner(aiPlayer).isWinner) return scores[aiPlayer];
        if (this.checkWinner(this.humanPlayer).isWinner) return scores[this.humanPlayer];
        if (this.isBoardFull()) return scores.draw;

        const emptyCells = this.getEmptyCells();

        if (player === aiPlayer) {
            let bestScore = -Infinity;
            for (const index of emptyCells) {
                this.makeMove(index, aiPlayer);
                const score = this.minimaxLimited(this.humanPlayer, depth + 1, maxDepth);
                this.undoMove(index);
                bestScore = Math.max(score, bestScore);
            }
            return bestScore;
        } else {
            let bestScore = Infinity;
            for (const index of emptyCells) {
                this.makeMove(index, this.humanPlayer);
                const score = this.minimaxLimited(aiPlayer, depth + 1, maxDepth);
                this.undoMove(index);
                bestScore = Math.min(score, bestScore);
            }
            return bestScore;
        }
    }

    /**
     * Heuristic evaluation for medium difficulty
     * Evaluates board position without complete minimax
     */
    heuristicEval() {
        let score = 0;
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]              // Diagonals
        ];

        for (const [a, b, c] of lines) {
            const cells = [this.board[a], this.board[b], this.board[c]];
            
            // Count two-in-a-row opportunities
            if (cells.filter(cell => cell === this.aiPlayer).length === 2 &&
                cells.includes('')) {
                score += 5; // AI can win
            }
            if (cells.filter(cell => cell === this.humanPlayer).length === 2 &&
                cells.includes('')) {
                score += 4; // Block player from winning
            }
        }

        // Center is valuable
        if (this.board[4] === this.aiPlayer) score += 3;
        if (this.board[4] === '') score += 1;

        return score;
    }

    /**
     * Get AI move based on difficulty level
     * - Easy: Random move
     * - Medium: Limited depth minimax
     * - Hard: Full minimax
     * 
     * @returns {Promise<number>} - Best move index (returns promise for async handling)
     */
    async getAIMove() {
        return new Promise((resolve) => {
            setTimeout(() => {
                let move;

                switch (this.difficulty) {
                    case 'easy':
                        // Random move
                        const emptyCells = this.getEmptyCells();
                        move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
                        break;

                    case 'medium':
                        // Limited minimax - faster but decent AI
                        move = this.findBestMoveMedium();
                        break;

                    case 'hard':
                    default:
                        // Full minimax - unbeatable
                        move = this.findBestMove();
                        break;
                }

                resolve(move);
            }, this.aiThinkingDelay);
        });
    }

    /**
     * Find best move with limited depth for medium difficulty
     */
    findBestMoveMedium() {
        const emptyCells = this.getEmptyCells();
        if (emptyCells.length === 0) return -1;

        let bestScore = -Infinity;
        let bestMove = emptyCells[0];

        for (const index of emptyCells) {
            this.makeMove(index, this.aiPlayer);
            const score = this.minimaxLimited(this.humanPlayer, 0, 4);
            this.undoMove(index);

            if (score > bestScore) {
                bestScore = score;
                bestMove = index;
            }
        }

        return bestMove;
    }

    /**
     * Check game result
     * @returns {string} - 'ongoing', 'draw', 'win', 'lose'
     */
    getGameResult() {
        // Check for winner
        const playerWin = this.checkWinner(this.humanPlayer);
        if (playerWin.isWinner) {
            this.gameResult = 'win';
            return 'win';
        }

        const aiWin = this.checkWinner(this.aiPlayer);
        if (aiWin.isWinner) {
            this.gameResult = 'lose';
            return 'lose';
        }

        // Check for draw
        if (this.isBoardFull()) {
            this.gameResult = 'draw';
            return 'draw';
        }

        this.gameResult = 'ongoing';
        return 'ongoing';
    }

    /**
     * Get winning combination if exists
     */
    getWinningCombination() {
        const playerWin = this.checkWinner(this.humanPlayer);
        if (playerWin.isWinner) return playerWin.combination;

        const aiWin = this.checkWinner(this.aiPlayer);
        if (aiWin.isWinner) return aiWin.combination;

        return [];
    }

    /**
     * Get current game state
     */
    getState() {
        return {
            board: [...this.board],
            currentPlayer: this.currentPlayer,
            gameActive: this.gameActive,
            difficulty: this.difficulty,
            gameResult: this.gameResult
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TicTacToeGame;
}
