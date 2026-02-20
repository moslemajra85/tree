export class Node {
  constructor(data) {
    this.data = data;
    this.children = [];
  }

  addChild(data) {
    const node = new Node(data);
    this.children.push(node);
    return node;
  }

  // removeChild(data) {
  //   // get the index of the node having the data as value
  //   const nodeIndex = findIndex(data, this.children);

  //   // remove node
  //   this.children.splice(nodeIndex, 1);
  // }

  removeChild(data) {
    this.children = this.children.filter((node) => node.data !== data);
  }
}

// helper function
function findIndex(value, array) {
  return array.findIndex((node) => node.data === value);
}

export class Tree {
  constructor() {
    this.root = null;
  }

  traverseBF(fn) {
    const array = [this.root];
    while (array.length) {
      const node = array.shift();
      array.push(...node.children);
      fn(node);
    }
  }
}
