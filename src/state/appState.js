export const INTERACTION_MODE = Object.freeze({
  IDLE: "IDLE",
  DRAWING_WALL: "DRAWING_WALL",
  ERASING_WALL: "ERASING_WALL",
  DRAGGING_START: "DRAGGING_START",
  DRAGGING_TARGET: "DRAGGING_TARGET",
  RUNNING: "RUNNING",
});

export class AppState {
  constructor() {
    this.mode = INTERACTION_MODE.IDLE;
    this.runId = 0;
    this.hasSearchResults = false;
  }

  isLocked() {
    return this.mode === INTERACTION_MODE.RUNNING;
  }

  setMode(nextMode) {
    this.mode = nextMode;
  }

  nextRunId() {
    this.runId += 1;
    return this.runId;
  }

  cancelRun() {
    this.runId += 1;
    if (this.mode === INTERACTION_MODE.RUNNING) {
      this.mode = INTERACTION_MODE.IDLE;
    }
  }
}