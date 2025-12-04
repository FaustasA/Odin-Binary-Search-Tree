const Tree = require('./Tree');
const prettyPrint = require('./prettyPrint');

function generateRandomArray(size, max) {
    return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}

const array = generateRandomArray(15, 100);
const tree = new Tree(array);

console.log('\n=== Initial Tree ===');
prettyPrint(tree.root);

console.log('\nIs tree balanced?', tree.isBalanced());

console.log('\n=== Level-order traversal ===');
tree.levelOrderForEach(node => console.log(node.data));

console.log('\n=== Pre-order traversal ===');
tree.preOrderForEach(node => console.log(node.data));

console.log('\n=== In-order traversal ===');
tree.inOrderForEach(node => console.log(node.data));

console.log('\n=== Post-order traversal ===');
tree.postOrderForEach(node => console.log(node.data));

tree.insert(150);
tree.insert(200);
tree.insert(300);
tree.insert(400);
tree.insert(500);

console.log('\nTree after unbalancing:');
prettyPrint(tree.root);
console.log('\nIs tree balanced?', tree.isBalanced());

console.log('\n=== Rebalancing tree ===');
tree.rebalance();

console.log('\nTree after rebalancing:');
prettyPrint(tree.root);
console.log('\nIs tree balanced?', tree.isBalanced());

console.log('\n=== Level-order traversal after rebalance ===');
tree.levelOrderForEach(node => console.log(node.data));

console.log('\n=== Pre-order traversal after rebalance ===');
tree.preOrderForEach(node => console.log(node.data));

console.log('\n=== In-order traversal after rebalance ===');
tree.inOrderForEach(node => console.log(node.data));

console.log('\n=== Post-order traversal after rebalance ===');
tree.postOrderForEach(node => console.log(node.data));