/**
 * N-Queens Puzzle Solver and Visualizer Algorithm Logic
 * 
 * This file contains:
 * 1. The core safety checking function (isSafe)
 * 2. An optimized solver to find all solutions instantly
 * 3. A timeline generator that records every step of the backtracking process for the visualization.
 */

/**
 * Checks if a queen can be safely placed at board[row] = col.
 * Checks for conflicts in:
 * - Columns (is there a queen in the same column in previous rows?)
 * - Upper-Left Diagonal
 * - Upper-Right Diagonal
 * 
 * @param {Array} board - Array representing queen positions (board[r] = c means queen is at row r, col c)
 * @param {number} row - The row we want to place a queen in
 * @param {number} col - The column we want to place a queen in
 * @returns {Object} { safe: boolean, conflicts: Array<{row: number, col: number}> }
 */
export function checkSafety(board, row, col) {
  const conflicts = [];
  
  for (let r = 0; r < row; r++) {
    const c = board[r];
    
    // 1. Same column check
    if (c === col) {
      conflicts.push({ row: r, col: c });
    }
    
    // 2. Upper-Left diagonal check (row diff === col diff)
    // 3. Upper-Right diagonal check (row diff === -col diff)
    if (Math.abs(r - row) === Math.abs(c - col)) {
      conflicts.push({ row: r, col: c });
    }
  }
  
  return {
    safe: conflicts.length === 0,
    conflicts
  };
}

/**
 * Solves N-Queens instantly to find all solutions.
 * 
 * @param {number} n - Board size
 * @returns {Object} { solutions: Array<Array<number>>, executionTimeMs: number, totalNodesVisited: number }
 */
export function solveNQueens(n) {
  const startTime = performance.now();
  const solutions = [];
  const board = new Array(n).fill(-1);
  let totalNodesVisited = 0;

  function backtrack(row) {
    totalNodesVisited++;
    if (row === n) {
      // Found a solution, save a copy of the board positions
      solutions.push([...board]);
      return;
    }

    for (let col = 0; col < n; col++) {
      const { safe } = checkSafety(board, row, col);
      if (safe) {
        board[row] = col;
        backtrack(row + 1);
        board[row] = -1; // Backtrack
      }
    }
  }

  backtrack(0);
  const endTime = performance.now();

  return {
    solutions,
    executionTimeMs: parseFloat((endTime - startTime).toFixed(3)),
    totalNodesVisited
  };
}

/**
 * Generates a detailed step-by-step timeline of the backtracking algorithm.
 * To prevent browser memory and performance lag for larger N values, 
 * the timeline recording is capped at a maximum number of steps.
 * 
 * @param {number} n - Board size
 * @param {number} maxSteps - Maximum steps to record (default 5000)
 * @returns {Object} { timeline: Array<Object>, solutions: Array<Array<number>>, totalSteps: number }
 */
export function generateVisualizationTimeline(n, maxSteps = 5000) {
  const timeline = [];
  const solutions = [];
  const board = new Array(n).fill(-1);
  let totalSteps = 0;
  let stepsRecorded = 0;

  function recordStep(type, row, col, extra = {}) {
    totalSteps++;
    if (stepsRecorded >= maxSteps) return;

    timeline.push({
      type,
      row,
      col,
      board: [...board],
      stepIndex: stepsRecorded,
      ...extra
    });
    stepsRecorded++;
  }

  function backtrack(row) {
    if (row === n) {
      solutions.push([...board]);
      recordStep('SOLUTION', row - 1, board[row - 1], {
        message: `Solution #${solutions.length} found!`,
        solutionsCount: solutions.length
      });
      return;
    }

    for (let col = 0; col < n; col++) {
      // 1. Record checking step
      const { safe, conflicts } = checkSafety(board, row, col);
      
      if (safe) {
        board[row] = col;
        recordStep('PLACE', row, col, {
          message: `Placed queen at row ${row + 1}, column ${col + 1}.`,
          isSafe: true
        });
        
        backtrack(row + 1);
        
        // If we are backtracking from this placement
        if (board[row] !== -1) {
          board[row] = -1;
          recordStep('REMOVE', row, col, {
            message: `Backtracking: Removed queen from row ${row + 1}, column ${col + 1}.`
          });
        }
      } else {
        // Record conflict
        recordStep('CONFLICT', row, col, {
          message: `Conflict! Cannot place at row ${row + 1}, column ${col + 1}.`,
          isSafe: false,
          conflicts: conflicts.map(c => ({ row: c.row, col: c.col }))
        });
      }
    }
  }

  backtrack(0);

  return {
    timeline,
    solutions,
    totalSteps,
    capped: totalSteps > maxSteps
  };
}
