// reduce

const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const add = arr.reduce((acc, curr) => {
  console.log(acc, curr);
  return acc + curr;
}, 0);

const courses = [
  {
    name: "js",
    price: 333,
  },
  {
    name: "py",
    price: 3383,
  },
  {
    name: "html",
    price: 3339,
  },
];

const totalCartSize = courses.reduce((acc, curr) => acc + curr.price, 0);
totalCartSize;

const arrs = [
  [1, 2],
  [3, 4],
];

const flat = arrs.reduce((acc, curr) => {
  return acc.concat(curr);
}, []);

console.log(flat);

const users = [
  { name: "Ali", age: 20 },
  { name: "Shoaib", age: 24 },
  { name: "sakib", age: 24 },
];

const grouped = users.reduce((acc, user) => {
  acc[user.age] = acc[user.age] || [];
  acc[user.age].push(user);
  return acc;
}, {});
grouped;
