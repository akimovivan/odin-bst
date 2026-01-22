import { sort } from "./mergeSort.js";
import { Queue } from "./queue.js";
class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

export class Tree {
  constructor(arr) {
    this.root = this.buildTree(arr);
  }

  buildTree(arr) {
    arr = sort(arr);
    arr = [...new Set(arr)];

    return this.sortedArrayToBST(arr, 0, arr.length - 1);
  }

  sortedArrayToBST(arr, start, end) {
    if (start > end) return null;

    let mid = start + Math.floor((end - start) / 2);
    let root = new Node(arr[mid]);

    // Divide from middle element
    root.left = this.sortedArrayToBST(arr, start, mid - 1);
    root.right = this.sortedArrayToBST(arr, mid + 1, end);

    return root;
  }

  insert(value) {
    this.root = this.#insertRec(this.root, value);
  }

  #insertRec(root, value) {
    if (root === null) return new Node(value);

    if (value < root.data) root.left = this.#insertRec(root.left, value);
    else root.right = this.#insertRec(root.right, value);

    return root;
  }

  deleteItem(value) {
    this.root = Tree.#delNode(this.root, value);
  }

  static #getSuccessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null) {
      curr = curr.left;
    }
    return curr;
  }

  static #delNode(root, x) {
    if (root === null) return root;

    if (root.data > x) root.left = Tree.#delNode(root.left, x);
    else if (root.data < x) root.right = Tree.#delNode(root.right, x);
    else {
      // Node with 0 or 1 child
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;

      // Node with 2 children
      const succ = Tree.#getSuccessor(root);
      root.data = succ.data;
      root.right = Tree.#delNode(root.right, succ.data);
    }
    return root;
  }

  find(value) {
    return Tree.#findRec(this.root, value);
  }

  static #findRec(root, value) {
    if (root === null || root.data === value) {
      return root;
    }

    if (value > root.data) {
      return Tree.#findRec(root.right, value);
    }
    return Tree.#findRec(root.left, value);
  }

  levelOrderForEach(callback) {
    if (!callback) {
      throw new Error("No callback function provided");
    }
    if (this.root === null) {
      return;
    }

    const q = new Queue();
    q.append(this.root);

    while (q.getSize() > 0) {
      const len = q.getSize();
      for (let i = 0; i < len; i++) {
        let node = q.pop();
        callback(node);

        if (node.left) {
          q.append(node.left);
        }

        if (node.right) {
          q.append(node.right);
        }
      }
    }
  }

  levelOrderForEachRec(callback) {
    if (!callback) {
      throw new Error("No callback function provided");
    }
    const res = [];
    Tree.#levelOrderRec(this.root, 0, res);

    const flattened = res.flat(1);
    flattened.forEach(callback);
  }

  static #levelOrderRec(root, level, res) {
    if (!root) return;
    if (res.length <= level) res.push([]);

    res[level].push(root);
    Tree.#levelOrderRec(root.left, level + 1, res);
    Tree.#levelOrderRec(root.right, level + 1, res);
  }

  inOrderForEach(callback) {
    if (!callback) {
      throw new Error("No callback function provided");
    }

    Tree.#inOrderForEach(this.root, callback);
  }

  static #inOrderForEach(root, cb) {
    if (!root) {
      return;
    }

    Tree.#inOrderForEach(root.left, cb);
    cb(root);
    Tree.#inOrderForEach(root.right, cb);
  }

  preOrderForEach(callback) {
    if (!callback) {
      throw new Error("No callback function provided");
    }

    Tree.#preOrderForEach(this.root, callback);
  }

  static #preOrderForEach(root, cb) {
    if (!root) {
      return;
    }

    cb(root);
    Tree.#inOrderForEach(root.left, cb);
    Tree.#inOrderForEach(root.right, cb);
  }

  postOrderForEach(callback) {
    if (!callback) {
      throw new Error("No callback function provided");
    }

    Tree.#postOrderForEach(this.root, callback);
  }

  static #postOrderForEach(root, cb) {
    if (!root) {
      return;
    }

    Tree.#inOrderForEach(root.left, cb);
    Tree.#inOrderForEach(root.right, cb);
    cb(root);
  }

  height(value) {
    const node = this.find(value);
    return Tree.#findHeight(node);
  }

  static #findHeight(node) {
    if (!node) return -1;

    const lefth = Tree.#findHeight(node.left);
    const righth = Tree.#findHeight(node.right);
    if (lefth > righth) return lefth + 1;
    else return righth + 1;
  }

  depth(value) {
    return Tree.#findDepth(this.root, value, 0);
  }

  static #findDepth(root, value, level) {
    if (root === null) {
      return -1;
    }
    if (root.data === value) {
      return level;
    }

    if (value > root.data) {
      return Tree.#findDepth(root.right, value, level + 1);
    }
    return Tree.#findDepth(root.left, value, level + 1);
  }

  isBalanced() {
    return Tree.#isBalancedRec(this.root) > 0;
  }

  rebalance() {
    const res = [];
    Tree.#convertToArray(this.root, res);

    this.root = this.buildTree(res);
  }

  static #isBalancedRec(node) {
    if (!node) return 0;
    const lefth = Tree.#isBalancedRec(node.left);
    if (lefth == -1) return -1;
    const righth = Tree.#isBalancedRec(node.right);
    if (righth == -1) return -1;
    if (Math.abs(lefth - righth) > 1) return -1;
    return Math.max(lefth, righth) + 1;
  }

  static #convertToArray(node, rec) {
    if (!node) return;
    rec.push(node.data);
    Tree.#convertToArray(node.left, rec);
    Tree.#convertToArray(node.right, rec);
  }

  static prettyPrint(node, prefix = "", isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? "│   " : "    "}`,
        false,
      );
    }
    console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
    }
  }
}
