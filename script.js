/* ============================================
   MAIN APPLICATION LOGIC
   ============================================ */

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);

let game = null;
let scoreboard = null;
let soundEnabled = true;
let selectedDifficulty = 'easy';

/**
 * Initialize the application
 */
function initializeApp() {
    // Initialize utilities (theme)
    Utils.initTheme();

    // Initialize game and scoreboard
    game = new TicTacToeGame();
    scoreboard = new Scoreboard();

    // Setup event listeners
    setupLandingPageListeners();
    setupGamePageListeners();
    setupThemeListeners();

    // Update scoreboard display
    scoreboard.updateUI();
}

/**
 * Setup landing page event listeners
 */
function setupLandingPageListeners() {
    // Difficulty selection
    document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Store selected difficulty
            selectedDifficulty = btn.dataset.level;
        });
    });

    // Play button
    const playBtn = document.getElementById('play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', startGame);
    }
}

/**
 * Setup game page event listeners
 */
function setupGamePageListeners() {
    // Cell clicks
    document.querySelectorAll('.cell').forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    // Restart button
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', restartGame);
    }

    // Back button
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', goBackToLanding);
    }

    // Reset score button
    const resetScoreBtn = document.getElementById('reset-score-btn');
    if (resetScoreBtn) {
        resetScoreBtn.addEventListener('click', resetScores);
    }

    // Sound toggle
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        updateSoundButtonDisplay();
        soundToggle.addEventListener('click', toggleSound);
    }
}

/**
 * Setup theme toggle listeners
 */
function setupThemeListeners() {
    const themeToggles = document.querySelectorAll('.theme-toggle');
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', Utils.toggleTheme);
    });
}

/**
 * Start the game
 */
function startGame() {
    // Initialize game with selected difficulty
    game.init(selectedDifficulty);

    // Update difficulty display
    const diffDisplay = document.getElementById('diff-display');
    if (diffDisplay) {
        const diffMap = { 'easy': 'Easy', 'medium': 'Medium', 'hard': 'Hard (Unbeatable)' };
        diffDisplay.textContent = diffMap[selectedDifficulty];
    }

    // Switch to game page
    Utils.switchPage('game');

    // Clear board
    renderBoard();

    // Update turn indicator
    updateTurnIndicator();

    Utils.playSound('move', soundEnabled);
}

/**
 * Restart the current game
 */
async function restartGame() {
    game.init(selectedDifficulty);
    Utils.clearWinningLine();
    Utils.hideModal();
    renderBoard();
    updateTurnIndicator();
    Utils.playSound('move', soundEnabled);
}

/**
 * Go back to landing page
 */
function goBackToLanding() {
    Utils.clearWinningLine();
    Utils.hideModal();
    Utils.switchPage('landing');
}

/**
 * Handle cell click (player's move)
 */
async function handleCellClick(e) {
    // Don't allow moves if game is not active or if AI is thinking
    if (!game.gameActive || game.currentPlayer !== game.humanPlayer) {
        return;
    }

    const index = parseInt(e.target.dataset.index);
    if (index === undefined || !game.makeMove(index, game.humanPlayer)) {
        return; // Invalid move
    }

    // Play sound
    Utils.playSound('move', soundEnabled);

    // Render the board
    renderBoard();

    // Check if player won
    const result = game.getGameResult();
    if (result === 'win') {
        endGame('win');
        return;
    }

    if (result === 'draw') {
        endGame('draw');
        return;
    }

    // Switch to AI turn
    game.currentPlayer = game.aiPlayer;
    updateTurnIndicator();

    // AI makes a move after a delay (for realism)
    await new Promise(resolve => setTimeout(resolve, 500));

    // Get AI move
    const aiMove = await game.getAIMove();

    if (aiMove >= 0) {
        game.makeMove(aiMove, game.aiPlayer);

        // Play sound
        Utils.playSound('move', soundEnabled);

        // Render the board
        renderBoard();

        // Check if AI won
        const aiResult = game.getGameResult();
        if (aiResult === 'lose') {
            endGame('lose');
            return;
        }

        if (aiResult === 'draw') {
            endGame('draw');
            return;
        }

        // Switch back to player turn
        game.currentPlayer = game.humanPlayer;
        updateTurnIndicator();
    }
}

