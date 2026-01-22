import { Tree } from "./bst.js";

function sep() {
  console.log("-------------------------------------------");
}

const arr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];
let tree = new Tree(arr);

console.log(`Is tree balanced: ${tree.isBalanced()}`);

sep();
console.log("level order:");
tree.levelOrderForEach((el) => console.log(el.data));

sep();
console.log("preorder:");
tree.preOrderForEach((el) => console.log(el.data));

sep();
console.log("inorder:");
tree.inOrderForEach((el) => console.log(el.data));

sep();
console.log("postorder:");
tree.postOrderForEach((el) => console.log(el.data));

tree.insert(101);
tree.insert(102);
tree.insert(103);
tree.insert(104);
tree.insert(105);
tree.insert(106);
tree.insert(107);
tree.insert(108);
tree.insert(109);

sep();
Tree.prettyPrint(tree.root);
console.log(`Is tree balanced: ${tree.isBalanced()}`);

console.log("rebalancing tree...");
tree.rebalance();
console.log(`Is tree balanced: ${tree.isBalanced()}`);
Tree.prettyPrint(tree.root);
sep();

sep();
console.log("level order:");
tree.levelOrderForEach((el) => console.log(el.data));

sep();
console.log("preorder:");
tree.preOrderForEach((el) => console.log(el.data));

sep();
console.log("inorder:");
tree.inOrderForEach((el) => console.log(el.data));

sep();
console.log("postorder:");
tree.postOrderForEach((el) => console.log(el.data));
