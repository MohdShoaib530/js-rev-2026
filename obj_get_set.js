const User = {
  _email: "mohd12@#",
  _password: "mohdshoaib34",

  get email() {
    return this._email;
  },
  set email(val) {
    this._email = val.toUpperCase();
  },
};

// console.log(User.email);
// console.log(User);
const userTwo = Object.create(User);
// console.log("users", userTwo);
// // userTwo.email = "hello12";
// console.log(userTwo.email);

console.log(Object.getPrototypeOf(userTwo));
