import React, { useState, useEffect, useCallback } from 'react';
import ChessBoard from './components/ChessBoard';
import Controls from './components/Controls';
import Statistics from './components/Statistics';
import Visualizer from './components/Visualizer';
import { solveNQueens, generateVisualizationTimeline } from './algorithms/nQueens';
import './App.css';

/**
 * Main App Component
 * Integrates the N-Queens Chessboard, Control Panel, Statistics Dashboard,
 * and Backtracking Visualization Console.
 */
export default function App() {
  // Config States
  const [n, setN] = useState(8);
  const [speed, setSpeed] = useState(300); // interval duration in ms
  const [darkMode, setDarkMode] = useState(true);

  // Board Rendering States
  const [board, setBoard] = useState(new Array(8).fill(-1));
  const [checkingCell, setCheckingCell] = useState(null);
  const [conflictCells, setConflictCells] = useState([]);

  // Solver / Solution States
  const [solutions, setSolutions] = useState([]);
  const [selectedSolutionIndex, setSelectedSolutionIndex] = useState(-1);
  
  // Statistics States
  const [executionTimeMs, setExecutionTimeMs] = useState(null);
  const [stepsCount, setStepsCount] = useState(0);
  const [capped, setCapped] = useState(false);
  const [status, setStatus] = useState('Welcome! Adjust settings and click Solve or Visualize.');

  // Visualization Timeline States
  const [isVisualizing, setIsVisualizing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeline, setTimeline] = useState([]);
  const [currentTimelineIndex, setCurrentTimelineIndex] = useState(0);
  const [currentTimelineLog, setCurrentTimelineLog] = useState([]);

  // Apply Board Resize
  useEffect(() => {
    resetBoard();
  }, [n]);

  // Apply Theme Mode class to the document body
  useEffect(() => {
    if (darkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [darkMode]);

  // Reset the Board & State variables
  const resetBoard = useCallback(() => {
    // Terminate any visualization
    setIsVisualizing(false);
    setIsPaused(false);
    
    // Clear board states
    setBoard(new Array(n).fill(-1));
    setCheckingCell(null);
    setConflictCells([]);
    
    // Clear solutions and metrics
    setSolutions([]);
    setSelectedSolutionIndex(-1);
    setExecutionTimeMs(null);
    setStepsCount(0);
    setCapped(false);
    
    // Clear visualization trackers
    setTimeline([]);
    setCurrentTimelineIndex(0);
    setCurrentTimelineLog([]);
    
    setStatus(`Chessboard reset to ${n}x${n}. Ready.`);
  }, [n]);

  // Execute instant solver (runs immediately in background)
  const handleSolveInstant = () => {
    // Stop any active visualization
    setIsVisualizing(false);
    setIsPaused(false);
    setTimeline([]);
    setCurrentTimelineIndex(0);
    setCurrentTimelineLog([]);

    const result = solveNQueens(n);
    setSolutions(result.solutions);
    setStepsCount(result.totalNodesVisited);
    setExecutionTimeMs(result.executionTimeMs);
    
    if (result.solutions.length > 0) {
      // Show first solution automatically
      setBoard(result.solutions[0]);
      setSelectedSolutionIndex(0);
      setCheckingCell(null);
      setConflictCells([]);
      setStatus(`Solver complete! Found ${result.solutions.length} solutions in ${result.executionTimeMs}ms. Displaying Solution #1.`);
    } else {
      setBoard(new Array(n).fill(-1));
      setSelectedSolutionIndex(-1);
      setCheckingCell(null);
      setConflictCells([]);
      setStatus(`Solver complete: No solutions exist for N = ${n}.`);
    }
  };

  // Run Backtracking Step (Plays back one tick in the timeline)
  const playNextStep = useCallback((indexToPlay = currentTimelineIndex) => {
    if (indexToPlay >= timeline.length) {
      // Visualization finished
      setIsVisualizing(false);
      setIsPaused(false);
      
      // Auto select the first solution if any solutions were found
      if (solutions.length > 0) {
        setBoard(solutions[0]);
        setSelectedSolutionIndex(0);
        setCheckingCell(null);
        setConflictCells([]);
        setStatus(`Visualization complete! Found ${solutions.length} total solutions. Displaying Solution #1.`);
      } else {
        setBoard(new Array(n).fill(-1));
        setSelectedSolutionIndex(-1);
        setCheckingCell(null);
        setConflictCells([]);
        setStatus('Visualization complete. No solutions exist.');
      }
      return;
    }

    const step = timeline[indexToPlay];
    const { type, row, col, board: stepBoard, message } = step;

    // Apply state changes according to the type of step
    setBoard([...stepBoard]);
    
    if (type === 'PLACE') {
      setCheckingCell(null);
      setConflictCells([]);
      setStatus(message);
    } else if (type === 'REMOVE') {
      setCheckingCell(null);
      setConflictCells([]);
      setStatus(message);
    } else if (type === 'CONFLICT') {
      setCheckingCell({ row, col });
      setConflictCells(step.conflicts || []);
      setStatus(message);
    } else if (type === 'SOLUTION') {
      setCheckingCell(null);
      setConflictCells([]);
      setStatus(`🏆 Success: Solution #${step.solutionsCount} found!`);
    }

    // Append to live logs
    setCurrentTimelineLog((prevLogs) => {
      // Keep only the last 30 logs for performance
      const newLogs = [...prevLogs, step];
      if (newLogs.length > 30) {
        return newLogs.slice(newLogs.length - 30);
      }
      return newLogs;
    });

    setCurrentTimelineIndex(indexToPlay + 1);
  }, [timeline, solutions, n, currentTimelineIndex]);

  // Setup/Launch Step-by-Step Visualization
  const handleStartVisualization = () => {
    resetBoard();
    
    // Generate solver timeline
    const result = generateVisualizationTimeline(n);
    setTimeline(result.timeline);
    setSolutions(result.solutions);
    setStepsCount(result.totalSteps);
    setCapped(result.capped);

    if (result.timeline.length === 0) {
      setStatus(`Visualization ready. No steps to compute for N = ${n}.`);
      return;
    }

    // Kick off visualization
    setIsVisualizing(true);
    setIsPaused(false);
    setCurrentTimelineIndex(0);
    setCurrentTimelineLog([]);
    setBoard(new Array(n).fill(-1));
    setCheckingCell(null);
    setConflictCells([]);
    setStatus('Beginning N-Queens Backtracking search animation...');
  };

  // Toggle play/pause state
  const handlePauseResume = () => {
    setIsPaused((prev) => !prev);
  };

  // Step manually when paused
  const handleStep = () => {
    if (isPaused && isVisualizing) {
      playNextStep();
    }
  };

  // Playback timer tick control
  useEffect(() => {
    let timer = null;
    if (isVisualizing && !isPaused) {
      timer = setInterval(() => {
        playNextStep();
      }, speed);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isVisualizing, isPaused, speed, playNextStep]);

  // Display a specific solution from the browser
  const handleShowSolution = (index) => {
    // End any active visualization
    setIsVisualizing(false);
    setIsPaused(false);
    setCheckingCell(null);
    setConflictCells([]);
    
    setBoard(solutions[index]);
    setSelectedSolutionIndex(index);
    setStatus(`Displaying Solution #${index + 1} of ${solutions.length}.`);
  };

  return (
    <div className="app-container">
      {/* Header Bar */}
      <header className="app-header">
        <div className="header-badge">👑 Backtracking Visualizer</div>
        <h1>N-Queens Puzzle Solver</h1>
        <p className="app-subtitle">
          Place N queens on an N×N chessboard so that no two queens threaten each other. Watch the backtracking algorithm search for solutions in real time.
        </p>
      </header>

      {/* Main Grid Layout */}
      <main className="app-grid">
        {/* Left Column: Board and Statistics */}
        <section className="left-column">
          <div className="board-card card">
            <ChessBoard
              n={n}
              board={board}
              checkingCell={checkingCell}
              conflictCells={conflictCells}
            />
          </div>
          
          <Statistics
            solutionsCount={solutions.length}
            executionTimeMs={executionTimeMs}
            stepsCount={stepsCount}
            status={status}
            isVisualizing={isVisualizing}
            capped={capped}
            currentStepIndex={currentTimelineIndex}
            totalStepsInTimeline={timeline.length}
          />
        </section>

        {/* Right Column: Controls and Logs/Explorer */}
        <section className="right-column">
          <Controls
            n={n}
            setN={setN}
            speed={speed}
            setSpeed={setSpeed}
            isVisualizing={isVisualizing}
            isPaused={isPaused}
            onSolveInstant={handleSolveInstant}
            onVisualize={handleStartVisualization}
            onPauseResume={handlePauseResume}
            onStep={handleStep}
            onReset={resetBoard}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            hasSolutions={solutions.length > 0}
          />

          <Visualizer
            n={n}
            solutions={solutions}
            selectedSolutionIndex={selectedSolutionIndex}
            setSelectedSolutionIndex={setSelectedSolutionIndex}
            currentTimelineLog={currentTimelineLog}
            isVisualizing={isVisualizing}
            onShowSolution={handleShowSolution}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Built with React & Vanilla CSS. Designed with modern web aesthetics.</p>
      </footer>
    </div>
  );
}
