import React from 'react';
import styles from '../styles/GameBoard.module.css';
import { ROWS, COLS, COLOR_VALUES, COLORS } from '../game/constants';

const Puyo = ({ color, isFalling, x, y }) => {
  if (color === COLORS.EMPTY) return null;
  
  const style = {
    position: 'absolute',
    left: `${x * 40}px`,
    top: `${(y - 1) * 40}px`, // -1 because top row is hidden
    width: '40px',
    height: '40px',
    backgroundColor: COLOR_VALUES[color],
    borderRadius: '50%',
    boxShadow: `inset -4px -4px 10px rgba(0,0,0,0.5), inset 4px 4px 10px rgba(255,255,255,0.6), 0 0 ${isFalling ? '15px' : '5px'} ${COLOR_VALUES[color]}`,
    transition: isFalling ? 'none' : 'top 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), left 0.1s linear',
    zIndex: isFalling ? 10 : 5
  };

  return <div style={style} />;
};

export const GameBoard = ({ board, activePiece, getPieceCoords }) => {
  const activeCoords = activePiece ? getPieceCoords(activePiece) : [];

  return (
    <div className={`${styles.boardContainer} glass-panel`} style={{ width: COLS * 40 + 20, height: (ROWS - 1) * 40 + 20 }}>
      <div className={styles.canvas} style={{ width: COLS * 40, height: (ROWS - 1) * 40, position: 'relative', overflow: 'hidden' }}>
        
        {/* Render fixed board */}
        {board.map((row, y) => 
          row.map((cell, x) => (
            cell !== COLORS.EMPTY && y >= 1 ? 
              <Puyo key={`cell-${x}-${y}`} color={cell} x={x} y={y} /> 
            : null
          ))
        )}

        {/* Render falling piece */}
        {activeCoords.map((c, i) => (
          c.y >= 1 ? <Puyo key={`active-${i}`} color={c.c} x={c.x} y={c.y} isFalling /> : null
        ))}

      </div>
    </div>
  );
};
