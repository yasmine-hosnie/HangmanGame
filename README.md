# 🎯 Hangman Game

A fun and interactive **Hangman Game** built using **HTML, CSS, and JavaScript**.  
Test your guessing skills by revealing the hidden word before the man is fully drawn!

---

## 🎮 Live Demo
*(Add your live link here if hosted, e.g., GitHub Pages or Netlify)*  
👉 [Play the Game](https://hangman-game-xi-self.vercel.app/)

---

## 🧠 Overview

This is a modern, browser-based **Hangman Game** that randomly selects a word from different categories such as:
- Programming Languages  
- People’s Names  
- Movies  
- Countries  

Players must guess the hidden word by selecting letters. Each wrong guess adds a new part of the hangman drawing until the full figure appears — and the game ends!

---

## ✨ Features

✅ Dynamic word and category selection  
✅ Automatic letter generation (A–Z)  
✅ Interactive letter buttons with disable-on-click  
✅ Sound effects for correct and wrong guesses  
✅ Animated hangman drawing with each mistake  
✅ Responsive design for all screen sizes  
✅ Stylish game-over and win pop-up messages  
✅ Encouraging sounds for victory and defeat  

---

## 🎮 Gameplay

1. When the game starts, a random word and category are selected.
2. Click letters to guess the word.
3. Each correct guess fills the matching letter box.
4. Each wrong guess adds a part to the hangman:
   - Base → Stand → Rope → Head → Body → Hands → Legs
5. The game ends when:
   - 🟢 You correctly guess all letters (Win)
   - 🔴 You make 8 wrong guesses (Lose)

6. A pop-up message will appear with:
   - “Congratulations” if you win  
   - “Game Over” + the hidden word if you lose  

---

## 🧰 Tech Stack

| Technology | Purpose |
|-------------|----------|
| **HTML5** | Structure of the game interface |
| **CSS3** | Styling, layout, and animations |
| **JavaScript (ES6)** | Game logic, word generation, and user interaction |
| **Audio API** | Plays sound effects for success and failure |

---

## 🗂️ File Structure

Hangman-Game/
│
├── index.html # Main structure of the game
├── main.css # All styling, animations, and responsive rules
├── main.js # Game logic and interactivity
│
├── /audio # Sound effects
│ ├── letter-success.mp3
│ ├── letter-fail.mp3
│ ├── success.mp3
│ └── Game-over.mp3
│
└── README.md # Project documentation

---

## 🚀 How to Run

1. **Clone or Download** this repository:
   ```bash
   git clone https://github.com/yourusername/hangman-game.git
Open index.html in your browser.
No setup or server is required — it runs locally.

Start Playing!

Guess the word.

Try not to let the hangman complete!

---

🔮 Future Enhancements

Here are some ideas to improve the project further:

🧩 Add difficulty levels (Easy / Medium / Hard)

🎵 Add background music toggle

⌛ Add a timer mode for faster challenges

💾 Save highest scores using LocalStorage

🌍 Allow users to choose categories manually

🎨 Add different themes (dark/light mode)

---

👩‍💻 Credits

Developed by Yasmine Hosnie 💙
