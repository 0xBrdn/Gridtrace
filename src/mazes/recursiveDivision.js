function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomEven(min, max) {
  const start = min % 2 === 0 ? min : min + 1;
  const end = max % 2 === 0 ? max : max - 1;
  if (start > end) return null;
  const count = (end - start) / 2;
  return start + randomInt(0, count) * 2;
}

function randomOdd(min, max) {
  const start = min % 2 !== 0 ? min : min + 1;
  const end = max % 2 !== 0 ? max : max - 1;
  if (start > end) return null;
  const count = (end - start) / 2;
  return start + randomInt(0, count) * 2;
}

function chooseOrientation(width, height) {
  if (width < height) return "H";
  if (height < width) return "V";
  return Math.random() < 0.5 ? "H" : "V";
}

function divide(model, rowStart, rowEnd, colStart, colEnd) {
  const height = rowEnd - rowStart + 1;
  const width = colEnd - colStart + 1;
  if (height < 3 || width < 3) return;

  const horizontal = chooseOrientation(width, height) === "H";

  if (horizontal) {
    const wallRow = randomEven(rowStart + 1, rowEnd - 1);
    const passageCol = randomOdd(colStart, colEnd);
    if (wallRow === null || passageCol === null) return;

    for (let c = colStart; c <= colEnd; c++) {
      if (c === passageCol) continue;
      model.setWall(wallRow, c, true);
    }

    divide(model, rowStart, wallRow - 1, colStart, colEnd);
    divide(model, wallRow + 1, rowEnd, colStart, colEnd);
  } else {
    const wallCol = randomEven(colStart + 1, colEnd - 1);
    const passageRow = randomOdd(rowStart, rowEnd);
    if (wallCol === null || passageRow === null) return;

    for (let r = rowStart; r <= rowEnd; r++) {
      if (r === passageRow) continue;
      model.setWall(r, wallCol, true);
    }

    divide(model, rowStart, rowEnd, colStart, wallCol - 1);
    divide(model, rowStart, rowEnd, wallCol + 1, colEnd);
  }
}

export function generateRecursiveDivision(model) {
  model.clearWalls();

  const { rows, cols } = model;

  // Build outer perimeter walls
  for (let r = 0; r < rows; r++) {
    model.setWall(r, 0, true);
    model.setWall(r, cols - 1, true);
  }
  for (let c = 0; c < cols; c++) {
    model.setWall(0, c, true);
    model.setWall(rows - 1, c, true);
  }

  divide(model, 1, rows - 2, 1, cols - 2);

  const endpoints = [model.start, model.target];
  const offsets = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  for (const pt of endpoints) {
    const hasOpenNeighbor = offsets.some(
      ([dr, dc]) =>
        pt.row + dr > 0 &&
        pt.row + dr < rows - 1 &&
        pt.col + dc > 0 &&
        pt.col + dc < cols - 1 &&
        !model.isWall(pt.row + dr, pt.col + dc)
    );

    if (!hasOpenNeighbor) {
      for (const [dr, dc] of offsets) {
        const nr = pt.row + dr;
        const nc = pt.col + dc;
        if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1) {
          model.setWall(nr, nc, false);
          break;
        }
      }
    }
  }
}