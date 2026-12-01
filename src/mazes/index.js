import { generateRandomScatter } from "./randomScatter.js";
import { generateRecursiveDivision } from "./recursiveDivision.js";

const MAZE_GENERATORS = Object.freeze({
  random: (model) => generateRandomScatter(model, 0.25),
  recursive: (model) => generateRecursiveDivision(model),
});

export function applyMazePreset(key, model) {
  const generator = MAZE_GENERATORS[key];
  if (!generator) {
    model.clearWalls();
    return;
  }
  generator(model);
}