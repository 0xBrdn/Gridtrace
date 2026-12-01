import { CELL_WALL, toIndex } from "./constants.js";

export class GridRenderer {
  constructor(containerEl, model) {
    this.containerEl = containerEl;
    this.model = model;
    this.cellElements = [];
  }

  mount() {
    const { rows, cols } = this.model;
    this.containerEl.innerHTML = "";
    this.containerEl.style.gridTemplateColumns = `repeat(${cols}, var(--cell-size))`;
    this.containerEl.style.gridTemplateRows = `repeat(${rows}, var(--cell-size))`;

    const total = rows * cols;
    this.cellElements = new Array(total);
    const fragment = document.createDocumentFragment();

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

    this.containerEl.appendChild(fragment);
    this.syncAll();
  }

  getCellElement(row, col) {
    return this.cellElements[toIndex(row, col, this.model.cols)] || null;
  }

  syncCell(row, col) {
    const cell = this.getCellElement(row, col);
    if (!cell) return;

    const isStart = this.model.isStart(row, col);
    const isTarget = this.model.isTarget(row, col);
    const isWall = !isStart && !isTarget && this.model.isWall(row, col);

    cell.classList.toggle("cell-start", isStart);
    cell.classList.toggle("cell-target", isTarget);
    cell.classList.toggle("cell-wall", isWall);

    if (isStart || isTarget || isWall) {
      cell.classList.remove("cell-visited", "cell-path", "cell-instant");
    }
  }

  syncEndpoints() {
    for (let i = 0; i < this.cellElements.length; i++) {
      this.cellElements[i].classList.remove("cell-start", "cell-target");
    }
    this.syncCell(this.model.start.row, this.model.start.col);
    this.syncCell(this.model.target.row, this.model.target.col);
  }

  clearSearchClasses() {
    for (let i = 0; i < this.cellElements.length; i++) {
      this.cellElements[i].classList.remove("cell-visited", "cell-path", "cell-instant");
    }
  }

  syncAll() {
    const { rows, cols, cells } = this.model;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = toIndex(r, c, cols);
        const cell = this.cellElements[idx];
        if (!cell) continue;

        const isStart = this.model.isStart(r, c);
        const isTarget = this.model.isTarget(r, c);
        const isWall = !isStart && !isTarget && cells[idx] === CELL_WALL;

        cell.className = "cell";
        if (isStart) cell.classList.add("cell-start");
        else if (isTarget) cell.classList.add("cell-target");
        else if (isWall) cell.classList.add("cell-wall");
      }
    }
  }
}