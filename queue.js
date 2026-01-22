class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

export class Queue {
  #headNode;
  #tailNode;
  #size;
  constructor() {
    this.#headNode = null;
    this.#tailNode = null;
    this.#size = 0;
  }

  append(value) {
    if (!this.#headNode) {
      this.#headNode = new Node(value);
      this.#tailNode = this.#headNode;
      this.#size++;
      return;
    }

    const newNode = new Node(value);
    this.#tailNode.next = newNode;
    this.#tailNode = newNode;
    this.#size++;
  }

  pop() {
    const headNode = this.#headNode;
    this.#headNode = headNode.next;
    this.#size--;

    return headNode.value;
  }
  getSize() {
    return this.#size;
  }
}
