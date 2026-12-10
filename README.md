# CodeLab — Interactive Learning Simulator

> **Tagline:** *Don't Just Memorize. Experiment, Visualize & Understand.*  
> **Hackathon:** PromptWars × 7BLOCKS — Practical Learning Simulator

## 1. Project Introduction

**CodeLab** is a production-quality, 100% client-side interactive Computer Science learning laboratory built with React and Vite. Designed for school students, college students, educators, and self-learners, CodeLab turns abstract algorithms and data structures into hands-on visual experiments.

---

## 2. Problem Statement

Students frequently learn sorting, searching, and data structures solely from textbooks, slides, or passive videos. Without the ability to modify inputs, step through operations, and observe internal state changes, learners end up memorizing code rather than understanding *why* algorithms work.

---

## 3. Solution Overview

CodeLab solves this by pairing **real deterministic algorithm engines** with:

- Interactive visualizations that highlight every comparison, swap, pointer move, push/pop, and half-elimination.
- A **Live Explanation Engine** that explains each step in plain English based on the actual simulation state.
- A structured **Guided Learning System** (objectives, step-by-step checklists, interactive prediction questions, and "why it works" explanations).
- **Knowledge Check Quizzes** with instant post-submission feedback and persisted progress tracking in `localStorage`.

---

## 4. Features

- **Dashboard:** Real-time mastery statistics, Continue Learning guidance, Learning Tip of the Day, and quick lab launchers.
- **Sorting Lab:**
  - Real **Bubble Sort** (with early-exit optimization) and **Selection Sort** implementations.
  - Custom array input with strict validation, random array generator, size slider (`3–24`), speed control (`0.25x–4x`), Play/Pause/Resume, Next Step, Previous Step, and Reset.
  - Live comparison/swap counters and Best/Average/Worst/Space complexity reference.
- **Data Structure Lab (Stack & Queue):**
  - **Stack Simulator (LIFO):** Push, Pop, Peek, Clear Stack, Reset, adjustable capacity (`4–12`), overflow/underflow validation, and operation history log.
  - **Queue Simulator (FIFO):** Enqueue, Dequeue, Front, Clear Queue, Reset, `FRONT`/`REAR` pointers, overflow/underflow handling, and operation history log.
  - Side-by-side **Stack vs. Queue Comparison** panel.
- **Searching Lab (Binary Search):**
  - Step-by-step visualization with `L`, `M`, `R` pointer badges and dimmed eliminated halves.
  - Unsorted array detection with a clear explanation and one-click **Sort Array Automatically** button.
  - Live index tracking, comparisons counter, and `O(log n)` / `O(1)` complexity reference.
- **Guided Learning & Quizzes:** 8-part guided experiment and 6-question knowledge check quiz in every lab.
- **My Progress & Settings:** Persistent `localStorage` tracking, Reset Progress confirmation modal, Dark/Light theme toggle, animation toggle, and OS `prefers-reduced-motion` support.

---

## 5. Technology Stack

- **Frontend:** React 18, Vite 6, JavaScript (ES6+), HTML5, CSS3
- **Routing:** React Router DOM v6
- **Icons:** Lucide React
- **State & Storage:** React Hooks (`useState`, `useEffect`, `useRef`, `useMemo`, `useContext`) + browser `localStorage`
- **Container & Deployment:** Docker, Nginx, Google Cloud Run

---

## 6. Project Structure

```text
CodeLab/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── GuidedLearning.jsx
│   │   ├── LabCard.jsx
│   │   ├── Modal.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageHeader.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── Quiz.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StatCard.jsx
│   │   └── ThemeToggle.jsx
│   ├── context/
│   │   └── ProgressContext.jsx
│   ├── data/
│   │   ├── experiments.js
│   │   ├── labData.js
│   │   └── quizData.js
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Dashboard.jsx
│   │   ├── DataStructureLab.jsx
│   │   ├── Progress.jsx
│   │   ├── SearchingLab.jsx
│   │   ├── Settings.jsx
│   │   └── SortingLab.jsx
│   ├── simulations/
│   │   ├── searching/
│   │   │   ├── BinarySearch.js
│   │   │   └── BinarySearchVisualizer.jsx
│   │   ├── sorting/
│   │   │   ├── BubbleSort.js
│   │   │   ├── SelectionSort.js
│   │   │   └── SortingVisualizer.jsx
│   │   └── structures/
│   │       ├── QueueSimulator.jsx
│   │       └── StackSimulator.jsx
│   ├── styles/
│   │   ├── dashboard.css
│   │   ├── global.css
│   │   ├── searching.css
│   │   ├── sorting.css
│   │   └── structures.css
│   ├── utils/
│   │   ├── complexity.js
│   │   ├── storage.js
│   │   └── validation.js
│   ├── App.jsx
│   └── main.jsx
├── .dockerignore
├── Dockerfile
├── index.html
├── nginx.conf
├── package.json
├── vite.config.js
└── README.md
```

---

## 7. Local Installation Instructions

Prerequisites: Node.js 18+ and npm.

```bash
git clone https://github.com/An415111/CodeLab.git
cd CodeLab
npm install
```

---

## 8. Development Commands

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 9. Production Build Instructions

Build optimized static assets into `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 10. Docker Build and Run Commands

Build the Docker image:

```bash
docker build -t codelab-simulator .
```

Run the container locally on port `8080`:

```bash
docker run -p 8080:8080 codelab-simulator
```

Then visit `http://localhost:8080`.

---

## 11. Google Cloud Run Deployment Instructions

Make sure the Google Cloud CLI (`gcloud`) is installed and authenticated, with a GCP project configured:

```bash
# 1. Set your Google Cloud project ID and region
gcloud config set project YOUR_PROJECT_ID

# 2. Deploy directly from source (builds via Dockerfile and serves on port 8080)
gcloud run deploy codelab \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

Once deployed, Cloud Run will output your public HTTPS service URL.

---

## 12. Screenshots

Add captured screenshots of your running application here prior to submission:

- `Dashboard` — Dark-mode overview with learning lab cards and progress metrics
- `Sorting Lab` — Bubble Sort & Selection Sort bar visualization with live explanation
- `Data Structure Lab` — Vertical Stack and Horizontal Queue simulators
- `Searching Lab` — Binary Search pointer visualization (`L`, `M`, `R`)
- `Progress & Quizzes` — Guided experiments, interactive quiz feedback, and mastery analytics

---

## 13. Future Improvements

- Additional sorting algorithms (Insertion Sort, Merge Sort, Quick Sort).
- Linked List, Binary Search Tree, and Graph Traversal (BFS/DFS) labs.
- Side-by-side algorithm race mode to compare comparison counts on identical inputs.
- Exportable classroom worksheets and instructor preset scenarios.
