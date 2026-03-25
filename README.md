# 🎮 Modern Tic Tac Toe - AI Challenge

A beautiful, feature-rich Tic Tac Toe web application with an unbeatable AI opponent powered by the Minimax algorithm.

## 🌟 Features

### 🧠 Advanced AI
- **Minimax Algorithm**: Recursively explores all possible game states to make optimal decisions
- **Difficulty Levels**:
  - 🌱 **Easy**: Random moves
  - ⚡ **Medium**: Limited-depth minimax (plays well but not unbeatable)
  - 🧠 **Hard**: Full minimax algorithm (unbeatable)
- **Realistic Thinking Delay**: AI waits before making moves for a natural feel

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Glassmorphism & Neumorphism**: Modern glass-effect panels with smooth shadows
- **Pastel Color Palette**: Soft pinks, blues, purples, mint, and beige
- **Smooth Animations**: 
  - Floating page transitions
  - 3D board transforms on hover
  - Cell flip animations
  - Winning line animation
  - Score update pop animations
- **3D Effects**: CSS 3D transforms for depth and perspective

### 📊 Full-Featured Scoreboard
- Track Player vs AI wins, losses, and draws
- Calculate win percentage
- Persistent storage using localStorage
- Real-time score updates with animations
- Reset functionality

### 🎯 Game Features
- **Landing Page**: Attractive intro with difficulty selection and instructions
- **Dynamic Turn Indicator**: Shows whose turn it is
- **Winning Line Animation**: Visual highlight of winning combination
- **Game Result Modal**: Beautiful result screen with emoji reactions
- **Sound Effects**: Optional audio feedback for moves and game results

### ✨ Bonus Features
- 🌙/☀️ **Dark/Light Theme Toggle**: Switch between pastel light and dark themes
- 🔊 **Sound Toggle**: Enable/disable game sounds
- ⌨️ **Keyboard Shortcuts**:
  - `R` - Restart game
  - `Escape` - Back to landing
  - `S` - Toggle sound
  - `T` - Toggle theme
- **Page Transitions**: Smooth animations between landing and game pages

## 📁 Project Structure

```
tictactoe/
├── index.html          # HTML structure (landing + game pages)
├── styles.css          # All styling with CSS variables for theming
├── game.js             # Game logic and Minimax AI algorithm
├── scoreboard.js       # Stats management with localStorage
├── utils.js            # Helper functions (sounds, animations, etc.)
├── script.js           # Main app logic and event handling
└── README.md          # This file
```

## 🚀 How to Run

### Option 1: Direct Browser
1. Open `index.html` in your web browser
2. Click "Play Now" to start
3. Select difficulty level first on the landing page
4. Click cells to make your moves

### Option 2: Local Server (Recommended)
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js with http-server
npx http-server

# Then open: http://localhost:8000
```

No installation required! The application is built with vanilla HTML, CSS, and JavaScript.

## 🎮 How to Play

1. **Select Difficulty**: Choose your preferred AI difficulty on the landing page
2. **Click Play**: Start the game
3. **Make Your Move**: Click any empty cell to place your X
4. **Wait for AI**: The AI will respond with its O move
5. **Win**: Get three X's in a row (horizontal, vertical, or diagonal)
6. **Track Scores**: Your scores are saved automatically

## 🧠 Minimax Algorithm Explained

The Minimax algorithm is a decision-making algorithm used in game theory where two players compete with perfect information.

### How It Works:

```javascript
minimax(player, depth):
    // Check if game is over
    if player won: return +10 (AI victory)
    if opponent won: return -10 (Player victory)
    if board full: return 0 (Draw)
    
    if (player is AI - Maximizing):
        bestScore = -infinity
        for each empty cell:
            make move
            score = minimax(opponent, depth + 1)
            undo move
            bestScore = max(score, bestScore)
        return bestScore
    
    else (player is Human - Minimizing):
        bestScore = +infinity
        for each empty cell:
            make move
            score = minimax(AI, depth + 1)
            undo move
            bestScore = min(score, bestScore)
        return bestScore
