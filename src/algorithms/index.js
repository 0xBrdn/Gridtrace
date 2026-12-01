import { runBfs } from "./bfs.js";
import { runDijkstra } from "./dijkstra.js";
import { runAStar } from "./astar.js";
import { runBidirectionalBfs } from "./bidirectionalBfs.js";

const ALGORITHMS = Object.freeze({
  bfs: runBfs,
  dijkstra: runDijkstra,
  astar: runAStar,
  "bidirectional-bfs": runBidirectionalBfs,
});

export function executeAlgorithm(key, snapshot) {
  const solver = ALGORITHMS[key] || runBfs;
  return solver(snapshot);
}