<p align="center">
  <img src="docs/media/logo.svg" width="80" alt="Gridtrace logo">
</p>

<h1 align="center">Gridtrace</h1>

<p align="center">
  <b>Watch pathfinding algorithms think, one cell at a time</b><br>
  an interactive grid visualizer for BFS, bidirectional BFS, Dijkstra and A*, in plain HTML, CSS and JavaScript.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge" alt="License MIT"></a>
  <img src="https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES modules">
  <img src="https://img.shields.io/badge/HTML5-CSS3-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5 and CSS3">
  <img src="https://img.shields.io/badge/Dependencies-0-0f172a?style=for-the-badge" alt="Zero dependencies">
  <img src="https://img.shields.io/badge/Build_step-none-475569?style=for-the-badge" alt="No build step">
</p>

<p align="center">
  <a href="#quickstart">Quickstart</a> ·
  <a href="#features">Features</a> ·
  <a href="#algorithms">Algorithms</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#project-layout">Layout</a> ·
  <a href="#license">License</a>
</p>

<p align="center">
  <img src="docs/media/demo.gif" width="880" alt="Gridtrace running A* on a recursive division maze">
</p>

Gridtrace is a static web app with no dependencies and no build step. Draw walls, drag the start and
target nodes, pick an algorithm and press **Visualize**. The search is computed first, then replayed
cell by cell so you can see exactly what it explored before it found the shortest path.

## Features

### Draw, erase, drag

Click and drag to paint walls, click and drag on a wall to erase it. The start and target nodes can be
moved anywhere. Once a search has run, moving an endpoint recomputes the path instantly.

![Wall drawing](docs/screenshots/draw-walls.png)

### Four solvers, one interface

Switch between BFS, Bidirectional BFS, Dijkstra and A* from the dropdown and compare how many cells each
one needs to visit on the same board.

![Algorithm comparison](docs/screenshots/algorithms.png)

### Mazes

Generate a random wall scatter (25% density) or a structured labyrinth with recursive division.

![Maze presets](docs/screenshots/mazes.png)

### Live telemetry

Visited nodes, path length and compute time (ms) update while the search plays. The status badge shows
when the target is unreachable.

![Telemetry bar](docs/screenshots/telemetry.png)

<details>
<summary>More views</summary>

![Unreachable target](docs/screenshots/unreachable.png)
![Speed and legend](docs/screenshots/legend-speed.png)

</details>

## Algorithms

| Algorithm | Guarantees shortest path | Notes |
| :--- | :---: | :--- |
| Breadth-First Search | Yes | Explores in expanding rings from the start |
| Bidirectional BFS | Yes | Searches from both ends and stops when the frontiers meet |
| Dijkstra | Yes | Binary min-heap priority queue, uniform edge cost |
| A* | Yes | Manhattan distance heuristic with a small tie-breaker, usually visits far fewer cells |

Movement is 4-directional on a 25 x 50 grid.

## Quickstart

No install. The app uses ES modules, so serve the folder over HTTP instead of opening the file directly:

```sh
git clone https://github.com/0xBrdn/Gridtrace.git
cd Gridtrace
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Any static server works (`npx serve`, VS Code Live Server, and so on).

## Controls

| Action | Mouse | Keyboard |
| :--- | :--- | :--- |
| Draw walls | Click and drag on an empty cell | |
| Erase walls | Click and drag on a wall | |
| Move start or target | Drag the node | |
| Run the search | **Visualize** | `Space` |
| Clear the path, keep walls | **Clear Path** | `C` |
| Wipe the whole board | **Reset Board** | `R` |

Speed (Slow, Normal, Fast), algorithm and maze preset are set from the top bar. Controls are locked
while a search is playing.

## Project layout

| Path | Contents |
| :--- | :--- |
| `index.html`, `styles.css` | Page structure, dark theme, node animations |
| `src/main.js` | Wiring between controls, model, solvers and renderer |
| `src/grid/` | Grid model, DOM renderer, constants, responsive cell sizing |
| `src/algorithms/` | BFS, bidirectional BFS, Dijkstra, A*, min-heap, graph helpers |
| `src/mazes/` | Random scatter and recursive division generators |
| `src/animation/` | Cancellable search playback |
| `src/input/` | Pointer handling for walls and endpoint dragging |
| `src/state/`, `src/ui/` | Interaction state and telemetry display |

## Contributing

Issues and pull requests are welcome. Keep it dependency-free and keep each change small.

## License

Gridtrace is released under the [MIT License](LICENSE).