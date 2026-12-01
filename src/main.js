import { GridModel } from "./grid/gridModel.js";
import { GridRenderer } from "./grid/gridRenderer.js";
import { updateResponsiveCellSize } from "./grid/sizing.js";
import { AppState, INTERACTION_MODE } from "./state/appState.js";
import { BoardController } from "./input/boardController.js";
import { executeAlgorithm } from "./algorithms/index.js";
import { SearchAnimator } from "./animation/animator.js";
import { applyMazePreset } from "./mazes/index.js";
import { TelemetryController } from "./ui/telemetry.js";

function bootstrap() {
  const wrapper = document.querySelector(".board-wrapper");
  const gridContainer = document.getElementById("grid");
  const algorithmSelect = document.getElementById("algorithm-select");
  const mazeSelect = document.getElementById("maze-select");
  const speedSelect = document.getElementById("speed-select");
  const visualizeBtn = document.getElementById("visualize-btn");
  const clearPathBtn = document.getElementById("clear-path-btn");
  const resetBoardBtn = document.getElementById("reset-board-btn");
  const visitedEl = document.getElementById("stat-visited");
  const pathEl = document.getElementById("stat-path");
  const timeEl = document.getElementById("stat-time");
  const statusEl = document.getElementById("stat-status");

  if (
    !wrapper ||
    !gridContainer ||
    !algorithmSelect ||
    !mazeSelect ||
    !speedSelect ||
    !visualizeBtn ||
    !clearPathBtn ||
    !resetBoardBtn ||
    !visitedEl ||
    !pathEl ||
    !timeEl ||
    !statusEl
  ) {
    return;
  }

  const appState = new AppState();
  const model = new GridModel();
  const renderer = new GridRenderer(gridContainer, model);
  const telemetry = new TelemetryController({ visitedEl, pathEl, timeEl, statusEl });
  const animator = new SearchAnimator({ model, renderer, appState, telemetry });

  animator.setSpeed(speedSelect.value);
  updateResponsiveCellSize(wrapper, gridContainer, model.rows, model.cols);
  renderer.mount();

  function setControlsLocked(locked) {
    visualizeBtn.disabled = locked;
    algorithmSelect.disabled = locked;
    mazeSelect.disabled = locked;
  }

  function clearSearchState() {
    appState.nextRunId();
    gridContainer.classList.remove("grid-unreachable");
    renderer.clearSearchClasses();
    telemetry.reset();
    appState.hasSearchResults = false;
    appState.setMode(INTERACTION_MODE.IDLE);
    setControlsLocked(false);
  }

  function runInstantSearch() {
    renderer.clearSearchClasses();
    const result = executeAlgorithm(algorithmSelect.value, model.snapshot());
    telemetry.setComputeTime(result.durationMs);
    animator.renderInstant(result);

    const pathFound = result.shortestPath.length > 0;
    telemetry.setStatus(pathFound ? "found" : "unreachable");
    gridContainer.classList.toggle("grid-unreachable", !pathFound);
  }

  async function triggerVisualization() {
    if (appState.isLocked()) return;

    gridContainer.classList.remove("grid-unreachable");
    renderer.clearSearchClasses();
    telemetry.reset();
    telemetry.setStatus("running");

    const runId = appState.nextRunId();
    appState.setMode(INTERACTION_MODE.RUNNING);
    setControlsLocked(true);

    const result = executeAlgorithm(algorithmSelect.value, model.snapshot());
    telemetry.setComputeTime(result.durationMs);

    const completed = await animator.play(result, runId);

    if (completed) {
      const pathFound = result.shortestPath.length > 0;
      telemetry.setStatus(pathFound ? "found" : "unreachable");
      if (!pathFound) {
        gridContainer.classList.add("grid-unreachable");
      }

      appState.hasSearchResults = true;
      appState.setMode(INTERACTION_MODE.IDLE);
      setControlsLocked(false);
    }
  }

  function resetBoard() {
    clearSearchState();
    mazeSelect.value = "";
    model.reset();
    renderer.syncAll();
  }

  const boardController = new BoardController({
    gridEl: gridContainer,
    model,
    renderer,
    appState,
    onBoardMutated: (kind) => {
      if (kind === "wall" && mazeSelect.value !== "") {
        mazeSelect.value = "";
      }

      if (!appState.hasSearchResults) return;

      if (kind === "endpoint") {
        runInstantSearch();
      } else {
        gridContainer.classList.remove("grid-unreachable");
        renderer.clearSearchClasses();
        telemetry.reset();
        appState.hasSearchResults = false;
      }
    },
  });
  boardController.attach();

  speedSelect.addEventListener("change", () => {
    animator.setSpeed(speedSelect.value);
  });

  mazeSelect.addEventListener("change", () => {
    if (appState.isLocked()) return;

    applyMazePreset(mazeSelect.value, model);
    gridContainer.classList.remove("grid-unreachable");
    appState.hasSearchResults = false;
    telemetry.reset();
    renderer.syncAll();
  });

  clearPathBtn.addEventListener("click", clearSearchState);
  resetBoardBtn.addEventListener("click", resetBoard);
  visualizeBtn.addEventListener("click", triggerVisualization);

  window.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (event.code === "Space") {
      event.preventDefault();
      triggerVisualization();
    } else if (event.key === "c" || event.key === "C") {
      clearSearchState();
    } else if (event.key === "r" || event.key === "R") {
      resetBoard();
    }
  });

  window.addEventListener("resize", () => {
    updateResponsiveCellSize(wrapper, gridContainer, model.rows, model.cols);
  });
}

document.addEventListener("DOMContentLoaded", bootstrap);