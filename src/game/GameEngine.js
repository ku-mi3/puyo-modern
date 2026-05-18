import { useState, useEffect, useCallback, useRef } from 'react';
import { ROWS, COLS, COLORS } from './constants';

const createEmptyBoard = () => Array.from({ length: ROWS }, () => Array(COLS).fill(COLORS.EMPTY));

const getRandomColor = () => {
  const colors = [COLORS.RED, COLORS.GREEN, COLORS.BLUE, COLORS.YELLOW, COLORS.PURPLE];
  return colors[Math.floor(Math.random() * colors.length)];
};

export const useGameEngine = () => {
  const [board, setBoard] = useState(createEmptyBoard());
  const [activePiece, setActivePiece] = useState(null);
  const [nextPiece, setNextPiece] = useState([getRandomColor(), getRandomColor()]);
  const [score, setScore] = useState(0);
  const [chain, setChain] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameState, setGameState] = useState('SPAWNING'); // SPAWNING, FALLING, SETTLING, MATCHING, DROPPING

  const boardRef = useRef(board);
  boardRef.current = board;
  
  const activePieceRef = useRef(activePiece);
  activePieceRef.current = activePiece;
  
  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  const spawnPiece = useCallback(() => {
    if (boardRef.current[1][2] !== COLORS.EMPTY || boardRef.current[0][2] !== COLORS.EMPTY) {
      setGameOver(true);
      return;
    }
    
    setActivePiece({
      x: 2, y: 1, 
      c1: nextPiece[0], 
      c2: nextPiece[1], 
      rot: 0 
    });
    
    setNextPiece([getRandomColor(), getRandomColor()]);
    setGameState('FALLING');
  }, [nextPiece]);

  const getPieceCoords = (piece) => {
    if (!piece) return [];
    const { x, y, rot } = piece;
    let x2 = x, y2 = y;
    if (rot === 0) y2 = y - 1;
    if (rot === 1) x2 = x + 1;
    if (rot === 2) y2 = y + 1;
    if (rot === 3) x2 = x - 1;
    return [{ x, y, c: piece.c1 }, { x: x2, y: y2, c: piece.c2 }];
  };

  const isValidPos = (x, y, currentBoard) => {
    return x >= 0 && x < COLS && y >= 0 && y < ROWS && (y < 0 || currentBoard[y][x] === COLORS.EMPTY);
  };

  const lockPiece = useCallback((p) => {
    setGameState('SETTLING');
    const b = boardRef.current.map(row => [...row]);
    const coords = getPieceCoords(p);
    
    coords.forEach(c => {
      if (c.y >= 0 && c.y < ROWS) {
        b[c.y][c.x] = c.c;
      }
    });
    
    setBoard(b);
    setActivePiece(null);
    setGameState('DROPPING');
  }, []);

  const movePiece = useCallback((dx, dy) => {
    if (gameStateRef.current !== 'FALLING' || !activePieceRef.current) return;
    const p = activePieceRef.current;
    const b = boardRef.current;
    
    const nextP = { ...p, x: p.x + dx, y: p.y + dy };
    const coords = getPieceCoords(nextP);
    
    if (coords.every(c => isValidPos(c.x, c.y, b))) {
      setActivePiece(nextP);
    } else if (dy > 0) {
      lockPiece(p);
    }
  }, [lockPiece]);

  const rotatePiece = useCallback((dir) => {
    if (gameStateRef.current !== 'FALLING' || !activePieceRef.current) return;
    const p = activePieceRef.current;
    const b = boardRef.current;
    
    let nextRot = (p.rot + dir + 4) % 4;
    const nextP = { ...p, rot: nextRot };
    
    if (getPieceCoords(nextP).every(c => isValidPos(c.x, c.y, b))) {
      setActivePiece(nextP);
    } else {
      nextP.x -= 1;
      if (getPieceCoords(nextP).every(c => isValidPos(c.x, c.y, b))) {
        setActivePiece(nextP);
        return;
      }
      nextP.x += 2;
      if (getPieceCoords(nextP).every(c => isValidPos(c.x, c.y, b))) {
        setActivePiece(nextP);
        return;
      }
    }
  }, []);

  const applyGravity = useCallback(() => {
    let moved = false;
    const b = boardRef.current.map(row => [...row]);
    
    for (let x = 0; x < COLS; x++) {
      for (let y = ROWS - 2; y >= 0; y--) {
        if (b[y][x] !== COLORS.EMPTY) {
          let currY = y;
          while (currY + 1 < ROWS && b[currY + 1][x] === COLORS.EMPTY) {
            b[currY + 1][x] = b[currY][x];
            b[currY][x] = COLORS.EMPTY;
            currY++;
            moved = true;
          }
        }
      }
    }
    
    if (moved) {
      setBoard(b);
      setTimeout(() => setGameState('MATCHING'), 300);
    } else {
      setGameState('MATCHING');
    }
  }, []);

  const checkMatches = useCallback(() => {
    const b = boardRef.current;
    const toRemove = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    let hasMatch = false;
    let matchCount = 0;
    
    const check = (x, y, color, visited) => {
      if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return [];
      if (b[y][x] !== color || visited[y][x]) return [];
      
      visited[y][x] = true;
      let connected = [{ x, y }];
      
      connected = connected.concat(check(x + 1, y, color, visited));
      connected = connected.concat(check(x - 1, y, color, visited));
      connected = connected.concat(check(x, y + 1, color, visited));
      connected = connected.concat(check(x, y - 1, color, visited));
      
      return connected;
    };
    
    const visited = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        if (b[y][x] !== COLORS.EMPTY && !visited[y][x]) {
          const connected = check(x, y, b[y][x], visited);
          if (connected.length >= 4) {
            hasMatch = true;
            matchCount += connected.length;
            connected.forEach(c => toRemove[c.y][c.x] = true);
          }
        }
      }
    }
    
    if (hasMatch) {
      const newB = b.map((row, y) => row.map((cell, x) => toRemove[y][x] ? COLORS.EMPTY : cell));
      setBoard(newB);
      
      setChain(c => {
        const newChain = c + 1;
        setScore(s => s + (matchCount * 10 * newChain));
        return newChain;
      });
      
      setTimeout(() => setGameState('DROPPING'), 300);
    } else {
      setChain(0);
      setGameState('SPAWNING');
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver || !gameStarted || gameStateRef.current !== 'FALLING') return;
      
      switch (e.key) {
        case 'ArrowLeft': movePiece(-1, 0); break;
        case 'ArrowRight': movePiece(1, 0); break;
        case 'ArrowDown': movePiece(0, 1); break;
        case 'ArrowUp': 
        case 'x': rotatePiece(1); break;
        case 'z': rotatePiece(-1); break;
        default: break;
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePiece, rotatePiece, gameOver, gameStarted]);

  useEffect(() => {
    if (gameOver || !gameStarted) return;
    
    let timeout;
    let interval;
    if (gameState === 'SPAWNING') {
      spawnPiece();
    } else if (gameState === 'FALLING') {
      interval = setInterval(() => {
        movePiece(0, 1);
      }, 800);
    } else if (gameState === 'DROPPING') {
      applyGravity();
    } else if (gameState === 'MATCHING') {
      checkMatches();
    }
    
    return () => {
      if (timeout) clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [gameState, gameStarted, gameOver, spawnPiece, movePiece, applyGravity, checkMatches]);

  const startGame = () => {
    setGameStarted(true);
  };

  const restart = () => {
    setBoard(createEmptyBoard());
    setScore(0);
    setChain(0);
    setGameOver(false);
    setGameState('SPAWNING');
    setGameStarted(true);
  };

  return { board, activePiece, nextPiece, score, chain, gameOver, gameStarted, startGame, restart, getPieceCoords };
};
