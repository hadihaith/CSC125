# CSC 125 — Interactive Java Study Studio (Chapters 1–5)

A simplified, visual, interactive React + Vite learning app for **CSC 125 (Object-Oriented Programming I)** covering **Chapters 1–5**.

**Live Site:** [https://csc125.hadihaidar.tech](https://csc125.hadihaidar.tech)

## Features

- **Vertical Left Sidebar Navigation** with live mastery progress (`X / 92` checks), streak counter, Dark/Light theme toggle, and expandable sub-sections for every chapter:
  1. **Simplified Guide** — bite-sized concept cards, comparison tables, common traps, and pro tips
  2. **Interactive Lab** — hands-on visualizers to experiment with and trace Java concepts
  3. **Code Challenges** — editable Java Code Labs with instant `✓` / `✗` rule checklists and Predict-the-Output diffs
  4. **Bug Hunter & Quiz** — clickable-line "Spot the Bug" exercises with hints and suggested fixes, plus rapid concept checks
- **Instant Visual Feedback** — emerald `✓ CORRECT` highlights and crimson `✗ NOT QUITE` shake/badges with side-by-side output diffs
- **Mixed Exam Simulator** — randomized 15-question review test across selected chapters with a per-chapter score breakdown
- **Local Progress Persistence** — mastery progress, streak, and theme are saved in `localStorage`

## Chapters Covered

| Chapter | Title | Interactive Lab | Coding Checks |
| :--- | :--- | :--- | :--- |
| **Ch 1** | Introduction to Programs and Java™ | Program anatomy inspector & 3 Error Types pipeline | 3 Code Labs · 4 Output · 4 Bugs · 4 Quiz |
| **Ch 2** | Elementary Programming | Division/remainder sliders, `++a` vs `a++` stepper, identifier validator | 4 Code Labs · 5 Output · 4 Bugs · 5 Quiz |
| **Ch 3** | Selections (`if`, `else` & `switch`) | `if`/`else if` tracer (with buggy-order toggle), logical operators, `switch` fall-through | 4 Code Labs · 5 Output · 5 Bugs · 5 Quiz |
| **Ch 4** | Math Functions, Characters & Strings | String index boxes, `substring(start, end)` & `indexOf`/`lastIndexOf` explorer | 4 Code Labs · 5 Output · 5 Bugs · 5 Quiz |
| **Ch 5** | Loops (`while`, `do-while`, `for` & Nested) | Step-by-step / auto-play Loop Execution Tracer (5 presets) | 4 Code Labs · 6 Output · 6 Bugs · 5 Quiz |

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # CI/CD: run, build, and publish to GitHub Pages
├── public/CNAME                   # Custom domain (csc125.hadihaidar.tech)
├── index.html
├── vite.config.js                 # base: '/' for custom domain root hosting
└── src/
    ├── App.jsx
    ├── data/chapters/             # Modular chapter packs (ch1.js–ch5.js + index.js)
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── Overview.jsx
    │   ├── LessonView.jsx
    │   ├── CodeChallengesView.jsx
    │   ├── BugHunterQuizView.jsx
    │   ├── ExamSimulator.jsx
    │   └── visualizers/           # Ch1Visualizer.jsx–Ch5Visualizer.jsx
    ├── styles/
    └── utils/
```

### Adding Chapter 6+ Later

1. Create `src/data/chapters/ch6.js` following the same shape as `ch1.js`–`ch5.js`.
2. Import and append `ch6` to the `CHAPTERS` array in `src/data/chapters/index.js`.

## Local Development

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## Deployment & Custom Domain (`csc125.hadihaidar.tech`)

Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which installs dependencies (`npm ci`), builds `./dist` (including `CNAME`), runs `vite preview` to verify HTTP 200 and expected HTML, and publishes to GitHub Pages.

To connect **`csc125.hadihaidar.tech`**:

1. **DNS record** at your domain registrar/DNS provider:
   - Type: `CNAME`
   - Name / Host: `csc125`
   - Target / Value: `hadihaith.github.io`
2. **GitHub Pages settings** (`Settings → Pages` on `hadihaith/CSC125`):
   - **Build and deployment → Source:** `GitHub Actions`
   - **Custom domain:** `csc125.hadihaidar.tech`
   - Check **Enforce HTTPS** once DNS propagation completes and GitHub provisions the TLS certificate.
