import { INTERACTION_MODE } from "../state/appState.js";

export class BoardController {
  constructor({ gridEl, model, renderer, appState }) {
    this.gridEl = gridEl;
    this.model = model;
    this.renderer = renderer;
    this.appState = appState;

    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerUp = this.handlePointerUp.bind(this);
  }

  attach() {
    this.gridEl.addEventListener("pointerdown", this.handlePointerDown);
    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pointerup", this.handlePointerUp);
    window.addEventListener("pointercancel", this.handlePointerUp);
  }

  detach() {
    this.gridEl.removeEventListener("pointerdown", this.handlePointerDown);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerup", this.handlePointerUp);
    window.removeEventListener("pointercancel", this.handlePointerUp);
  }

  getCoordFromEvent(event) {
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const cell = target?.closest?.(".cell");
    if (!cell || !this.gridEl.contains(cell)) return null;

    const row = Number(cell.dataset.row);
    const col = Number(cell.dataset.col);
    if (Number.isNaN(row) || Number.isNaN(col)) return null;

    return { row, col };
  }

  applyWallDraw(row, col) {
    if (this.model.setWall(row, col, true)) {
      this.renderer.syncCell(row, col);
    }
  }

  applyWallErase(row, col) {
    if (this.model.setWall(row, col, false)) {
      this.renderer.syncCell(row, col);
    }
  }

  handlePointerDown(event) {
    if (event.button !== 0 || this.appState.isLocked()) return;
    const coord = this.getCoordFromEvent(event);
    if (!coord) return;

    event.preventDefault();

    const { row, col } = coord;
    if (this.model.isStart(row, col)) {
      this.appState.setMode(INTERACTION_MODE.DRAGGING_START);
      return;
    }

    if (this.model.isTarget(row, col)) {
      this.appState.setMode(INTERACTION_MODE.DRAGGING_TARGET);
      return;
    }

    if (this.model.isWall(row, col)) {
      this.appState.setMode(INTERACTION_MODE.ERASING_WALL);
      this.applyWallErase(row, col);
    } else {
      this.appState.setMode(INTERACTION_MODE.DRAWING_WALL);
      this.applyWallDraw(row, col);
    }
  }

  handlePointerMove(event) {
    if (this.appState.mode === INTERACTION_MODE.IDLE || this.appState.isLocked()) return;
    const coord = this.getCoordFromEvent(event);
    if (!coord) return;

    const { row, col } = coord;
    if (this.appState.mode === INTERACTION_MODE.DRAGGING_START) {
      if (this.model.setStart(row, col)) {
        this.renderer.syncEndpoints();
      }
    } else if (this.appState.mode === INTERACTION_MODE.DRAGGING_TARGET) {
      if (this.model.setTarget(row, col)) {
        this.renderer.syncEndpoints();
      }
    } else if (this.appState.mode === INTERACTION_MODE.DRAWING_WALL) {
      this.applyWallDraw(row, col);
    } else if (this.appState.mode === INTERACTION_MODE.ERASING_WALL) {
      this.applyWallErase(row, col);
    }
  }

  handlePointerUp() {
    if (this.appState.mode !== INTERACTION_MODE.IDLE && !this.appState.isLocked()) {
      this.appState.setMode(INTERACTION_MODE.IDLE);
    }
  }
}