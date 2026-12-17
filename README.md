# Gurubaksh Yadav | Developer Portfolio

A responsive single-page portfolio built with semantic HTML5, mobile-first CSS3 and a small amount of vanilla JavaScript. There are no frameworks and no external libraries.

## Week 2: Responsive Layout & Project Cards with JavaScript

- **Responsive:** viewport meta tag, mobile-first CSS with `min-width` media queries, no horizontal scroll at 375px. Project cards stack in 1 column on phones, 2 on tablets and 3 on desktop.
- **`script.js`:** linked at the end of `<body>`; logs a confirmation message in the console.
- **Hamburger menu:** `#menu-toggle` (with `aria-expanded` and `aria-controls="primary-nav"`) is visible on mobile only, toggles `.open` on the nav, and closes when a nav link is clicked.
- **Dynamic project cards:** all projects live in the `projects` array in `script.js`. `renderProjects()` clears the container and renders every matching card, so adding one object to the array adds a new card with no HTML changes.
- **Filters:** buttons (All, Web & Tools, Security & Data) use `array.filter()`, re-render the cards and highlight the active button with `.active`.

## Add a project

Add an object to `projects` in `script.js`:

```js
{
  title: 'My Project',
  description: 'What it does.',
  tags: ['all', 'web'],          // 'web' = Web & Tools, 'sec' = Security & Data
  link: 'https://example.com',
  linkLabel: 'Live Demo →'       // optional; also tagline, subtitle, kind, note, capabilities
}
```

## Sections

About (GY emblem with rotating CHARAIVETI ring) · Skills · Projects · Certifications & Credentials · Contact

## Structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    └── avatar.png
```

## Run locally

Open `index.html` in any browser. No build step is needed.

## Author

**Gurubaksh Yadav**, Software Engineering student.
[GitHub](https://github.com/GURUBAKSHYADAV-71218) · [LinkedIn](https://www.linkedin.com/in/gurubakshyadav/) · [LeetCode](https://leetcode.com/u/gurubakshyadav/) · [GeeksforGeeks](https://www.geeksforgeeks.org/profile/gurubakshyadav?tab=activity)
