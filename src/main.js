import { GridModel } from "./grid/gridModel.js";
import { GridRenderer } from "./grid/gridRenderer.js";
import { updateResponsiveCellSize } from "./grid/sizing.js";

function bootstrap() {
  const wrapper = document.querySelector(".board-wrapper");
  const gridContainer = document.getElementById("grid");
  if (!wrapper || !gridContainer) return;

  const model = new GridModel();
  const renderer = new GridRenderer(gridContainer, model);

  updateResponsiveCellSize(wrapper, gridContainer, model.rows, model.cols);
  renderer.mount();

  window.addEventListener("resize", () => {
    updateResponsiveCellSize(wrapper, gridContainer, model.rows, model.cols);
  });
}

document.addEventListener("DOMContentLoaded", bootstrap);