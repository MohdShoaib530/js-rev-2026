const coding = ["java", "javascript", "python", "c++"];
const newArr = coding.forEach((v) => {
  console.log(v);
});

const newArr1 = coding.forEach(function (v) {
  console.log(v);
});

const printMe = function (val, index, arrayList) {
  console.log(val, index, arrayList);
};
coding.forEach(printMe);

const userList = [
  {
    name: "mohd shoaib",
    email: "user@gmail.com",
  },
  {
    name: "shoaib 22",
    email: "shoaib@gmail.com",
  },
  {
    name: " shoaib2",
    email: "shoiab2@gmail.com",
  },
];

userList.forEach((user) => {
  const { name, email } = user;
  console.log(name, email);
});
