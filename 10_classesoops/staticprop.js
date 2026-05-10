class User {
  constructor(username) {
    this.username = username;
  }
  logMe() {
    console.log(`username: ${this.username}`);
  }
  static createId() {
    return `123`;
  }
}

const userOne = new User("mohd");
// userOne.createId();

class Teacher extends User {
  constructor(username, email) {
    super(username);
    this.email = email;
  }
}

const teacherOne = new Teacher("shoaib", "shoaib2@gmail.com");
teacherOne.username;
teacherOne.email;
teacherOne.logMe();
// teacherOne.createId();

function Users(username) {
  this.username = username;
}

Users.prototype.logMe = function () {
  console.log(this.username);
};

Users.createId = function () {
  return "123";
};
User.createId();
const userTwo = new Users("mohd");
userTwo.logMe();
// userTwo.createId();
