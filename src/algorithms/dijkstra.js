import { toIndex } from "../grid/constants.js";
import { getPassableNeighbors, reconstructPath } from "./graphHelpers.js";
import { MinHeap } from "./minHeap.js";

export function runDijkstra(snapshot) {
  const startTime = performance.now();
  const { rows, cols, start, target } = snapshot;
  const totalCells = rows * cols;

  const startIndex = toIndex(start.row, start.col, cols);
  const targetIndex = toIndex(target.row, target.col, cols);

  const distances = new Float64Array(totalCells).fill(Infinity);
  const cameFrom = new Int32Array(totalCells).fill(-1);
  const settled = new Uint8Array(totalCells);
  const visitedOrder = [];

  const openSet = new MinHeap();
  distances[startIndex] = 0;
  openSet.push(startIndex, 0);

  while (openSet.size > 0) {
    const current = openSet.pop();
    if (settled[current]) continue;

    settled[current] = 1;
    visitedOrder.push(current);

    if (current === targetIndex) {
      break;
    }

    const currentDist = distances[current];
    const neighbors = getPassableNeighbors(snapshot, current);

    for (let i = 0; i < neighbors.length; i++) {
      const next = neighbors[i];
      if (settled[next]) continue;

      const candidateDist = currentDist + 1;
      if (candidateDist < distances[next]) {
        distances[next] = candidateDist;
        cameFrom[next] = current;
        openSet.push(next, candidateDist);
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