// ============================================
// 1. HOISTING - Variables and Functions
// ============================================

console.log("\n--- 1. HOISTING ---");
console.log(hoistedVar); // undefined (hoisted but not initialized)
// console.log(hoistedLet);  // ReferenceError (Temporal Dead Zone)

var hoistedVar = "I am hoisted";
let hoistedLet = "I am in TDZ";

hoistedFunction(); // Works! Function is fully hoisted

function hoistedFunction() {
  console.log("Function hoisting works!");
}

// ============================================
// 2. SCOPE - Global, Function, Block
// ============================================

console.log("\n--- 2. SCOPE ---");

var globalVar = "Global";

function scopeExample() {
  var functionVar = "Function Scope";

  if (true) {
    let blockVar = "Block Scope";
    const blockConst = "Block Constant";
    console.log(blockVar, blockConst); // Accessible here
  }

  // console.log(blockVar);  // Error! Not accessible
  console.log(functionVar); // Accessible here
}

scopeExample();

// ============================================
// 3. CLOSURE - Function inside Function
// ============================================

console.log("\n--- 3. CLOSURE ---");

function outerFunction(x) {
  let outerVar = "I am outside";

  function innerFunction(y) {
    console.log(`Outer: ${outerVar}, Inner: ${y}, Parameter: ${x}`);
  }

  return innerFunction;
}

const closure = outerFunction(10);
closure(20); // Inner function remembers outerVar and x

// Practical closure example - Counter
function createCounter() {
  let count = 0; // Private variable

  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    },
    getCount: function () {
      return count;
    },
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1

// ============================================
// 4. CALLBACKS - Function as Parameter
// ============================================

console.log("\n--- 4. CALLBACKS ---");

function processData(data, callback) {
  console.log(`Processing: ${data}`);
  callback(data); // Invoke the callback
}

function displayResult(result) {
  console.log(`Result: ${result}`);
}

processData("Hello World", displayResult);

// Callback with multiple operations
function calculator(a, b, operation) {
  return operation(a, b);
}

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

console.log(calculator(5, 3, add)); // 8
console.log(calculator(5, 3, multiply)); // 15

// ============================================
// 5. HIGHER-ORDER FUNCTIONS (HOF)
// ============================================

console.log("\n--- 5. HIGHER-ORDER FUNCTIONS ---");

// HOF returns a function
function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// Array methods (HOF)
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map((n) => n * 2);
const evens = numbers.filter((n) => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log("Doubled:", doubled); // [2, 4, 6, 8, 10]
console.log("Evens:", evens); // [2, 4]
console.log("Sum:", sum); // 15

// ============================================
// 6. CALLBACK HELL (Pyramid of Doom)
// ============================================

console.log("\n--- 6. CALLBACK HELL ---");

function fetchUser(id, callback) {
  setTimeout(() => {
    console.log(`Fetched user ${id}`);
    callback({ id: id, name: "John" });
  }, 1000);
}

function fetchPosts(userId, callback) {
  setTimeout(() => {
    console.log(`Fetched posts for user ${userId}`);
    callback([{ id: 1, title: "Post 1" }]);
  }, 1000);
}

// Callback Hell Example
/*
fetchUser(1, function(user) {
  fetchPosts(user.id, function(posts) {
    console.log('User and posts fetched');
  });
});
*/

// ============================================
// 7. PROMISES - Better than Callbacks
// ============================================

console.log("\n--- 7. PROMISES ---");

function fetchUserPromise(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id: id, name: "Jane" });
      } else {
        reject("Invalid ID");
      }
    }, 1000);
  });
}

fetchUserPromise(1)
  .then((user) => {
    console.log("Promise resolved:", user);
    return user.id;
  })
  .then((userId) => {
    console.log("User ID:", userId);
  })
  .catch((error) => {
    console.error("Promise rejected:", error);
  })
  .finally(() => {
    console.log("Promise settled (resolved or rejected)");
  });

// ============================================
// 8. ASYNC/AWAIT - Modern Approach
// ============================================

console.log("\n--- 8. ASYNC/AWAIT ---");

async function getUserData(id) {
  try {
    console.log("Fetching user...");
    const user = await fetchUserPromise(id);
    console.log("Fetched:", user);
    return user;
  } catch (error) {
    console.error("Error:", error);
  }
}

