let score = 500;
let len = new Number(score);

const newScore = new Number(500.342);
console.log(newScore.toString().length);
console.log(newScore.toFixed(2));

const otherValue = 500.39;
console.log(otherValue.toPrecision(1));

const locale = 50000;
console.log(locale.toLocaleString("en-IN"));

console.log(Math.PI);
console.log(Math.SQRT2);
console.log(Math.E);

console.log(Math.round(3.9));
console.log(Math.floor(4.9));
console.log(Math.random());
console.log(Math.ceil(4.2));
Math.trunc(5.8);
Math.max(1, 5, 9);
Math.min(2, 7, 8, 9);

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
Math.max(...nums);

const randNum = Math.random() * 10 + 1;
console.log(randNum);

const min = 44;
const max = 37;
Math.floor(Math.random() * (max - min + 1)) + min;

const totalVideos = 55;
const videosPerPage = 3;
const totalPages = Math.ceil(totalVideos / videosPerPage);

/* random background color */
