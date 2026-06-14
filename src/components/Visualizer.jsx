import React, { useEffect, useRef } from 'react';
import './Visualizer.css';

/**
 * Visualizer Component
 * Displays:
 * 1. An auto-scrolling execution console for backtracking operations.
 * 2. A solutions panel that lists all completed solutions and lets the user
 *    click on them to render them on the board.
 * 3. Export buttons to download solutions as text.
 */
export default function Visualizer({
  n,
  solutions,
  selectedSolutionIndex,
  setSelectedSolutionIndex,
  currentTimelineLog,
  isVisualizing,
  onShowSolution
}) {
  const consoleEndRef = useRef(null);

  // Auto-scroll console logs to bottom
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentTimelineLog]);

  // Generate ASCII board representation for a single solution
  const getASCIIBoard = (solution) => {
    let boardStr = '';
    for (let r = 0; r < n; r++) {
      let rowStr = '';
      for (let c = 0; c < n; c++) {
        rowStr += (solution[r] === c) ? ' Q ' : ' . ';
      }
      boardStr += rowStr.trim() + '\n';
    }
    return boardStr;
  };

  // Export current solution as a .txt file
  const exportCurrentSolution = () => {
    if (selectedSolutionIndex === -1 || solutions.length === 0) return;
    const sol = solutions[selectedSolutionIndex];
    const boardStr = `N-Queens Solver (N = ${n}) - Solution #${selectedSolutionIndex + 1}\n` +
      `==========================================\n\n` +
      getASCIIBoard(sol) + 
      `\nCoords (Row, Col): ` + sol.map((c, r) => `(${r + 1}, ${c + 1})`).join(', ');

    const blob = new Blob([boardStr], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `n-queens-solution-${selectedSolutionIndex + 1}-of-${n}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Export all solutions as a single .txt file
  const exportAllSolutions = () => {
    if (solutions.length === 0) return;
    let allStr = `N-Queens Solver (N = ${n}) - All Solutions (${solutions.length} total)\n` +
      `======================================================\n\n`;

    solutions.forEach((sol, idx) => {
      allStr += `Solution #${idx + 1}:\n` +
        `-----------------\n` +
        getASCIIBoard(sol) +
        `Coordinates: ` + sol.map((c, r) => `(${r + 1}, ${c + 1})`).join(', ') + 
        `\n\n`;
    });

    const blob = new Blob([allStr], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `n-queens-all-solutions-${n}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="visualizer-panel">
      {/* Execution Step Log Console */}
      <div className="console-section card">
        <h3 className="panel-title">Backtracking Log</h3>
        <div className="console-display">
          {currentTimelineLog.length === 0 ? (
            <div className="console-placeholder">
              Console idle. Click "Visualize Steps" or "Solve Instant" to start...
            </div>
          ) : (
            currentTimelineLog.map((log, idx) => {
              let logClass = 'console-line';
              if (log.type === 'CONFLICT') logClass += ' log-conflict';
              else if (log.type === 'PLACE') logClass += ' log-place';
              else if (log.type === 'REMOVE') logClass += ' log-remove';
              else if (log.type === 'SOLUTION') logClass += ' log-solution';

              return (
                <div key={idx} className={logClass}>
                  <span className="log-timestamp">[{idx + 1}]</span>
                  <span className="log-text">{log.message}</span>
                </div>
              );
            })
          )}
          <div ref={consoleEndRef} />
        </div>
      </div>

      {/* Solutions Browser Panel */}
      <div className="solutions-section card">
        <div className="solutions-header">
          <h3 className="panel-title">Solutions ({solutions.length})</h3>
          
          <div className="export-buttons">
            <button
              id="btn-export-selected"
              onClick={exportCurrentSolution}
              disabled={selectedSolutionIndex === -1 || solutions.length === 0}
              className="btn-text btn-export"
              title="Export displayed solution as txt file"
            >
              📥 Export Selected
            </button>
            <button
              id="btn-export-all"
              onClick={exportAllSolutions}
              disabled={solutions.length === 0}
              className="btn-text btn-export"
              title="Export all solutions as txt file"
            >
              📂 Export All
            </button>
          </div>
        </div>

        {solutions.length === 0 ? (
          <div className="solutions-placeholder">
            {isVisualizing ? 'Solving in progress...' : 'No solutions generated yet. Run the solver.'}
          </div>
        ) : (
          <div className="solutions-grid">
            {solutions.map((_, idx) => (
              <button
                id={`btn-solution-select-${idx}`}
                key={idx}
                onClick={() => onShowSolution(idx)}
                className={`solution-selector-btn ${selectedSolutionIndex === idx ? 'solution-active' : ''}`}
              >
                Sol #{idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
