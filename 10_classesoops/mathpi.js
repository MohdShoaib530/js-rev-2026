// console.log(Object.getOwnPropertyDescriptor(Math, "PI"));
// Object.defineProperty(Math, "PI", {
//   value: 33,
//   writable: true,
//   configurable: true,
// });
// Math.PI;

// const { use } = require("react");

// const user = {
//   name: "mohd",
// };
// Object.getOwnPropertyDescriptor(user, "name");
// Object.defineProperty(user, "name", {
//   writable: false,
//   enumerable: false,
// });

// user.name;
// user.name = "shoaib";
// user;

const user = {
  name: "mohd",
  email: "mohd12@gmail.com",
  password: 2323,
  encryptPassword: function () {
    console.log("password is encrypted");
  },
};

for (let key in user) {
  console.log(key);
  if (typeof user[key] !== "function") {
    console.log(key);
  }
}

for (const [key, val] of Object.entries(user)) {
  console.log(key, val);
}
