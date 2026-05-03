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

// forEach method doesn't return anything
const listUser = userList.forEach((val) => {
  console.log(val);
  return val;
});
console.log(listUser);

// filter
const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const filteredValues = myNums.filter((val) => val % 2 === 0);
filteredValues;

const numsArray = [];
const newNums = myNums.forEach((val) => {
  if (val > 4) {
    numsArray.push(val);
  }
});
numsArray;

const books = [
  { title: "Book One", genre: "Fiction", publish: 1981, edition: 2004 },
  { title: "Book Two", genre: "Non-Fiction", publish: 1992, edition: 2008 },
  { title: "Book Three", genre: "History", publish: 1999, edition: 2007 },
  { title: "Book Four", genre: "Non-Fiction", publish: 1989, edition: 2010 },
  { title: "Book Five", genre: "Science", publish: 2009, edition: 2014 },
  { title: "Book Six", genre: "Fiction", publish: 1987, edition: 2010 },
  { title: "Book Seven", genre: "History", publish: 1986, edition: 1996 },
  { title: "Book Eight", genre: "Science", publish: 2012, edition: 2016 },
  { title: "Book Nine", genre: "Fiction", publish: 2005, edition: 2011 },
  { title: "Book Ten", genre: "Non-Fiction", publish: 2018, edition: 2020 },
];
let userBooks = books.filter((bk) => bk.genre === "History");
// console.log(userBooks);
const afterTwo = books.filter(
  (bk) => bk.edition >= 2000 && bk.genre === "History",
);
console.log("after2", afterTwo);
