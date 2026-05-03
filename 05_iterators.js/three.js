const greetings = "Hello World!";
for (const greet of greetings) {
  console.log(`greet: ${greet}`);
}

// objects

function MyUser(name, age, sex, city) {
  this.name = name;
  this.age = age;
  this.sex = sex;
  this.city = city;
}

const user1 = new MyUser("mohd", 33, "male", "noida");
console.log(user1);

function Cars(make, model, year, owner) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.owner = owner;
}
const car1 = new Cars("2222", "bs6", 4323, user1);
car1.owner.name;
car1.color = "black";
car1.color;

// map object in js
const map1 = new Map();
map1.set("name", "shoaib");
map1.set(true, "this is also true");
map1.set(77, "this is the best number");
map1;
map1.get("name");
map1.get(true);

for (const [key, value] of map1) {
  console.log(key, value);
}
for (const [key, value] of map1) {
  console.log(value);
}
map1.size;
map1.has("name");
map1.delete("name");
map1.has("name");

// for of loop → loops over values of iterable things
const arr = [2, 3, 5, 5, 8, 89, 9];
for (const num of arr) {
  console.log(num);
}

//for in loop → it loops over keys and used for objects and arrays but for arrays it is not recommended

const user = {
  name: "Mohd Shoaib",
  email: "mohd12@gmail.com",
  age: 23,
};

for (const key in user) {
  console.log(user[key]);
}

const newArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
for (const  of newArr) {
  console.log(key);
}
