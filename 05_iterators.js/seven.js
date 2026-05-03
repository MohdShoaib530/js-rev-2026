const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const addTwo = nums.map((v) => v + 2);
addTwo;

const books = [
  { title: "Book One", genre: "Fiction" },
  { title: "Book Two", genre: "History" },
];

const titles = books.map((book) => book.title);

console.log(titles);

const numsBig = [10, 20, 30, 40, 50, 60, 70, 80, 90];
const newValue = numsBig
  .map((v) => v * 2)
  .map((v) => v + 1)
  .filter((v) => v > 115);
