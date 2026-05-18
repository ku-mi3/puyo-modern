export const ROWS = 13;
export const COLS = 6;
export const CELL_SIZE = 40;

// 上部1行は見えない発生領域として扱う
export const VISIBLE_ROWS = 12; 

export const COLORS = {
  EMPTY: 0,
  RED: 1,
  GREEN: 2,
  BLUE: 3,
  YELLOW: 4,
  PURPLE: 5
};

export const COLOR_VALUES = {
  [COLORS.RED]: '#ef4444',
  [COLORS.GREEN]: '#10b981',
  [COLORS.BLUE]: '#3b82f6',
  [COLORS.YELLOW]: '#eab308',
  [COLORS.PURPLE]: '#a855f7'
};

// スコア計算用
export const SCORE_BASE = 10;
