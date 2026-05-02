// singleton object
let userData = new Object();

// non-singleton object
let userData2 = {};
userData2.name = "shoaib";
userData2.email = "shoaib@gmail.com";

// destructuring in objects

const course = {
  name: "full stack web develoer",
  price: "189",
  courseInstructor: "Mohd shoaib",
};
const { name: courseName } = course;
console.log(courseName);
