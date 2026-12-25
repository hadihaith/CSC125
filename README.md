# CSC 125 — Interactive Java Study Studio (Chapters 1–11)

A simplified, visual, interactive React + Vite learning app for **CSC 125 (Object-Oriented Programming I)** covering the full **Chapters 1–11** curriculum.

**Live Site:** [https://csc125.hadihaidar.tech](https://csc125.hadihaidar.tech)

## Features

- **Vertical Left Sidebar Navigation** with topic search/filter, independent accordion expand/collapse (`Expand all` / `Collapse all`), mini progress bars, section anchor jump links, chapter stepper (`Alt + ↑/↓`), streak counter, and Dark/Light theme toggle.
- **4 Learning Steps per Chapter:**
  1. **Simplified Guide** — bite-sized concept cards, comparison tables, common traps, and pro tips
  2. **Interactive Lab** — hands-on visualizers to experiment with and trace Java concepts
  3. **Code Challenges** — editable Java Code Labs with instant `✓` / `✗` rule checklists and Predict-the-Output diffs
  4. **Bug Hunter & Quiz** — clickable-line "Spot the Bug" exercises with hints and suggested fixes, plus professor midterm-style checks (True/False, Fill-in-the-Blank, Output Trace, What is Wrong?, Loop Count)
- **Review & Mock Exams:**
  - **Midterm Mock (20 Marks)** — 15 questions (Ch 1–6) with Question Navigator grid, Flag toggle, and full-program rubric
  - **Final Exam Mock (30 Marks)** — 21 cumulative questions across Chapters 1–11 with two full-program writing rubrics
  - **Custom Mixed Practice** — pick any subset of chapters for a randomized 15-question drill
- **Local Progress Persistence** — mastery progress, streak, and theme are saved in `localStorage`

## Chapters Covered

| Chapter | Title | Interactive Lab |
| :--- | :--- | :--- |
| **Ch 1** | Introduction to Programs and Java™ | Program anatomy inspector & 3 Error Types pipeline |
| **Ch 2** | Elementary Programming | Division/remainder sliders, `++a` vs `a++` stepper, identifier validator |
| **Ch 3** | Selections (`if`, `else` & `switch`) | `if`/`else if` tracer (with buggy-order toggle), logical operators, `switch` fall-through |
| **Ch 4** | Math Functions, Characters & Strings | String index boxes, `substring(start, end)` & `indexOf`/`lastIndexOf` explorer |
| **Ch 5** | Loops (`while`, `do-while`, `for` & Nested) | Step-by-step / auto-play Loop Execution Tracer (5 presets) |
| **Ch 6** | Methods & Overloading | Pass-by-value call stack tracer & overload signature matcher |
| **Ch 7** | Single-Dimensional Arrays | Binary search stepper, selection sort visualizer & `=` vs `.clone()` demo |
| **Ch 8** | Two-Dimensional & 3D Arrays | Interactive rectangular & ragged 2D matrix inspector |
| **Ch 9** | Objects and Classes (OOP) | `Circle` factory (`static` vs instance) & `TV` object remote |
| **Ch 10** | Object-Oriented Thinking | String interning memory pool, `Integer.parseInt` radix parser & live regex tester |
| **Ch 11** | Inheritance & `ArrayList` | Live `ArrayList<String>` playground & `C1`–`C5` visibility modifier explorer |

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
