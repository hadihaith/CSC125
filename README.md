# CSC 125 — Interactive Java Study Studio (Chapters 1–5)

An interactive, visual React + Vite study app built around **CSC 125 (Object-Oriented Programming I)** Chapters 1–5.

**Live Site (GitHub Pages):** https://hadihaith.github.io/CSC125/

## Features

- **Vertical Left Sidebar Navigation** with live mastery progress (`X / 92` checks), streak tracker, Dark/Light theme toggle, and expandable sub-navigation per chapter:
  - **Simplified Guide** — bite-sized concept cards, comparison tables, traps, and tips
  - **Interactive Lab** — hands-on visualizers for each chapter
  - **Code Challenges** — editable Java Code Labs with visual `✓` / `✗` rule checks and Predict-the-Output diffs
  - **Bug Hunter & Quiz** — clickable-line "Spot the Bug" and rapid concept checks
- **Chapters Included:**
  1. Introduction to Programs and Java™
  2. Elementary Programming
  3. Selections (`if`, `else`, `switch`)
  4. Mathematical Functions, Characters, and Strings
  5. Loops (`while`, `do-while`, `for`, nested, `break` / `continue`)
- **Mixed Exam Simulator** — randomized 15-question review test with per-chapter breakdown.

## Run Locally

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

## CI/CD Workflow

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
1. Installs dependencies (`npm ci`)
2. Builds the production bundle (`npm run build`)
3. Starts the built app with `vite preview` and verifies HTTP 200 and expected HTML
4. Publishes `./dist` to GitHub Pages
