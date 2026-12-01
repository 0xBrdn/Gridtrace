export function generateRandomScatter(model, density = 0.25) {
  model.clearWalls();

  for (let r = 0; r < model.rows; r++) {
    for (let c = 0; c < model.cols; c++) {
      if (model.isEndpoint(r, c)) continue;
      if (Math.random() < density) {
        model.setWall(r, c, true);
      }
    }
  }
}