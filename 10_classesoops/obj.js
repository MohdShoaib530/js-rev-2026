function multiple5(num) {
  return num * 5;
}

multiple5.power = 2;

multiple5(4);
multiple5.power;
multiple5.prototype;

function createUser(username, score) {
  this.username = username;
  this.score = score;
}

createUser.prototype.userDetails = function () {
  console.log("hello");
  return `hello my dear friend ${this.username}`;
};
const userOne = new createUser("mohd", 33);
const userTwo = new createUser("shoaib", 33);
userOne.userDetails();
userTwo.userDetails();
