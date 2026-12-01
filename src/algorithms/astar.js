import { toIndex, fromIndex } from "../grid/constants.js";
import { getPassableNeighbors, reconstructPath } from "./graphHelpers.js";
import { MinHeap } from "./minHeap.js";

function manhattanDistance(indexA, indexB, cols) {
  const a = fromIndex(indexA, cols);
  const b = fromIndex(indexB, cols);
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

export function runAStar(snapshot) {
  const startTime = performance.now();
  const { rows, cols, start, target } = snapshot;
  const totalCells = rows * cols;

  const startIndex = toIndex(start.row, start.col, cols);
  const targetIndex = toIndex(target.row, target.col, cols);

  const gScore = new Float64Array(totalCells).fill(Infinity);
  const cameFrom = new Int32Array(totalCells).fill(-1);
  const closed = new Uint8Array(totalCells);
  const visitedOrder = [];

  const openSet = new MinHeap();
  gScore[startIndex] = 0;

  const TIE_BREAKER = 1.001;
  openSet.push(startIndex, manhattanDistance(startIndex, targetIndex, cols) * TIE_BREAKER);

  while (openSet.size > 0) {
    const current = openSet.pop();
    if (closed[current]) continue;

    closed[current] = 1;
    visitedOrder.push(current);

    if (current === targetIndex) {
      break;
    }

    const currentG = gScore[current];
    const neighbors = getPassableNeighbors(snapshot, current);

    for (let i = 0; i < neighbors.length; i++) {
      const next = neighbors[i];
      if (closed[next]) continue;

      const tentativeG = currentG + 1;
      if (tentativeG < gScore[next]) {
        gScore[next] = tentativeG;
        cameFrom[next] = current;
        const h = manhattanDistance(next, targetIndex, cols) * TIE_BREAKER;
        openSet.push(next, tentativeG + h);
      }
    }
  }

  const shortestPath = reconstructPath(cameFrom, startIndex, targetIndex);
  const durationMs = performance.now() - startTime;

  return {
    visitedOrder,
    shortestPath,
    durationMs,
  };
}