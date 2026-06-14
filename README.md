# N-Queens Puzzle Solver and Visualizer

An interactive React.js web application designed to solve the classic N-Queens chess puzzle and visually animate the search process using the Backtracking Algorithm in real time.

---

## Table of Contents
1. [Introduction](#introduction)
2. [Problem Statement](#problem-statement)
3. [Objectives](#objectives)
4. [Technologies Used](#technologies-used)
5. [System Architecture](#system-architecture)
6. [Algorithm Explanation](#algorithm-explanation)
7. [Complexity Analysis](#complexity-analysis)
8. [Setup & Installation Steps](#setup--installation-steps)
9. [How to Run in VS Code](#how-to-run-in-vs-code)
10. [Future Enhancements](#future-enhancements)
11. [Conclusion](#conclusion)

---

## Introduction
The **N-Queens Puzzle Solver and Visualizer** is a modern React application that turns an abstract, recursive mathematical problem into an intuitive, visually stunning experience. By illustrating placing, testing, conflict resolution, and backtracking, this tool helps students, programmers, and enthusiasts grasp the internal mechanics of state-space searches.

---

## Problem Statement
The **N-Queens puzzle** is the problem of placing $N$ chess queens on an $N \times N$ chessboard so that no two queens threaten each other. 
According to standard chess rules, a queen can attack any other piece sharing the same row, column, or diagonal. Therefore, a valid solution requires that:
1. No two queens share the same row.
2. No two queens share the same column.
3. No two queens share the same diagonal.

The problem is computationally trivial for small values of $N$ but rapidly expands into a massive combinatoric space, making it a classic benchmark for backtracking algorithms.

---

## Objectives
* **Educational Visualization**: Animate the backtracking search process, demonstrating how the program makes decisions, detects conflicts, and steps back to try other routes.
* **Instant Solving**: Allow users to instantly compute all possible solutions for $N \in [4, 12]$.
* **Interactive Exploration**: Let users inspect each of the generated solutions individually.
* **Responsive Control**: Provide speed, pause, resume, step-by-step navigation, and dark mode toggles.
* **Data Export**: Enable downloading solutions as text representations or coordinate lists for external study.

---

## Technologies Used
* **Core Framework**: React (Functional Components & Hooks)
* **Language**: JavaScript (ES6+), HTML5
* **Styling**: Vanilla CSS3 (Custom design variables, glassmorphism cards, custom sliders, responsive grids)
* **Build System**: Vite (Next-generation frontend tooling)
* **Icons & Typography**: UTF-8 Chess Symbols, Google Fonts ("Outfit", "Inter", "Fira Code")

---

## System Architecture

```mermaid
graph TD
    A[App.jsx - State Management & Theme Control] --> B[Controls.jsx - Configuration & Playback Controllers]
    A --> C[ChessBoard.jsx - Grid & Queen Visuals]
    A --> D[Statistics.jsx - Dashboard Metrics]
    A --> E[Visualizer.jsx - Logger & Solutions Browser]
    
    A --> F[nQueens.js - Solver Engine]
    F -->|Instant Solution Matrix| A
    F -->|Recorded Steps Timeline| A
```

---

## Algorithm Explanation
The application implements the standard **Backtracking Algorithm**:

1. **Start in the top-left square**: We place a queen in the first row.
2. **Move Row-by-Row**: For each row, we attempt to place a queen in a column.
3. **Safety Check (`isSafe`)**: For each column in the current row:
   * Check if any queen in the previous rows occupies the same column.
   * Check if any queen in the previous rows occupies the same upper-left diagonal ($row\_diff = col\_diff$).
   * Check if any queen in the previous rows occupies the same upper-right diagonal ($row\_diff = -col\_diff$).
4. **Recurse**: If it's safe to place, update the board state and move to the next row ($row + 1$).
5. **Backtrack**: If we run out of valid columns in a row (all positions threaten previous queens), we remove the queen from the current row, return to the previous row, and shift its queen to the next column.
6. **Solution**: If we reach row $N$, we record the configuration as a valid solution.

---

## Complexity Analysis

### Time Complexity
* In the worst case, the algorithm checks every possible placement. The upper bound on the number of configurations is $O(N!)$, as each row must contain exactly one queen and no two queens can be in the same column.
* For $N = 8$, the search space consists of $8^8 \approx 16.7$ million combinations, but backtracking prunes most paths, leaving only $92$ valid configurations out of $2,057$ nodes visited.

### Space Complexity
* **Stack Depth**: The recursion depth is bounded by the height of the search tree, which is $O(N)$.
* **Board Storage**: The board is represented as a 1D array of size $N$, which takes $O(N)$ space.
* **Total Auxiliary Space**: $O(N)$ (excluding the storage of solutions for browser rendering).

---

## Setup & Installation Steps

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 16 or higher is recommended).

### Steps
1. **Clone or Extract** the project files:
   ```bash
   cd n-queens-react
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Run Dev Server**:
   ```bash
   npm run dev
   ```
4. **Open in Browser**: Open the link printed in the terminal (usually `http://localhost:5173`).

---

## How to Run in VS Code
1. Open Visual Studio Code.
2. Select **File > Open Folder...** and select the `n-queens-react` directory.
3. Open a new Terminal in VS Code (**Terminal > New Terminal**).
4. Run `npm install` (first time only).
5. Run `npm run dev` to start the local development server.
6. Press `Ctrl + Click` on the local URL in the terminal to view the application.
7. To run lint checks or build the app, run `npm run build`.

---

## Future Enhancements
* **Diagonal Attack Paths Visualized**: Show line indicators connecting conflicting queens.
* **Bitwise Solver integration**: Implement an alternate ultra-fast bitwise solver (using bit manipulation) to compute N > 15 instantly.
* **3D Chessboard View**: Utilize Three.js to render a 3D chess board with falling chess pieces.
* **Algorithm Comparison**: Add other algorithms like local search (Genetic Algorithms, Min-Conflicts hill climbing) to compare backtracking with heuristic-based optimization.

---

## Conclusion
The N-Queens puzzle is a fundamental computer science challenge illustrating recursive backtracking and state-space pruning. This application transforms this core concepts into a premium, interactive tool that makes learning, inspecting, and studying algorithm execution enjoyable and accessible.
