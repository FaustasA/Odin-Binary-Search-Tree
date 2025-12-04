const Node = require('./Node');

class Tree {
    constructor(array){
        this.root = this.buildTree(array);
    }

    buildTree(array){
        if(!array || array.length === 0) return null;

        const sortedArray = [...new Set(array)].sort((a, b) => a - b);

        const build = (arr) => {
            if(arr.length === 0) return null;

            const mid = Math.floor(arr.length / 2);
            const node = new Node(arr[mid]);

            node.left = build(arr.slice(0, mid));
            node.right = build(arr.slice(mid + 1));

            return node;
        };

        return build(sortedArray)

    }

    insert(value, node = this.root){
        if(!node) return new Node(value);

        if(value < node.data){
            node.left = this.insert(value, node.left);
        } else if (value > node.data){
            node.right = this.insert(value, node.right);
        }
        return node;
    }

    deleteItem(value, node = this.root){
        if(!node) return null;

        if(value < node.data){
            node.left = this.deleteItem(value, node.left);
        } else if(value > node.data){
            node.right = this.deleteItem(value, node.right);
        } else {
            if(!node.left) return node.right;
            if(!node.right) return node.left;

            let temp = node.right;
            while(temp.left) temp = temp.left;
            node.data = temp.data;
            node.right = this.deleteItem(temp.data, node.right);
        }

        return node;
    }

    find(value, node = this.root){
        if(!node) return null;

        if(value === node.data) return node;
        if(value < node.data) return this.find(value, node.left);
            return this.find(value, node.right)
    }


    levelOrderForEach(callback) {
        if (!callback) throw new Error('Callback function is required');

        const queue = [];
        if (this.root) queue.push(this.root);

        while (queue.length > 0) {
            const node = queue.shift();
            callback(node);

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    preOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback function is required');
        if (!node) return;

        callback(node);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    inOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback function is required');
        if (!node) return;

        this.inOrderForEach(callback, node.left);
        callback(node);
        this.inOrderForEach(callback, node.right);
    }

    postOrderForEach(callback, node = this.root) {
        if (!callback) throw new Error('Callback function is required');
        if (!node) return;

        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node);
    }

    height(value) {
        const node = this.find(value);
        if (!node) return null;

        const heightRec = (n) => {
            if (!n) return -1;
            return 1 + Math.max(heightRec(n.left), heightRec(n.right));
        };

        return heightRec(node);
    }


    depth(value, node = this.root, currentDepth = 0) {
        if (!node) return null;
        if (node.data === value) return currentDepth;

        const left = this.depth(value, node.left, currentDepth + 1);
        if (left !== null) return left;

        return this.depth(value, node.right, currentDepth + 1);
    }

    isBalanced(node = this.root) {
        const checkBalance = (n) => {
            if (!n) return { balanced: true, height: -1 };

            const left = checkBalance(n.left);
            if (!left.balanced) return { balanced: false, height: 0 };

            const right = checkBalance(n.right);
            if (!right.balanced) return { balanced: false, height: 0 };

            const balanced = Math.abs(left.height - right.height) <= 1;
            const height = 1 + Math.max(left.height, right.height);

            return { balanced, height };
        };

        return checkBalance(node).balanced;
    }   

    rebalance() {
        const values = [];
        this.inOrderForEach(node => values.push(node.data));

        this.root = this.buildTree(values);
    }

}

module.exports = Tree;