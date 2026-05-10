// class User {
//   constructor(username, email, password) {
//     this.username = username;
//     this.email = email;
//     this.password = password;
//   }

//   encryptPassword() {
// return `the password is encryptd ${this.password}`;
//   }

//   sayHello() {
//     return `hello ${this.username}`;
//   }
// }

// const userOne = new User("mohd", "mohd12@gmail.com", 232);
// userOne.sayHello();
// userOne.encryptPassword();

function User(username, email, password) {
  this.username = username;
  this.email = email;
  this.password = password;
  this.encryptPassword = function () {
    return `the password is encryptd ${this.password}`;
  };
}

// User.prototype.encryptPassword = function () {
//   return `the password is encryptd ${this.password}`;
// };

const userOne = new User("mohd", "mohd12@gmail.com", 33);
console.log(userOne);
userOne.encryptPassword();
