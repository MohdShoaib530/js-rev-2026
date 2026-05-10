const user = {
  name: "Mohd Shoaib",
  loginCount: 22,
  signedIn: true,
  getUserDetails: function () {
    return `Name of this user is ${this.name}`;
  },
};
// console.log("name of the user is:", user);
// user.getUserDetails();

function User(name, email, city) {
  this.name = name;
  this.email = email;
  this.city = city;
  this.greetings = function () {
    console.log(`welcom to user: ${this.name}`);
  };
}

const userOne = new User("mohd", "mohd12@gmail.com", "greater noida");
// userOne;
// const userTwo = new User("shoaib", "shoaib12@gmail.com", "dihwa");
// userTwo;
// userTwo.greetings();
console.log(userOne.constructor);
