// Q3: JavaScript Usage
// Demonstrating Array operations: push, pop, map

let numbers = [1, 2, 3];

// push() - adds element at the end
numbers.push(4);
console.log("After push:", numbers);

// pop() - removes last element
let removed = numbers.pop();
console.log("Removed element:", removed);
console.log("After pop:", numbers);

// map() - creates a new array by applying a function
let squaredNumbers = numbers.map(num => num * num);
console.log("Mapped array:", squaredNumbers);
