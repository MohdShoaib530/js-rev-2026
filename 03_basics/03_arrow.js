// console.log(this);

// function chai() {
//   console.log(this);
// }
// chai();

const chai = () => {
  const username = "mohd shoaib";
  console.log(this);
};
// chai();
// () => {} → arrow function

const arrowfun = () => "hello";
console.log(arrowfun());

const numArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const numAdditions = numArray.map((nums) => nums + 2);
