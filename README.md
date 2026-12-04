# 🐉 Neon Green Dragon - Fire Breath

An interactive, mesmerizing web animation featuring an articulated **Neon Dragon** that fluidly follows your cursor and breathes realistic, glowing fire particles across the screen. Built entirely with vanilla HTML5, CSS3, SVG, and Canvas.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## ✨ Features

* **Fluid Inverse Kinematics:** A 45-segment articulated SVG dragon body (head, fins, and spine segments) that smoothly tracks your mouse or touch movements.
* **Autonomous Idle Roaming:** When the cursor is idle, the dragon gracefully glides around the screen in organic, wave-like patterns.
* **Dynamic Fire Breath System:** Powered by HTML5 Canvas (`lighter` blend mode) with radial gradients, emitting continuous flames directly from the dragon's mouth coordinates.
* **Interactive Fire Bursts:** Clicking or tapping anywhere on the screen triggers an intense burst of fire particles.
* **Neon Glow Aesthetics:** Styled with CSS `drop-shadow` filters and dark obsidian backgrounds to make the crimson and emerald gradients pop.
* **Zero Dependencies:** Pure, lightweight vanilla JavaScript—no external libraries or frameworks required.

---

## 📂 Project Structure

```text
neon-dragon-fire-breath/
├── index.html      # Main HTML structure and inline SVG dragon definitions
├── style.css       # Fullscreen layout, dark theme, and neon glow filters
├── script.js       # Animation loop, segment kinematics, and fire particle engine
└── README.md       # Project documentation
```

---

## 🚀 Getting Started

Since this project uses pure HTML, CSS, and JavaScript, no build tools or package installations are required!

1. **Clone or download** the repository to your local machine:
   ```bash
   git clone https://github.com/arkar76011-cmd/Neon-Green-Dragon---Fire-Breath.git
   ```
2. **Navigate** to the project folder:
   ```bash
   cd Neon-Green-Dragon---Fire-Breath
   ```
3. **Run the project:** Simply double-click `index.html` to open it in any modern web browser (Chrome, Firefox, Edge, Safari).

---

## 🎮 Controls & Interaction

| Action | Behavior |
| :--- | :--- |
| **Move Mouse / Drag Touch** | Guides the dragon's head smoothly toward your pointer. |
| **Click / Tap Screen** | Unleashes a massive burst of fire breath. |
| **Idle (No Movement)** | The dragon automatically patrols the canvas in smooth trigonometric loops. |

---

## 🛠️ Customization

You can easily tweak the dragon's behavior and appearance in `script.js` and `style.css`:

* **Dragon Length:** Change `const N = 45;` in `script.js` to make the dragon longer or shorter.
* **Neon Glow Color:** Modify the `filter: drop-shadow(...)` values in `style.css` to change the aura color (e.g., to `#00ff88` for a pure neon green glow!).
* **Fire Intensity:** Adjust `speed`, `decay`, and `hue` inside the `spawnFireParticle()` function in `script.js`.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
