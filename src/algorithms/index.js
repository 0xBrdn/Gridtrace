import { runBfs } from "./bfs.js";
import { runDijkstra } from "./dijkstra.js";
import { runAStar } from "./astar.js";

const ALGORITHMS = Object.freeze({
  bfs: runBfs,
  dijkstra: runDijkstra,
  astar: runAStar,
});

export function executeAlgorithm(key, snapshot) {
  const solver = ALGORITHMS[key] || runBfs;
  return solver(snapshot);
}