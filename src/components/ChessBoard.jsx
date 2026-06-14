import React from 'react';
import './ChessBoard.css';

/**
 * ChessBoard Component
 * Renders an N x N grid with alternating light and dark tiles,
 * placing queens and highlighting checks or conflicts dynamically.
 */
export default function ChessBoard({ 
  n, 
  board, 
  checkingCell, 
  conflictCells = [] 
}) {
  
  // Helper to determine if a cell has a queen
  const isQueenAt = (row, col) => {
    return board[row] === col;
  };

  // Helper to check if a cell is currently being checked for safety
  const isChecking = (row, col) => {
    return checkingCell && checkingCell.row === row && checkingCell.col === col;
  };

  // Helper to check if a cell contains a conflicting queen
  const isConflicting = (row, col) => {
    return conflictCells.some(cell => cell.row === row && cell.col === col);
  };

  // Helper to convert index to chess notation (e.g., A1, B4)
  const getChessNotation = (row, col) => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const letter = letters[col] || '?';
    const number = n - row;
    return `${letter}${number}`;
  };

  const renderCells = () => {
    const cells = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const isDarkTile = (r + c) % 2 === 1;
        const hasQueen = isQueenAt(r, c);
        const checking = isChecking(r, c);
        const conflict = isConflicting(r, c);
        
        let cellClass = 'board-tile';
        if (isDarkTile) cellClass += ' dark-tile';
        else cellClass += ' light-tile';
        
        if (checking) cellClass += ' cell-checking';
        if (conflict) cellClass += ' cell-conflict';
        if (hasQueen) cellClass += ' cell-has-queen';

        cells.push(
          <div 
            key={`${r}-${c}`} 
            className={cellClass}
            data-label={getChessNotation(r, c)}
            style={{
              fontSize: `calc(min(45vw, 450px) / ${n} * 0.6)`
            }}
          >
            {hasQueen && (
              <span className={`queen-symbol ${conflict ? 'shake-animation' : 'pop-in-animation'}`}>
                ♛
              </span>
            )}
            
            {/* Coordinate Label (Only visible on corner tiles or on hover for elegance) */}
            <span className="tile-coordinate">
              {getChessNotation(r, c)}
            </span>
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className="chessboard-container">
      <div 
        className="chessboard-grid"
        style={{
          gridTemplateColumns: `repeat(${n}, 1fr)`,
          gridTemplateRows: `repeat(${n}, 1fr)`,
        }}
      >
        {renderCells()}
      </div>
    </div>
  );
}
