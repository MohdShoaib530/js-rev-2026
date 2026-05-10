function setUserName(username) {
  this.username = username;
}

function getUserDetails(username, email, password) {
  setUserName.call(this, username);
  this.email = email;
  this.password = password;
}

const userDetails = new getUserDetails("mohd", "mohd12@gmail.com", 44);
console.log(userDetails);
