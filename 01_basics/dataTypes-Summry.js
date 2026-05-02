// Primitive Data Types or Value types, in this data type you will not get a reference a of the memory but you will get a
// String

const id = Symbol("123");
console.log(typeof id);
const anotherId = Symbol("123");
console.log(id, anotherId);

// Non Primitive Data Types or Reference types

// Arrays
const heros = ["Shaktiman", "Bhaktiman", "Taktiman"];
console.log(typeof heros);
let user = {
  name: "Mohd Shoaib",
  age: 24,
};
console.log(typeof user);

const myFun = function () {
  console.log("Hello World");
  return 3;
};
console.log(typeof myFun);
myFun();

/* memory types - Stack(Primitive data types), Heap(non primitive data types) */
// stack - you will get a copy of the value
// heap- you will get a reference

let userName1 = "mohd";
let userName2 = userName1;
userName2 = "shoaib";
console.log(userName1, userName2);

// here the variables get the reference the heap memory so if you will the one value then the value in heap memory will change as both are referencing the same
let userOne = {
  name: "mohd shoaib",
  upi: "mdjd@okici",
};
let userTwo = userOne;
userTwo.name = "name changed";
console.log(userOne.name, userTwo.name);
