import { toIndex } from "../grid/constants.js";
import { getPassableNeighbors, reconstructPath } from "./graphHelpers.js";

export function runBfs(snapshot) {
  const startTime = performance.now();
  const { rows, cols, start, target } = snapshot;
  const totalCells = rows * cols;

  const startIndex = toIndex(start.row, start.col, cols);
  const targetIndex = toIndex(target.row, target.col, cols);

  const visited = new Uint8Array(totalCells);
  const cameFrom = new Int32Array(totalCells).fill(-1);
  const visitedOrder = [];

  const queue = new Int32Array(totalCells);
  let head = 0;
  let tail = 0;

  visited[startIndex] = 1;
  queue[tail++] = startIndex;

  while (head < tail) {
    const current = queue[head++];
    visitedOrder.push(current);

    if (current === targetIndex) {
      break;
    }

    const neighbors = getPassableNeighbors(snapshot, current);
    for (let i = 0; i < neighbors.length; i++) {
      const next = neighbors[i];
      if (visited[next]) continue;

      visited[next] = 1;
      cameFrom[next] = current;
      queue[tail++] = next;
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