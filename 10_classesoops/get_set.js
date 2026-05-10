class User {
  constructor(username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
  }
  get email() {
    return this._email;
  }
  set email(val) {
    this._email = val.toUpperCase();
  }
  get password() {
    return `${this._password}`;
  }
  set password(val) {
    this._password = val.toUpperCase();
  }
}
const userOne = new User("mohd", "mohd12@gmail.com", "hello12");
console.log(userOne.password);
console.log(userOne);

/* class User {
  #email;
  #password;
  constructor(username, email, password) {
    this.username = username;
    this.#email = email;
    this.#password = password;
  }
  get email() {
    return this.#email.toUpperCase();
  }
  set email(val) {
    this.#email = val;
  }
  get password() {
    return `${this.#password}@#`;
  }
  set password(val) {
    this.#password = val;
  }
}
const userOne = new User("mohd", "mohd12@gmail.com", 2323);
userOne.password;
userOne.email; */
