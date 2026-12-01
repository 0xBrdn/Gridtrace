const STATUS_LABELS = Object.freeze({
  ready: "Ready",
  running: "Searching...",
  found: "Path Found",
  unreachable: "No Path",
});

export class TelemetryController {
  constructor({ visitedEl, pathEl, timeEl, statusEl }) {
    this.visitedEl = visitedEl;
    this.pathEl = pathEl;
    this.timeEl = timeEl;
    this.statusEl = statusEl;
  }

  reset() {
    this.visitedEl.textContent = "0";
    this.pathEl.textContent = "0";
    this.timeEl.textContent = "0.00 ms";
    this.setStatus("ready");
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

  setStatus(state) {
    if (!this.statusEl) return;
    this.statusEl.dataset.state = state;
    this.statusEl.textContent = STATUS_LABELS[state] || STATUS_LABELS.ready;
  }
}