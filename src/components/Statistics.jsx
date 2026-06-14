import React from 'react';
import './Statistics.css';

/**
 * Statistics Component
 * Displays real-time metrics of the N-Queens solver such as solutions found,
 * time elapsed, steps taken, and solver status.
 */
export default function Statistics({
  solutionsCount,
  executionTimeMs,
  stepsCount,
  status,
  isVisualizing,
  capped,
  currentStepIndex,
  totalStepsInTimeline
}) {
  // Determine status color modifier
  let statusClass = 'status-badge';
  if (status.includes('Conflict')) statusClass += ' status-conflict';
  else if (status.includes('Placed')) statusClass += ' status-placed';
  else if (status.includes('Solution')) statusClass += ' status-success';
  else if (status.includes('Backtracking')) statusClass += ' status-backtrack';
  else if (status.includes('Finished') || status.includes('Complete')) statusClass += ' status-finished';

  return (
    <div className="statistics-container">
      {/* Current Status Banner */}
      <div className="status-banner card">
        <span className="status-label">Current Status:</span>
        <span className={statusClass}>{status}</span>
        
        {/* Playback progress bar for visualization */}
        {isVisualizing && totalStepsInTimeline > 0 && (
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${(currentStepIndex / totalStepsInTimeline) * 100}%` }}
            ></div>
            <span className="progress-percentage">
              {currentStepIndex} / {totalStepsInTimeline} steps
            </span>
          </div>
        )}
      </div>

      {/* Metrics Dashboard Grid */}
      <div className="metrics-grid">
        {/* Solution Count Card */}
        <div className="metric-card card">
          <div className="metric-icon">🏆</div>
          <div className="metric-details">
            <span className="metric-title">Solutions Found</span>
            <span className="metric-value">{solutionsCount}</span>
          </div>
        </div>

        {/* Backtracking Steps/Recursions Card */}
        <div className="metric-card card">
          <div className="metric-icon">🔄</div>
          <div className="metric-details">
            <span className="metric-title">Steps Explored</span>
            <span className="metric-value">
              {stepsCount}
              {capped && <span className="capped-asterisk" title="Capped for visualization memory">*</span>}
            </span>
          </div>
        </div>

        {/* Execution Time Card */}
        <div className="metric-card card">
          <div className="metric-icon">⏱️</div>
          <div className="metric-details">
            <span className="metric-title">Execution Time</span>
            <span className="metric-value">
              {executionTimeMs !== null ? `${executionTimeMs} ms` : '—'}
            </span>
          </div>
        </div>
      </div>
      
      {capped && (
        <p className="capped-warning">
          * Note: Visualization steps capped at 5000 to prevent browser lag. Complete solver computed all solutions.
        </p>
      )}
    </div>
  );
}
