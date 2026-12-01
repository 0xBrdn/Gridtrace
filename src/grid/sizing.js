import { DEFAULT_ROWS, DEFAULT_COLS } from "./constants.js";

const MIN_CELL_SIZE = 16;
const MAX_CELL_SIZE = 28;

export function updateResponsiveCellSize(
  wrapperEl,
  gridEl,
  rows = DEFAULT_ROWS,
  cols = DEFAULT_COLS
) {
  if (!wrapperEl || !gridEl) return;

  const styles = getComputedStyle(wrapperEl);
  const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
  const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);

  const availableWidth = Math.max(0, wrapperEl.clientWidth - padX);
  const availableHeight = Math.max(0, wrapperEl.clientHeight - padY);

  const fitWidth = Math.floor(availableWidth / cols);
  const fitHeight = Math.floor(availableHeight / rows);
  const optimal = Math.min(fitWidth, fitHeight);
  const clamped = Math.max(MIN_CELL_SIZE, Math.min(MAX_CELL_SIZE, optimal));

  gridEl.style.setProperty("--cell-size", `${clamped}px`);
}