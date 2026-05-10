const name = "mohd   f";
String.prototype.trueLenght = function () {
  console.log(this);
  console.log(`true lenght is ${this.trim().length}`);
  return `${this}`;
};
name.trueLenght();
"mohd".trueLenght();

const marvelChar = ["Thor", "Hulk", "Iron Man", "Spider Man"];

const user = {
  name: "mohd shoaib",
  email: "mohd23@gmail.com",
  city: "greater noida",
  isUseLoggedIn: function () {
    console.log(`user ${this.name} is loggedIn`);
  },
};

Object.prototype.userPower = function () {
  console.log("Power of the use is hammer");
  return `this is the power of }`;
};
user.userPower();
marvelChar.userPower();

Array.prototype.marvelPower = function () {
  console.log(`this is the power of the marvel heroes`);
  return `this is the power of the marvel heroes`;
};
marvelChar.marvelPower();
// user.marvelPower();

const userOne = {
  name: "shoaib",
};

const userTwo = {
  email: "hello@gmail.com",
};

Object.setPrototypeOf(userOne, userTwo);
userOne.email;
userTwo.name;
