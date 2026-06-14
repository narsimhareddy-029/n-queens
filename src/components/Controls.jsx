import React from 'react';
import './Controls.css';

/**
 * Controls Component
 * Houses the input sliders (N size, speed) and actions
 * (solve, visualize, pause/resume, step, reset, dark mode).
 */
export default function Controls({
  n,
  setN,
  speed,
  setSpeed,
  isVisualizing,
  isPaused,
  onSolveInstant,
  onVisualize,
  onPauseResume,
  onStep,
  onReset,
  darkMode,
  setDarkMode,
  hasSolutions
}) {
  return (
    <div className="controls-panel card">
      {/* Configuration Section */}
      <div className="controls-section">
        <h3 className="section-title">Configuration</h3>
        
        {/* Board Size (N) */}
        <div className="control-group">
          <div className="control-label">
            <span>Board Size (N): <strong>{n}x{n}</strong></span>
          </div>
          <input
            id="board-size-slider"
            type="range"
            min="4"
            max="12"
            value={n}
            onChange={(e) => setN(parseInt(e.target.value))}
            disabled={isVisualizing}
            className="slider"
          />
          <div className="slider-ticks">
            <span>4</span>
            <span>6</span>
            <span>8</span>
            <span>10</span>
            <span>12</span>
          </div>
        </div>

        {/* Speed Controls (Only enabled/relevant during visualization) */}
        <div className="control-group">
          <div className="control-label">
            <span>Speed: <strong>{1050 - speed}ms</strong></span>
          </div>
          <input
            id="visualization-speed-slider"
            type="range"
            min="50"
            max="1000"
            step="50"
            value={1050 - speed}
            onChange={(e) => setSpeed(1050 - parseInt(e.target.value))}
            className="slider"
            placeholder="Visualization speed"
          />
          <div className="slider-ticks">
            <span>Slow</span>
            <span>Fast</span>
          </div>
        </div>
      </div>

      {/* Solver & Visualization Actions */}
      <div className="controls-section">
        <h3 className="section-title">Solver Controls</h3>
        <div className="button-grid">
          {/* Main Solver Actions */}
          {!isVisualizing ? (
            <>
              <button 
                id="btn-solve-instant"
                onClick={onSolveInstant} 
                className="btn btn-primary"
                title="Find all solutions instantly"
              >
                Solve Instant
              </button>
              <button 
                id="btn-visualize-steps"
                onClick={onVisualize} 
                className="btn btn-accent"
                title="Animate the backtracking search process"
              >
                Visualize Steps
              </button>
            </>
          ) : (
            <>
              <button 
                id="btn-pause-resume"
                onClick={onPauseResume} 
                className={`btn ${isPaused ? 'btn-success' : 'btn-warning'}`}
              >
                {isPaused ? '▶ Resume' : '❚❚ Pause'}
              </button>
              <button 
                id="btn-step"
                onClick={onStep} 
                className="btn btn-secondary" 
                disabled={!isPaused}
                title="Single step through backtracking (Only when paused)"
              >
                ➔ Step
              </button>
            </>
          )}
          
          <button 
            id="btn-reset"
            onClick={onReset} 
            className="btn btn-danger"
            title="Reset the board and search statistics"
          >
            Reset
          </button>
        </div>
      </div>

      {/* App preferences (Theme Toggle) */}
      <div className="controls-section theme-section">
        <button
          id="btn-theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          className="btn btn-theme-toggle"
          aria-label="Toggle Theme"
        >
          {darkMode ? (
            <span>☀️ Light Mode</span>
          ) : (
            <span>🌙 Dark Mode</span>
          )}
        </button>
      </div>
    </div>
  );
}
