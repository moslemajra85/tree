import { Node, Tree } from "./tree.js";

const root = new Node(20);

const first = root.addChild(10);
root.addChild(100);
root.addChild(17);

// add three children to first

first.addChild(2);
first.addChild(-1);
first.addChild(7);

// create a tree
const myTree = new Tree();
myTree.root = root;

myTree.traverseBF((node) => console.log(node.data));
