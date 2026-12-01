import { GridModel } from "./grid/gridModel.js";
import { GridRenderer } from "./grid/gridRenderer.js";

function bootstrap() {
  const gridContainer = document.getElementById("grid");
  if (!gridContainer) return;

  const model = new GridModel();
  const renderer = new GridRenderer(gridContainer, model);

  renderer.mount();
}

document.addEventListener("DOMContentLoaded", bootstrap);