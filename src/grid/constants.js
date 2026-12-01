export const DEFAULT_ROWS = 25;
export const DEFAULT_COLS = 50;

export const CELL_EMPTY = 0;
export const CELL_WALL = 1;

export function toIndex(row, col, cols = DEFAULT_COLS) {
  return row * cols + col;
}

export function fromIndex(index, cols = DEFAULT_COLS) {
  return {
    row: Math.floor(index / cols),
    col: index % cols,
  };
}

export function isSameCoord(a, b) {
  return a.row === b.row && a.col === b.col;
}

export function isInBounds(row, col, rows = DEFAULT_ROWS, cols = DEFAULT_COLS) {
  return row >= 0 && row < rows && col >= 0 && col < cols;
}