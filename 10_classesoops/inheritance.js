class User {
  constructor(username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
  }
  logUser() {
    return `User: ${this.username} is loggedIn successfully`;
  }
}

class Teacher extends User {
  constructor(username, email, password, userType) {
    super(username, email, password);
    this.userType = userType;
  }
}
const userOne = new Teacher("mohd", "mohd12@gmail.com", 2323, "teacher");
userOne;
userOne.logUser();
console.log(userOne instanceof Teacher);
console.log(userOne instanceof User);
