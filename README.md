# Capstone Portfolio Draft — Guild Edition

D&D-themed working draft of my capstone portfolio for Web Development peer review and workshop feedback.

## Live Site & Repository
- **Repository:** https://github.com/cvillarreal-stack/Capstone-Workshop
- **Live Draft (GitHub Pages):** https://cvillarreal-stack.github.io/Capstone-Workshop/

## What's Included in This Draft
- **Multi-Page HTML (`index.html`, `projects.html`):** Semantic structure (`<header>`, `<nav>`, `<main>`, `<footer>`), real campaign/portfolio content, and navigation between the Tavern Hub and Quest Board.
- **Responsive CSS (`css/styles.css`):** Mobile-first layout scaling cleanly across mobile, tablet, and desktop screens with parchment/crimson/gold styling, atmosphere themes, strong text contrast, and keyboard focus rings.
- **Interactive JavaScript (`js/main.js`):** Quest discipline filter on `projects.html` and a Realm Atmosphere switcher on `index.html`, both with live status updates (`aria-live="polite"`) and accessible button states (`aria-pressed`).
- **Accessibility Check:** Built with semantic landmarks, clear heading order, and high-contrast ink for [WAVE](https://wave.webaim.org/) verification.

## Project Structure
```text
Capstone-Workshop/
├── README.md
├── index.html
├── projects.html
├── css/
│   └── styles.css
└── js/
    └── main.js
