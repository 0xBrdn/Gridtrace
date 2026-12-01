import { CELL_WALL, toIndex, fromIndex, isInBounds } from "../grid/constants.js";

const CARDINAL_DIRS = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
];

export function getPassableNeighbors(snapshot, index) {
  const { rows, cols, cells } = snapshot;
  const { row, col } = fromIndex(index, cols);
  const neighbors = [];

  for (let i = 0; i < CARDINAL_DIRS.length; i++) {
    const nextRow = row + CARDINAL_DIRS[i][0];
    const nextCol = col + CARDINAL_DIRS[i][1];

    if (!isInBounds(nextRow, nextCol, rows, cols)) continue;

    const nextIndex = toIndex(nextRow, nextCol, cols);
    if (cells[nextIndex] === CELL_WALL) continue;

    neighbors.push(nextIndex);
  }

  return neighbors;
}

export function reconstructPath(cameFrom, startIndex, targetIndex) {
  if (startIndex === targetIndex) return [startIndex];
  if (cameFrom[targetIndex] === -1) return [];

  const path = [];
  let current = targetIndex;

  while (current !== -1) {
    path.push(current);
    if (current === startIndex) break;
    current = cameFrom[current];
  }

  return path.reverse();
}