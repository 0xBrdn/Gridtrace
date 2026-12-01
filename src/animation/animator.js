import { fromIndex } from "../grid/constants.js";

const SPEED_PROFILES = Object.freeze({
  fast: { visitedBatch: 14, visitedDelayMs: 8, pathDelayMs: 14 },
  normal: { visitedBatch: 5, visitedDelayMs: 14, pathDelayMs: 24 },
  slow: { visitedBatch: 1, visitedDelayMs: 28, pathDelayMs: 42 },
});

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export class SearchAnimator {
  constructor({ model, renderer, appState }) {
    this.model = model;
    this.renderer = renderer;
    this.appState = appState;
    this.speed = "normal";
  }

  setSpeed(speed) {
    if (SPEED_PROFILES[speed]) {
      this.speed = speed;
    }
  }

  async play({ visitedOrder, shortestPath }, runId) {
    const profile = SPEED_PROFILES[this.speed] || SPEED_PROFILES.normal;
    const { cols } = this.model;

    for (let i = 0; i < visitedOrder.length; i += profile.visitedBatch) {
      if (this.appState.runId !== runId) return false;

      const end = Math.min(i + profile.visitedBatch, visitedOrder.length);
      for (let j = i; j < end; j++) {
        const { row, col } = fromIndex(visitedOrder[j], cols);
        if (this.model.isEndpoint(row, col)) continue;

        const cellEl = this.renderer.getCellElement(row, col);
        if (cellEl) {
          cellEl.classList.add("cell-visited");
        }
      }

      await wait(profile.visitedDelayMs);
    }

    if (this.appState.runId !== runId) return false;

    for (let i = 0; i < shortestPath.length; i++) {
      if (this.appState.runId !== runId) return false;

      const { row, col } = fromIndex(shortestPath[i], cols);
      if (this.model.isEndpoint(row, col)) continue;

      const cellEl = this.renderer.getCellElement(row, col);
      if (cellEl) {
        cellEl.classList.remove("cell-visited");
        cellEl.classList.add("cell-path");
      }

      await wait(profile.pathDelayMs);
    }

    return this.appState.runId === runId;
  }
}