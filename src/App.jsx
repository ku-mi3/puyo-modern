import React, { useEffect } from 'react';
import { useGameEngine } from './game/GameEngine';
import { GameBoard } from './components/GameBoard';
import { ScoreBoard } from './components/ScoreBoard';
import { NextPiece } from './components/NextPiece';
import styles from './styles/GameBoard.module.css';

function App() {
  const { 
    board, activePiece, nextPiece, score, chain, gameOver, gameStarted, startGame, restart, getPieceCoords 
  } = useGameEngine();

  // Prevent default scrolling when using arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={styles.container}>
      <NextPiece nextPiece={nextPiece} />
      
      <div style={{ position: 'relative' }}>
        <GameBoard board={board} activePiece={activePiece} getPieceCoords={getPieceCoords} />
        
        {!gameStarted && !gameOver && (
          <div className={styles.gameOver}>
            <div className={styles.gameOverTitle} style={{ fontSize: '3rem', color: '#60a5fa', textShadow: '0 0 20px rgba(96, 165, 250, 0.8)' }}>
              PUYO MODERN
            </div>
            <button className={styles.restartButton} onClick={startGame} style={{ background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)' }}>
              START GAME
            </button>
          </div>
        )}

        {gameOver && (
          <div className={styles.gameOver}>
            <div className={styles.gameOverTitle}>GAME OVER</div>
            <button className={styles.restartButton} onClick={restart}>
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
      
      <ScoreBoard score={score} chain={chain} />
    </div>
  );
}

export default App;
