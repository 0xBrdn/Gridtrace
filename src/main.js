import { GridModel } from "./grid/gridModel.js";
import { GridRenderer } from "./grid/gridRenderer.js";
import { updateResponsiveCellSize } from "./grid/sizing.js";
import { AppState, INTERACTION_MODE } from "./state/appState.js";
import { BoardController } from "./input/boardController.js";
import { executeAlgorithm } from "./algorithms/index.js";
import { SearchAnimator } from "./animation/animator.js";

function bootstrap() {
  const wrapper = document.querySelector(".board-wrapper");
  const gridContainer = document.getElementById("grid");
  const algorithmSelect = document.getElementById("algorithm-select");
  const visualizeBtn = document.getElementById("visualize-btn");
  if (!wrapper || !gridContainer || !algorithmSelect || !visualizeBtn) return;

  const appState = new AppState();
  const model = new GridModel();
  const renderer = new GridRenderer(gridContainer, model);
  const animator = new SearchAnimator({ model, renderer, appState });

  updateResponsiveCellSize(wrapper, gridContainer, model.rows, model.cols);
  renderer.mount();

  const boardController = new BoardController({
    gridEl: gridContainer,
    model,
    renderer,
    appState,
    onBoardMutated: () => {
      if (appState.hasSearchResults) {
        renderer.clearSearchClasses();
        appState.hasSearchResults = false;
      }
    },
  });
  boardController.attach();

  visualizeBtn.addEventListener("click", async () => {
    if (appState.isLocked()) return;

    renderer.clearSearchClasses();
    const runId = appState.nextRunId();
    appState.setMode(INTERACTION_MODE.RUNNING);
    visualizeBtn.disabled = true;

    const result = executeAlgorithm(algorithmSelect.value, model.snapshot());
    const completed = await animator.play(result, runId);

    if (completed) {
      appState.hasSearchResults = true;
      appState.setMode(INTERACTION_MODE.IDLE);
      visualizeBtn.disabled = false;
    }
  });

  window.addEventListener("resize", () => {
    updateResponsiveCellSize(wrapper, gridContainer, model.rows, model.cols);
  });
}

document.addEventListener("DOMContentLoaded", bootstrap);