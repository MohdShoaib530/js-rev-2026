// ways of creating objects

/* using object literals */

const user = {
  name: "Mohd Shoaib",
  email: "mohdshoaib23@gmail.com",
  working: true,
  location: "goa",
  details: function () {
    const userDetails = `Hello my name is ${this.name} and my email is ${this.email}`;
    console.log("userDetails", userDetails);
    return userDetails;
  },
};

// user.name;
// user.details();

const myHonda = {
  color: "green",
  wheels: 4,
  engine: { cylinders: 4, size: 2.2 },
};

// using function constructors
// let's suppose you want to create a constructor function for car

function Car(make, model, year, owner) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.owner = owner;
}

const myCar = new Car("tt industries", "bs-6", 2026);
// console.log("myCar", myCar.year);
// const car = {
//   make: "d",
// };
// console.log(car);

const nisaanCars = new Car("Nisaan Industries", "New Model", 2026);
// const hondaCar = new Car("Honda Industries", "top-model", 2026);
// console.log("cars", nisaanCar, hondaCar);

function Person(name, email, city) {
  this.name = name;
  this.emai = email;
  this.city = city;
}

const personOne = new Person(
  "Mohd Shoaib",
  "mohd23@gmail.com",
  "Greater Noide",
);
const personTwo = new Person(
  "Vidyut",
  "vidyutbijli@gmail.com",
  "Greater Noida",
);
const nisaanCar = new Car("Nisaan Industries", "New Model", 2026, personOne);
const hondaCar = new Car("Honda Industries", "top-model", 2026, personTwo);
nisaanCar.owner.emai;
nisaanCar.owner["name"];
nisaanCar.color = "black";
console.log("nisaan", nisaanCar);

// creating an object using Object.create method

const animalProto = {
  type: "Invertebrates",
  displayType() {
    console.log(this.type);
  },
};
const animal = Object.create(animalProto);
console.log(animal.displayType());

const myObje = {};
const str = "newStrng";
const rand = Math.random();
const anotherObj = {};

myObje.type = "this is  type";
myObje["date created"] = "this created";
myObje[str] = "this is also new string";
myObje[rand] = "this is a random number";
myObje[anotherObj] = "empty object";
console.log("obj", myObje.str);

// function showProps(obj, objName) {
//   let result = "";
//   for (const key in obj) {
//     if (Object.hasOwn(Object, key)) {
//       result = +`${objName}.${key} = ${obj[key]}\n`;
//     }
//   }
//   console.log(result);
// }

function showProps(obj, objName) {
  let result = "";
  Object.keys(obj).forEach((i) => {
    result += `${objName}.${i} = ${obj[i]}\n`;
  });
  return result;
}

showProps(myCar, "myCar");

const newObj = { a: 5, b: 6 };
delete newObj.a;
newObj.a;

Car.prototype.color = "blue";
myCar.color;

const objNew = {
  method1: function () {
    console.log("old way");
    return "old way";
  },
  methodNew() {
    console.log("new way");
    return "new way";
  },
};
objNew.method1();
objNew.methodNew();
Car.prototype.displayCar = function () {
  const result = `${this.year}, ${this.make}, ${this.model}`;
  return result;
};
myCar.displayCar();
nisaanCar.displayCar();
hondaCar.displayCar();

const manager = {
  name: "shoaib",
  age: 28,
  job: "software enginerr",
};
const intern = {
  name: "md",
  age: 23,
  job: "software engineer inter",
};

function sayHi() {
  console.log(`my name is ${this.name}`);
  return `my name is ${this.name}`;
}
manager.sayHi = sayHi;
intern.sayHi = sayHi;
manager.sayHi();
intern.sayHi();

const getSet = {
  a: 5,
  get b() {
    return this.a + 1;
  },
  set c(x) {
    return (this.a = x / 2);
  },
};
getSet;
getSet.a;
getSet.b;
getSet.c = 20;
getSet.a;

const fruit = { name: "apple" };
const anotherFruit = { name: "apple" };
console.log(fruit === anotherFruit);

const anotherFruit = fruit;
console.log(anotherFruit === fruit);
fruit.name = "grape";
console.log(anotherFruit);
