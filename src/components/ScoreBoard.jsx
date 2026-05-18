import React from 'react';
import styles from '../styles/GameBoard.module.css';

export const ScoreBoard = ({ score, chain }) => {
  return (
    <div className={styles.rightPanel}>
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h2 className={styles.panelTitle}>SCORE</h2>
        <div className={styles.scoreValue}>{score}</div>
      </div>
      
      {chain > 0 && (
        <div className="glass-panel" style={{ padding: '1.5rem', background: 'rgba(251, 191, 36, 0.1)' }}>
          <h2 className={styles.panelTitle} style={{ color: '#fbbf24' }}>CHAIN!</h2>
          <div className={styles.chainValue}>{chain}</div>
        </div>
      )}
      
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h2 className={styles.panelTitle}>CONTROLS</h2>
        <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.8' }}>
          <li>← → : Move</li>
          <li>↓ : Soft Drop</li>
          <li>Z : Rotate Left</li>
          <li>X / ↑ : Rotate Right</li>
        </ul>
      </div>
    </div>
  );
};
