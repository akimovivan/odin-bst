import { Tree } from "./bst.js";
const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];

let tree = new Tree(arr);

Tree.prettyPrint(tree.root);

tree.insert(1337);
Tree.prettyPrint(tree.root);
tree.insert(5);
Tree.prettyPrint(tree.root);
