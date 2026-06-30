# Sanctuary Emotion Coach

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Made with Love](https://img.shields.io/badge/Made%20with-❤️-ff69b4.svg)](https://github.com/malk1345678malk-art/sanctuary_-emotion-coach)

> **Your personal, AI‑enhanced emotional wellness companion.**

Sanctuary is a privacy‑first, mobile‑friendly web app designed to help you **understand and nurture your emotional health**. Through simple daily check‑ins, habit tracking, and beautiful visualizations, it transforms raw feelings into meaningful insights — all while keeping your data securely on your own device.

---

## 🌟 Why Sanctuary?

| Traditional diary | Sanctuary |
|-------------------|-----------|
| Requires lengthy writing | **One‑tap icon‑based logging** |
| Hard to spot patterns | **Calendar heatmaps & trends at a glance** |
| Passive storage | **Active AI coaching (coming soon)** |
| No habit linkage | **Track habits (exercise, meditation, etc.) alongside mood** |

We believe that caring for your mind should be **simple, gentle, and even beautiful**. That’s why we’ve crafted every interaction to feel like a small act of self‑care.

---

## ✨ Key Features

- **📝 Quick Mood Logging** – Choose from a carefully curated set of emotive icons (joy, calm, anxiety, anger, sadness, and more). Each comes with its own soothing color palette.
- **🏷️ Habit Tracking** – Log habits alongside your mood (e.g., water, exercise, study, meditation). Habits are shown as **subtle badges** on the calendar.
- **📅 Visual Calendar** – See your emotional journey at a glance:
  - **Colored dots** indicate the dominant mood of each day.
  - **Habit counts** appear as tiny numeric badges.
  - Click any date to review that day’s entries.
- **📊 Insightful Analytics** – Automatic charts show:
  - **Mood trends** over time (line chart)
  - **Emotion distribution** (pie chart)
  - **Habit frequency** (bar chart)
- **🔒 Privacy First** – All data is stored locally in your browser’s `localStorage`. **No cloud, no tracking, no sign‑up required**.
- **📱 Mobile‑First Design** – Optimized for touch, with a bottom navigation bar and responsive layouts that feel like a native app.
- **⏳ Daily Limit (3 entries)** – Encourages mindful reflection rather than over‑recording.

> **Coming soon (with OpenAI Codex integration):**  
> *Personalized, AI‑generated reflections and gentle coaching suggestions based on your mood patterns.*

---

## 🎨 Design Philosophy

We drew inspiration from **MOODA** and other well‑loved emotional wellness apps. Our design principles:

- **Soothing palette** – Soft, low‑saturation colors (lavender, mint, warm grey) that calm the mind.
- **Emotive icons** – Hand‑crafted, expressive icons that make choosing a mood feel natural and even enjoyable.
- **Whitespace and breathing room** – Every screen feels open, not cluttered.
- **Micro‑interactions** – Hover, tap, and transition animations add a touch of delight without being distracting.
- **Typography** – System fonts for optimal readability across all devices.

---

## 🛠️ Tech Stack

| Layer       | Technology                               |
|-------------|------------------------------------------|
| Frontend    | **HTML5, CSS3, Vanilla JavaScript**      |
| Charting    | **Chart.js** (via CDN)                   |
| Data Store  | **localStorage** (no backend required)   |
| Build Tool  | **Vite**                                 |
| Deployment  | **Cloudflare Pages**                     |
| *Future AI* | *OpenAI Codex / Gemini API (planned)*    |

- **Modular code** – Separated into `emotionConfig.js`, `dataManager.js`, and UI components for easy maintenance.
- **Responsive** – Grid and Flexbox layouts adapt from mobile to desktop.
- **Accessible** – Semantic HTML and `min-height:44px` touch targets.

---

## 🚀 Live Demo

See it in action:  
👉 [**https://sanctuary--emotion-coach.pages.dev/**](https://sanctuary--emotion-coach.pages.dev/)

---

## 🧑‍💻 Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/malk1345678malk-art/sanctuary_-emotion-coach.git

# 2. Navigate to the project folder
cd sanctuary_-emotion-coach

# 3. Install dependencies (if any)
npm install

# 4. Set your Gemini API key (optional – for AI features)
echo "GEMINI_API_KEY=your_key_here" > .env.local

# 5. Start the development server
npm run dev

# 6. Open your browser at http://localhost:5173
```

---

## 🤝 Contributing

We welcome contributions that align with our vision of a gentle, respectful emotional wellness tool. To get started:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/your-feature-name`.
3. Make your changes and commit them with a clear message.
4. Push to your fork and open a Pull Request.

Please ensure your code follows the existing style and includes appropriate comments. We also appreciate feedback and bug reports via Issues.

---

## 📄 License

This project is licensed under the MIT License – see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Inspired by the amazing work of MOODA and the broader mental health tech community.
- Built with ❤️ using vanilla JS and the power of open source.
- Special thanks to **OpenAI** for their support program that helps projects like this grow.

---

## 🗺️ Roadmap (Next Steps)

- [ ] Integrate AI‑powered **personalized reflections** using Codex/Gemini.
- [ ] Add **data export** (CSV/JSON) and **backup/restore**.
- [ ] Implement **dark mode** for night‑time journaling.
- [ ] Create a **progressive web app (PWA)** version for offline use.
- [ ] Localize the app for multiple languages.

---

*Every emotion matters. Sanctuary is here to help you listen to yours.*

**Maintainer:** [@malk1345678malk-art](https://github.com/malk1345678malk-art)  
**Project Home:** [GitHub Repository](https://github.com/malk1345678malk-art/sanctuary_-emotion-coach)
