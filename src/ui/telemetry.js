export class TelemetryController {
  constructor({ visitedEl, pathEl, timeEl }) {
    this.visitedEl = visitedEl;
    this.pathEl = pathEl;
    this.timeEl = timeEl;
  }

  reset() {
    this.visitedEl.textContent = "0";
    this.pathEl.textContent = "0";
    this.timeEl.textContent = "0.00 ms";
  }

  setComputeTime(durationMs) {
    this.timeEl.textContent = `${durationMs.toFixed(2)} ms`;
  }

  setVisitedCount(count) {
    this.visitedEl.textContent = String(count);
  }

  setPathLength(length) {
    this.pathEl.textContent = String(length);
  }
}