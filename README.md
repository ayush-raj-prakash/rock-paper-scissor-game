# Rock Paper Scissor Game ✊📄✂️
A fun and interactive Rock Paper Scissor game built with vanilla HTML, CSS, and JavaScript where you play against the computer in real time!

## 🎮 How to Play
- Click on **Rock**, **Paper**, or **Scissor** to make your move
- The computer randomly picks its choice
- The result is instantly displayed — **Win**, **Lose**, or **Draw**
- Scores are tracked live on the scoreboard
- Keep playing as long as you like!

## 📋 Features
- Click-based gameplay with image icons for Rock, Paper & Scissor
- Computer makes a random choice every round
- Live **scoreboard** tracking You vs Comp scores
- Color-coded result messages — 🟢 Green for win, 🔴 Red for loss, 🔵 Blue for draw
- Clean centered layout with hover effects on choices
- Fully responsive design

## 🚀 How to Run

1. Clone the repository
```bash
git clone https://github.com/ayush-raj-prakash/rock-paper-scissor-game.git
```

2. Navigate into the project folder
```bash
cd rock-paper-scissor-game
```

3. Open the game in your browser
```bash
open index.html
```

> No installation or dependencies needed — runs directly in any browser!

## 📁 Project Structure
09_RockPaperScissor_Game/ <br>
│ <br>
├── index.html        # Game structure & layout <br>
├── style.css         # Styling & animations <br>
├── app.js            # Game logic <br>
└── images/ <br>
&nbsp;&nbsp;&nbsp;&nbsp;├── rock.png <br>
&nbsp;&nbsp;&nbsp;&nbsp;├── paper.png <br>
&nbsp;&nbsp;&nbsp;&nbsp;└── scissor.png <br>

## 🛠️ Technologies Used
- HTML5
- CSS3 — Flexbox layout, hover effects, border-radius
- JavaScript (Vanilla) — DOM manipulation, event listeners, game logic

## 🧠 Game Logic Overview
- `genCompChoice()` — randomly picks rock, paper, or scissor for the computer
- `playGame()` — compares user and computer choices to determine the result
- `showWinner()` — updates scores and displays a color-coded result message
- `drawGame()` — handles the draw case separately

## 📌 Future Improvements
- [ ] Add best-of-5 or best-of-10 round mode
- [ ] Add animations when choices are clicked
- [ ] Add sound effects for win / lose / draw
- [ ] Add a reset button to clear scores
- [ ] Make it mobile-friendly with touch support

## 👨‍💻 Developer
**Ayush Raj Prakash**
GitHub: [@ayush-raj-prakash](https://github.com/ayush-raj-prakash)
