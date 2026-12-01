export class MinHeap {
  constructor() {
    this.nodes = [];
    this.priorities = [];
  }

  get size() {
    return this.nodes.length;
  }

  push(node, priority) {
    const idx = this.nodes.length;
    this.nodes.push(node);
    this.priorities.push(priority);
    this.bubbleUp(idx);
  }

  pop() {
    const size = this.nodes.length;
    if (size === 0) return null;

    const topNode = this.nodes[0];
    const lastNode = this.nodes.pop();
    const lastPriority = this.priorities.pop();

    if (size > 1) {
      this.nodes[0] = lastNode;
      this.priorities[0] = lastPriority;
      this.sinkDown(0);
    }

    return topNode;
  }

  bubbleUp(index) {
    const node = this.nodes[index];
    const priority = this.priorities[index];

    while (index > 0) {
      const parentIdx = (index - 1) >> 1;
      if (priority >= this.priorities[parentIdx]) break;

      this.nodes[index] = this.nodes[parentIdx];
      this.priorities[index] = this.priorities[parentIdx];
      index = parentIdx;
    }

    this.nodes[index] = node;
    this.priorities[index] = priority;
  }

  sinkDown(index) {
    const length = this.nodes.length;
    const node = this.nodes[index];
    const priority = this.priorities[index];

    while (true) {
      const leftIdx = (index << 1) + 1;
      const rightIdx = leftIdx + 1;
      let smallestIdx = index;
      let smallestPriority = priority;

      if (leftIdx < length && this.priorities[leftIdx] < smallestPriority) {
        smallestIdx = leftIdx;
        smallestPriority = this.priorities[leftIdx];
      }

      if (rightIdx < length && this.priorities[rightIdx] < smallestPriority) {
        smallestIdx = rightIdx;
      }

      if (smallestIdx === index) break;

      this.nodes[index] = this.nodes[smallestIdx];
      this.priorities[index] = this.priorities[smallestIdx];
      index = smallestIdx;
    }

    this.nodes[index] = node;
    this.priorities[index] = priority;
  }
}