// Call async function
getUserData(2);

// ============================================
// 9. EVENT LOOP & MICROTASK QUEUE
// ============================================

console.log("\n--- 9. EVENT LOOP ---");

console.log("Start");

setTimeout(() => {
  console.log("setTimeout (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise (Microtask)");
});

console.log("End");

/*
Output order:
Start
End
Promise (Microtask) - Executes first from microtask queue
setTimeout (Macrotask) - Executes after all microtasks
*/

// ============================================
// 10. THIS KEYWORD & BINDING
// ============================================

console.log("\n--- 10. THIS KEYWORD ---");

const person = {
  name: "Alice",
  greet: function () {
    console.log(`Hello, I am ${this.name}`);
  },
  arrowGreet: () => {
    console.log(`Hello, I am ${this.name}`); // 'this' refers to global/undefined
  },
};

person.greet(); // Hello, I am Alice
person.arrowGreet(); // Hello, I am undefined

// Explicit binding
const greet = person.greet;
greet.call({ name: "Bob" }); // Hello, I am Bob
greet.apply({ name: "Charlie" }); // Hello, I am Charlie
const boundGreet = greet.bind({ name: "David" });
boundGreet(); // Hello, I am David

// ============================================
// 11. PROTOTYPES & INHERITANCE
// ============================================

console.log("\n--- 11. PROTOTYPES ---");

function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(`${this.name} makes a sound`);
};

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function () {
  console.log(`${this.name} barks!`);
};

const dog = new Dog("Max", "Golden Retriever");
dog.speak(); // Max makes a sound
dog.bark(); // Max barks!

// ============================================
// 12. ES6 CLASSES
// ============================================

console.log("\n--- 12. ES6 CLASSES ---");

class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }

  drive() {
    console.log(`${this.brand} is driving`);
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    super(brand);
    this.model = model;
  }

  drive() {
    console.log(`${this.brand} ${this.model} is driving fast`);
  }
}

const car = new Car("Toyota", "Camry");
car.drive(); // Toyota Camry is driving fast

// ============================================
// 13. DESTRUCTURING
// ============================================

console.log("\n--- 13. DESTRUCTURING ---");

// Array destructuring
const [a, b, c] = [1, 2, 3];
console.log(a, b, c); // 1 2 3

// Object destructuring
const { name, age } = { name: "Eve", age: 25, city: "NYC" };
console.log(name, age); // Eve 25

// Function parameter destructuring
function printUser({ name, age }) {
  console.log(`${name} is ${age} years old`);
}

printUser({ name: "Frank", age: 30 });

// ============================================
// 14. SPREAD & REST OPERATORS
// ============================================

console.log("\n--- 14. SPREAD & REST ---");

// Spread in arrays
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // [1, 2, 3, 4, 5]

// Rest in function parameters
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// ============================================
// 15. ARRAY METHODS
// ============================================

console.log("\n--- 15. ARRAY METHODS ---");

const items = [1, 2, 3, 4, 5];

console.log(
  "map:",
  items.map((x) => x * 2),
);
console.log(
  "filter:",
  items.filter((x) => x > 2),
);
console.log(
  "find:",
  items.find((x) => x > 3),
);
console.log(
  "some:",
  items.some((x) => x > 4),
);
console.log(
  "every:",
  items.every((x) => x > 0),
);
console.log(
  "reduce:",
  items.reduce((a, b) => a + b),
);

// ============================================
// 16. OBJECT METHODS
// ============================================

console.log("\n--- 16. OBJECT METHODS ---");

const obj = { x: 1, y: 2, z: 3 };

console.log("keys:", Object.keys(obj));
console.log("values:", Object.values(obj));
console.log("entries:", Object.entries(obj));

// ============================================
// 17. ERROR HANDLING
// ============================================

console.log("\n--- 17. ERROR HANDLING ---");

try {
  throw new Error("Something went wrong");
} catch (error) {
  console.log("Caught error:", error.message);
} finally {
  console.log("Cleanup code runs here");
}

// ============================================
// SUMMARY
// ============================================

console.log("\n--- EXECUTION COMPLETE ---");
console.log("Check console for all outputs above");
