import React from 'react';
import styles from '../styles/GameBoard.module.css';
import { COLOR_VALUES } from '../game/constants';

export const NextPiece = ({ nextPiece }) => {
  return (
    <div className={styles.leftPanel}>
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 className={styles.panelTitle}>NEXT</h2>
        <div style={{ position: 'relative', width: '40px', height: '80px', marginTop: '1rem' }}>
          {nextPiece.map((color, i) => (
            <div 
              key={`next-${i}`}
              style={{
                position: 'absolute',
                top: i === 0 ? '40px' : '0px',
                left: 0,
                width: '40px',
                height: '40px',
                backgroundColor: COLOR_VALUES[color],
                borderRadius: '50%',
                boxShadow: `inset -4px -4px 10px rgba(0,0,0,0.5), inset 4px 4px 10px rgba(255,255,255,0.6), 0 0 10px ${COLOR_VALUES[color]}`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
