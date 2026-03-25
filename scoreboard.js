/* ============================================
   SCOREBOARD & STATS MANAGEMENT
   ============================================ */

class Scoreboard {
    constructor() {
        this.storageKey = 'tictactoe_scores';
        this.stats = this.loadStats();
    }

    /**
     * Load stats from localStorage
     */
    loadStats() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (error) {
            console.warn('Could not load stats from localStorage:', error);
        }

        return this.getDefaultStats();
    }

    /**
     * Get default stats object
     */
    getDefaultStats() {
        return {
            playerWins: 0,
            aiWins: 0,
            draws: 0,
            totalGames: 0,
            lastUpdated: new Date().toISOString()
        };
    }

    /**
     * Save stats to localStorage
     */
    saveStats() {
        try {
            this.stats.totalGames = this.stats.playerWins + this.stats.aiWins + this.stats.draws;
            this.stats.lastUpdated = new Date().toISOString();
            localStorage.setItem(this.storageKey, JSON.stringify(this.stats));
        } catch (error) {
            console.warn('Could not save stats to localStorage:', error);
        }
    }

    /**
     * Record a game result
     * @param {string} result - 'win', 'lose', or 'draw'
     */
    recordGame(result) {
        switch (result) {
            case 'win':
                this.stats.playerWins++;
                break;
            case 'lose':
                this.stats.aiWins++;
                break;
            case 'draw':
                this.stats.draws++;
                break;
        }
        this.saveStats();
    }

    /**
     * Get win percentage
     */
    getWinPercentage() {
        if (this.stats.totalGames === 0) return 0;
        return Math.round((this.stats.playerWins / this.stats.totalGames) * 100);
    }

    /**
     * Get all stats
     */
    getStats() {
        return {
            ...this.stats,
            winPercentage: this.getWinPercentage(),
            totalGames: this.stats.playerWins + this.stats.aiWins + this.stats.draws
        };
    }

    /**
     * Reset all stats
     */
    resetStats() {
        this.stats = this.getDefaultStats();
        this.saveStats();
    }

    /**
     * Update UI with current stats
     */
    updateUI() {
        const stats = this.getStats();

        // Update stat values
        const playerWinsEl = document.getElementById('player-wins');
        const aiWinsEl = document.getElementById('ai-wins');
        const drawsEl = document.getElementById('draws');
        const winPercentageEl = document.getElementById('win-percentage');

        if (playerWinsEl) {
            playerWinsEl.textContent = stats.playerWins;
            playerWinsEl.parentElement.classList.add('stat-update');
            setTimeout(() => playerWinsEl.parentElement.classList.remove('stat-update'), 300);
        }

        if (aiWinsEl) {
            aiWinsEl.textContent = stats.aiWins;
            aiWinsEl.parentElement.classList.add('stat-update');
            setTimeout(() => aiWinsEl.parentElement.classList.remove('stat-update'), 300);
        }

        if (drawsEl) {
            drawsEl.textContent = stats.draws;
            drawsEl.parentElement.classList.add('stat-update');
            setTimeout(() => drawsEl.parentElement.classList.remove('stat-update'), 300);
        }

        if (winPercentageEl) {
            winPercentageEl.textContent = stats.winPercentage + '%';
        }

        // Update game info
        const gameStatusEl = document.getElementById('game-status');
        if (gameStatusEl) {
            gameStatusEl.textContent = 'In Progress';
        }
    }

    /**
     * Show game result in scoreboard
     */
    showGameResult(result) {
        const gameStatusEl = document.getElementById('game-status');
        
        const resultText = {
            'win': '✨ You Won!',
            'lose': '🤖 AI Won',
            'draw': '🤝 Draw'
        };

        if (gameStatusEl) {
            gameStatusEl.textContent = resultText[result] || 'Game Over';
        }
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Scoreboard;
}
