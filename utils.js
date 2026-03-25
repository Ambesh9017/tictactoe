/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

class Utils {
    /**
     * Play a sound effect
     * @param {string} soundType - Type of sound ('move', 'win', 'lose', 'draw')
     */
    static playSound(soundType, soundEnabled = true) {
        if (!soundEnabled) return;

        // Create audio context
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            const now = audioContext.currentTime;

            switch (soundType) {
                case 'move':
                    // Short beep for move
                    oscillator.frequency.value = 600;
                    gainNode.gain.setValueAtTime(0.3, now);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                    oscillator.start(now);
                    oscillator.stop(now + 0.1);
                    break;

                case 'win':
                    // Ascending tones for win
                    const frequencies = [523, 659, 784]; // C, E, G
                    frequencies.forEach((freq, i) => {
                        setTimeout(() => {
                            const osc = audioContext.createOscillator();
                            const gain = audioContext.createGain();
                            osc.connect(gain);
                            gain.connect(audioContext.destination);
                            osc.frequency.value = freq;
                            gain.gain.setValueAtTime(0.3, audioContext.currentTime);
                            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                            osc.start(audioContext.currentTime);
                            osc.stop(audioContext.currentTime + 0.3);
                        }, i * 100);
                    });
                    break;

                case 'lose':
                    // Descending tones for lose
                    const loseFreqs = [400, 300, 200];
                    loseFreqs.forEach((freq, i) => {
                        setTimeout(() => {
                            const osc = audioContext.createOscillator();
                            const gain = audioContext.createGain();
                            osc.connect(gain);
                            gain.connect(audioContext.destination);
                            osc.frequency.value = freq;
                            gain.gain.setValueAtTime(0.3, audioContext.currentTime);
                            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                            osc.start(audioContext.currentTime);
                            osc.stop(audioContext.currentTime + 0.3);
                        }, i * 100);
                    });
                    break;

                case 'draw':
                    // Two tones for draw
                    const drawFreqs = [440, 500];
                    drawFreqs.forEach((freq, i) => {
                        setTimeout(() => {
                            const osc = audioContext.createOscillator();
                            const gain = audioContext.createGain();
                            osc.connect(gain);
                            gain.connect(audioContext.destination);
                            osc.frequency.value = freq;
                            gain.gain.setValueAtTime(0.2, audioContext.currentTime);
                            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.25);
                            osc.start(audioContext.currentTime);
                            osc.stop(audioContext.currentTime + 0.25);
                        }, i * 150);
                    });
                    break;
            }
        } catch (error) {
            console.warn('Audio playback not available:', error);
        }
    }

    /**
     * Get coordinates for winning line animation
     * @param {array} combination - [index1, index2, index3]
     * @returns {object} - {x1, y1, x2, y2}
     */
    static getLineCoordinates(combination) {
        const boardSize = 300;
        const cellSize = boardSize / 3;
        const cellPadding = 20;

        // Get center of each cell
        const getCellCenter = (index) => {
            const row = Math.floor(index / 3);
            const col = index % 3;
            return {
                x: col * cellSize + cellSize / 2,
                y: row * cellSize + cellSize / 2
            };
        };

        const start = getCellCenter(combination[0]);
        const end = getCellCenter(combination[2]);

        return {
            x1: start.x,
            y1: start.y,
            x2: end.x,
            y2: end.y
        };
    }

    /**
     * Draw winning line on SVG
     * @param {array} combination - [index1, index2, index3]
     */
    static drawWinningLine(combination) {
        const svg = document.getElementById('winning-line');
        if (!svg) return;

        const coords = this.getLineCoordinates(combination);
        const line = svg.querySelector('.win-line');

        if (line) {
            line.setAttribute('x1', coords.x1);
            line.setAttribute('y1', coords.y1);
            line.setAttribute('x2', coords.x2);
            line.setAttribute('y2', coords.y2);
        }
    }

    /**
     * Clear winning line
     */
    static clearWinningLine() {
        const svg = document.getElementById('winning-line');
        if (!svg) return;

        const line = svg.querySelector('.win-line');
        if (line) {
            line.setAttribute('x1', 0);
            line.setAttribute('y1', 0);
            line.setAttribute('x2', 0);
            line.setAttribute('y2', 0);
        }
    }

    /**
     * Toggle between pages
     * @param {string} pageName - 'landing' or 'game'
     */
    static switchPage(pageName) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));

        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }

    /**
     * Toggle dark/light theme
     */
    static toggleTheme() {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }

    /**
     * Load saved theme preference
     */
    static initTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    /**
     * Show modal
     * @param {string} title - Modal title
     * @param {string} message - Modal message
     * @param {string} icon - Emoji icon
     * @param {function} onClose - Callback on close
     */
    static showModal(title, message, icon, onClose) {
        const modal = document.getElementById('result-modal');
        if (!modal) return;

        const titleEl = document.getElementById('result-title');
        const messageEl = document.getElementById('result-message');
        const iconEl = document.getElementById('result-icon');
        const closeBtn = document.getElementById('play-again-btn');

        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.textContent = message;
        if (iconEl) iconEl.textContent = icon;

        modal.classList.add('active');

        const handleClose = () => {
            modal.classList.remove('active');
            if (onClose) onClose();
            closeBtn.removeEventListener('click', handleClose);
        };

        closeBtn.addEventListener('click', handleClose);
    }

    /**
     * Hide modal
     */
    static hideModal() {
        const modal = document.getElementById('result-modal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    /**
     * Debounce function
     */
    static debounce(func, delay) {
        let timeoutId;
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func(...args), delay);
        };
    }

    /**
     * Format difficulty display
     */
    static formatDifficulty(difficulty) {
        const map = {
            'easy': '🌱 Easy',
            'medium': '⚡ Medium',
            'hard': '🧠 Hard (Unbeatable)'
        };
        return map[difficulty] || difficulty;
    }

    /**
     * Animate score update
     */
    static animateScoreUpdate(element) {
        if (!element) return;
        element.classList.add('score-update');
        setTimeout(() => element.classList.remove('score-update'), 500);
    }

    /**
     * Show notification toast
     * @param {string} message - Message to show
     * @param {string} type - 'info', 'success', 'warning', 'error'
     */
    static showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 30px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 999;
            animation: slide-in-left 0.3s ease-out;
            font-weight: 600;
        `;
        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'float-in 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
