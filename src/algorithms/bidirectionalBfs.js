import { toIndex } from "../grid/constants.js";
import { getPassableNeighbors } from "./graphHelpers.js";

function buildBidirectionalPath(cameFromStart, cameFromTarget, startIndex, targetIndex, meetIndex) {
  const pathFromStart = [];
  let current = meetIndex;

  while (current !== -1) {
    pathFromStart.push(current);
    if (current === startIndex) break;
    current = cameFromStart[current];
  }
  pathFromStart.reverse();

  const pathToTarget = [];
  current = cameFromTarget[meetIndex];

  while (current !== -1) {
    pathToTarget.push(current);
    if (current === targetIndex) break;
    current = cameFromTarget[current];
  }

  return pathFromStart.concat(pathToTarget);
}

export function runBidirectionalBfs(snapshot) {
  const startTime = performance.now();
  const { rows, cols, start, target } = snapshot;
  const totalCells = rows * cols;

  const startIndex = toIndex(start.row, start.col, cols);
  const targetIndex = toIndex(target.row, target.col, cols);

  if (startIndex === targetIndex) {
    return {
      visitedOrder: [startIndex],
      shortestPath: [startIndex],
      durationMs: performance.now() - startTime,
    };
  }

  const visitedStart = new Uint8Array(totalCells);
  const visitedTarget = new Uint8Array(totalCells);
  const cameFromStart = new Int32Array(totalCells).fill(-1);
  const cameFromTarget = new Int32Array(totalCells).fill(-1);
  const visitedOrder = [];

  const queueStart = new Int32Array(totalCells);
  let headStart = 0;
  let tailStart = 0;

  const queueTarget = new Int32Array(totalCells);
  let headTarget = 0;
  let tailTarget = 0;

  visitedStart[startIndex] = 1;
  queueStart[tailStart++] = startIndex;

  visitedTarget[targetIndex] = 1;
  queueTarget[tailTarget++] = targetIndex;

  let meetIndex = -1;

  while (headStart < tailStart && headTarget < tailTarget && meetIndex === -1) {
    // Expand smaller frontier first to keep search trees balanced
    const expandStart = tailStart - headStart <= tailTarget - headTarget;

    if (expandStart) {
      const levelEnd = tailStart;
      while (headStart < levelEnd && meetIndex === -1) {
        const current = queueStart[headStart++];
        visitedOrder.push(current);

        if (visitedTarget[current]) {
          meetIndex = current;
          break;
        }

        const neighbors = getPassableNeighbors(snapshot, current);
        for (let i = 0; i < neighbors.length; i++) {
          const next = neighbors[i];
          if (visitedStart[next]) continue;

          visitedStart[next] = 1;
          cameFromStart[next] = current;
          queueStart[tailStart++] = next;

          if (visitedTarget[next]) {
            visitedOrder.push(next);
            meetIndex = next;
            break;
          }
        }
      }
    } else {
      const levelEnd = tailTarget;
      while (headTarget < levelEnd && meetIndex === -1) {
        const current = queueTarget[headTarget++];
        visitedOrder.push(current);

        if (visitedStart[current]) {
          meetIndex = current;
          break;
        }

        const neighbors = getPassableNeighbors(snapshot, current);
        for (let i = 0; i < neighbors.length; i++) {
          const next = neighbors[i];
          if (visitedTarget[next]) continue;

          visitedTarget[next] = 1;
          cameFromTarget[next] = current;
          queueTarget[tailTarget++] = next;

          if (visitedStart[next]) {
            visitedOrder.push(next);
            meetIndex = next;
            break;
          }
        }
      }
    }
  }

  const shortestPath =
    meetIndex !== -1
      ? buildBidirectionalPath(cameFromStart, cameFromTarget, startIndex, targetIndex, meetIndex)
      : [];

  return {
    visitedOrder,
    shortestPath,
    durationMs: performance.now() - startTime,
  };
}