```

### Key Concepts:

1. **Recursion**: Explores every possible future game state
2. **Maximizing Layer**: AI tries to get the highest score
3. **Minimizing Layer**: Assumes opponent plays optimally
4. **Terminal States**: Assigned scores (+10 for win, -10 for loss, 0 for draw)
5. **Depth Consideration**: Slightly adjusts scores based on move depth for efficiency

### Why It Works:

- The AI considers ALL possible outcomes
- Each move is evaluated using the entire game tree
- The algorithm assumes perfect play from the opponent
- Result: **Unbeatable AI** on Hard difficulty

### Difficulty Implementation:

- **Easy**: Ignores minimax, random selection
- **Medium**: Minimax with limited depth (4 moves ahead) + heuristic evaluation
- **Hard**: Full minimax with no depth limit

## 🎨 Styling Features

### CSS Variables for Theming
The app uses CSS custom properties for easy theme switching:

```css
:root {
    --primary-color: #FF6B9D;      /* Soft pink */
    --secondary-color: #A8DADC;    /* Soft blue */
    --accent-color: #F1FAEE;       /* Cream */
    --accent2-color: #E8D5F2;      /* Soft purple */
    --accent3-color: #A0E7E5;      /* Mint */
}

[data-theme="dark"] {
    /* Dark theme colors */
}
```

### Animation Techniques
- **CSS Keyframes**: For smooth transitions and bounces
- **Transform**: 3D effects and scaling
- **Backdrop Filter**: Glassmorphism effect
- **Gradients**: Beautiful background and text gradients

## 📱 Responsive Breakpoints

- **Desktop**: Full grid layout with side-by-side scoreboard
- **Tablet** (≤1024px): Stacked layout, optimized touch targets
- **Mobile** (≤768px): Touch-friendly, adjusted font sizes
- **Small Mobile** (≤480px): Compact interface, vertical stacking

## 🔊 Sound Design

The app includes synthesized sound effects:
- **Move**: Short beep (600Hz)
- **Win**: Ascending tones (C, E, G notes)
- **Lose**: Descending tones
- **Draw**: Two-tone notification

Uses Web Audio API for cross-browser sound generation.

## 💾 Data Persistence

All game statistics are stored in browser's localStorage:
- Player wins
- AI wins
- Total draws
- Last update timestamp

Data persists across browser sessions and can be reset anytime.

## 🎯 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Performance

- **Minimax on Hard**: ~50-500ms depending on board state
- **No external dependencies**: Single-page app completely self-contained
- **Optimized animations**: CSS-based for smooth 60fps
- **Efficient DOM updates**: Minimal re-renders

## 🎓 Learning Resources

### To understand Minimax better:
1. Think of it as a game tree where each node is a board position
2. Leaves represent game outcomes (win/loss/draw)
3. AI works backwards from outcomes to find best current move
4. Each level alternates between maximizing and minimizing

### Examples in the code:
- See `game.js` for complete minimax implementation
- Comments explain each step of the algorithm
- `findBestMove()` shows how to select the best move

## 🐛 Troubleshooting

**AI taking too long?**
- Switch to Easy or Medium difficulty
- Hard mode with full minimax can take longer on mid-game states

**Scores not saving?**
- Check if localStorage is enabled in your browser
- Clear browser cache if needed

**Sounds not working?**
- Ensure audio is enabled on your device
- Check browser permissions for audio
- Use the sound toggle button to debug

## 📝 License

This project is free to use and modify. Enjoy!

## 🙏 Credits

Built with HTML5, CSS3, and Vanilla JavaScript.
No frameworks or external libraries required!

---

**Tip**: Try to beat the AI on Hard difficulty! It's unbeatable, so enjoy the challenge! 🎮
