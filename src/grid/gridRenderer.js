import { toIndex } from "./constants.js";

export class GridRenderer {
  constructor(container, model) {
    this.container = container;
    this.model = model;
    this.cellElements = [];
    this.startEl = null;
    this.targetEl = null;
  }

  mount() {
    const { rows, cols } = this.model;
    this.container.innerHTML = "";
    this.container.style.gridTemplateColumns = `repeat(${cols}, var(--cell-size))`;
    this.container.style.gridTemplateRows = `repeat(${rows}, var(--cell-size))`;

    const fragment = document.createDocumentFragment();
    this.cellElements = new Array(rows * cols);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        cell.setAttribute("role", "gridcell");

        const idx = toIndex(r, c, cols);
        this.cellElements[idx] = cell;
        fragment.appendChild(cell);
      }
    }

    this.container.appendChild(fragment);
    this.syncAll();
  }

  getCellElement(row, col) {
    return this.cellElements[toIndex(row, col, this.model.cols)] ?? null;
  }

  syncEndpoints() {
    if (this.startEl) {
      this.startEl.classList.remove("cell-start");
    }
    if (this.targetEl) {
      this.targetEl.classList.remove("cell-target");
    }

    const nextStart = this.getCellElement(this.model.start.row, this.model.start.col);
    const nextTarget = this.getCellElement(this.model.target.row, this.model.target.col);

    if (nextStart) {
      nextStart.classList.remove("cell-wall", "cell-visited", "cell-path");
      nextStart.classList.add("cell-start");
      this.startEl = nextStart;
    }

    if (nextTarget) {
      nextTarget.classList.remove("cell-wall", "cell-visited", "cell-path");
      nextTarget.classList.add("cell-target");
      this.targetEl = nextTarget;
    }
  }

  syncCell(row, col) {
    const el = this.getCellElement(row, col);
    if (!el) return;

    if (this.model.isStart(row, col)) {
      this.syncEndpoints();
      return;
    }

    if (this.model.isTarget(row, col)) {
      this.syncEndpoints();
      return;
    }

    el.classList.toggle("cell-wall", this.model.isWall(row, col));
    if (this.model.isWall(row, col)) {
      el.classList.remove("cell-visited", "cell-path");
    }
  }

  syncAll() {
    const { rows, cols } = this.model;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const el = this.getCellElement(r, c);
        el.className = "cell";
        if (this.model.isWall(r, c)) {
          el.classList.add("cell-wall");
        }
      }
    }
    this.syncEndpoints();
  }

  clearSearchClasses() {
    for (let i = 0; i < this.cellElements.length; i++) {
      this.cellElements[i].classList.remove("cell-visited", "cell-path");
    }
  }
}