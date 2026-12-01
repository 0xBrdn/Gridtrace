import {
  DEFAULT_ROWS,
  DEFAULT_COLS,
  CELL_EMPTY,
  CELL_WALL,
  toIndex,
  isSameCoord,
  isInBounds,
} from "./constants.js";

export class GridModel {
  constructor(rows = DEFAULT_ROWS, cols = DEFAULT_COLS) {
    this.rows = rows;
    this.cols = cols;
    this.cells = new Uint8Array(rows * cols);
    this.start = { row: Math.floor(rows / 2), col: Math.floor(cols / 5) };
    this.target = { row: Math.floor(rows / 2), col: Math.floor((cols * 4) / 5) };
  }

  isStart(row, col) {
    return this.start.row === row && this.start.col === col;
  }

  isTarget(row, col) {
    return this.target.row === row && this.target.col === col;
  }

  isEndpoint(row, col) {
    return this.isStart(row, col) || this.isTarget(row, col);
  }

  isWall(row, col) {
    if (!isInBounds(row, col, this.rows, this.cols)) return true;
    return this.cells[toIndex(row, col, this.cols)] === CELL_WALL;
  }

  setWall(row, col, isWall) {
    if (!isInBounds(row, col, this.rows, this.cols)) return false;
    if (this.isEndpoint(row, col)) return false;

    const idx = toIndex(row, col, this.cols);
    const nextValue = isWall ? CELL_WALL : CELL_EMPTY;
    if (this.cells[idx] === nextValue) return false;

    this.cells[idx] = nextValue;
    return true;
  }

  setStart(row, col) {
    if (!isInBounds(row, col, this.rows, this.cols)) return false;
    if (this.isTarget(row, col) || this.isWall(row, col)) return false;
    if (isSameCoord(this.start, { row, col })) return false;

    this.start = { row, col };
    return true;
  }

  setTarget(row, col) {
    if (!isInBounds(row, col, this.rows, this.cols)) return false;
    if (this.isStart(row, col) || this.isWall(row, col)) return false;
    if (isSameCoord(this.target, { row, col })) return false;

    this.target = { row, col };
    return true;
  }

  clearWalls() {
    this.cells.fill(CELL_EMPTY);
  }

  reset() {
    this.clearWalls();
    this.start = { row: Math.floor(this.rows / 2), col: Math.floor(this.cols / 5) };
    this.target = { row: Math.floor(this.rows / 2), col: Math.floor((this.cols * 4) / 5) };
  }

  snapshot() {
    return {
      rows: this.rows,
      cols: this.cols,
      cells: new Uint8Array(this.cells),
      start: { ...this.start },
      target: { ...this.target },
    };
  }
}