/**
 * Render the game board
 */
function renderBoard() {
    document.querySelectorAll('.cell').forEach((cell, index) => {
        const value = game.board[index];
        cell.textContent = value === 'X' ? '❌' : value === 'O' ? '⭕' : '';
        cell.classList.remove('taken', 'x', 'o');

        if (value !== '') {
            cell.classList.add('taken');
            cell.classList.add(value === 'X' ? 'x' : 'o');
        }
    });
}

/**
 * Update turn indicator
 */
function updateTurnIndicator() {
    const indicator = document.getElementById('turn-indicator');
    const currentPlayerEl = document.getElementById('current-player');

    if (indicator) {
        if (game.currentPlayer === game.humanPlayer) {
            indicator.innerHTML = '<span class="turn-icon">❌</span><span class="turn-text">Your Turn</span>';
        } else {
            indicator.innerHTML = '<span class="turn-icon">⭕</span><span class="turn-text">AI Thinking...</span>';
        }
    }

    if (currentPlayerEl) {
        currentPlayerEl.textContent = game.currentPlayer === game.humanPlayer ? 'You (X)' : 'AI (O)';
    }
}

/**
 * End the game and show result
 */
function endGame(result) {
    game.gameActive = false;

    // Record the result
    scoreboard.recordGame(result);
    scoreboard.showGameResult(result);
    scoreboard.updateUI();

    // Get winning combination if applicable
    const winningCombination = game.getWinningCombination();
    if (winningCombination.length > 0) {
        Utils.drawWinningLine(winningCombination);
    }

    // Play sound and show modal
    let title, message, icon;

    switch (result) {
        case 'win':
            title = '🎉 You Won!';
            message = 'Congratulations! You defeated the AI!';
            icon = '🎉';
            Utils.playSound('win', soundEnabled);
            break;

        case 'lose':
            title = '🤖 AI Won!';
            message = 'The AI outsmarted you. Try again!';
            icon = '🤖';
            Utils.playSound('lose', soundEnabled);
            break;

        case 'draw':
            title = '🤝 It\'s a Draw!';
            message = 'Both played perfectly. Nice match!';
            icon = '🤝';
            Utils.playSound('draw', soundEnabled);
            break;
    }

    // Show result modal
    setTimeout(() => {
        Utils.showModal(title, message, icon, () => {
            // Optional: do something after modal closes
        });
    }, 500);
}

/**
 * Reset scores
 */
function resetScores() {
    if (confirm('Are you sure you want to reset all scores?')) {
        scoreboard.resetStats();
        scoreboard.updateUI();
        Utils.showToast('Scores reset!', 'success');
    }
}

/**
 * Toggle sound
 */
function toggleSound() {
    soundEnabled = !soundEnabled;
    updateSoundButtonDisplay();

    if (soundEnabled) {
        Utils.playSound('move', true);
        Utils.showToast('Sound enabled', 'info');
    } else {
        Utils.showToast('Sound disabled', 'info');
    }
}

/**
 * Update sound button display
 */
function updateSoundButtonDisplay() {
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.textContent = soundEnabled ? '🔊' : '🔇';
        soundToggle.classList.toggle('muted', !soundEnabled);
    }
}

/**
 * Handle window resize for responsive behavior
 */
window.addEventListener('resize', () => {
    // You can add responsive adjustments here if needed
});

/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Restart game with 'R' key
    if (e.key === 'r' || e.key === 'R') {
        if (game && game.gameActive === false) {
            restartGame();
        }
    }

    // Go back with 'Escape' key
    if (e.key === 'Escape') {
        const currentPage = document.querySelector('.page.active');
        if (currentPage && currentPage.id === 'game-page') {
            goBackToLanding();
        }
    }

    // Toggle sound with 'S' key
    if (e.key === 's' || e.key === 'S') {
        toggleSound();
    }

    // Toggle theme with 'T' key
    if (e.key === 't' || e.key === 'T') {
        Utils.toggleTheme();
    }
});

// Preload theme to prevent flash of wrong theme
(function preloadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
})();
