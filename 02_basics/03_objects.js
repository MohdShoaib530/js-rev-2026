// singleton
// Object.create
//object literals

const mySym = Symbol("key1");
const userData = {
  name: "mohd shoaib",
  [mySym]: "my symbol",
  "new name": "md shoaib",
  email: "mohdshaoaib@gmail.com",
  lastLoginDays: ["Monday", "Sunday"],
};

console.log(userData.email);
userData["name"];
userData["new name"];
console.log(userData[mySym]);

userData.email = "shoaib@gmail.com";
// Object.freeze(userData);
// userData.email = "freez@gmail.com";
userData.email;

userData.greetings = function () {
  console.log(this.name);
};
userData.greetings();
