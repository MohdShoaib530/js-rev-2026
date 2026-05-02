// the value of global scope always availble in loal scope

// var c = 20;
let a = 200;
if (true) {
  let a = 3;
  const b = 6;
  var c = 99;
  console.log("inner a", a);
}
// console.log(a);
// console.log(b);
console.log(a);

//function
addOne(5);
function addOne(num) {
  return num + 1;
}

// function expression
addTwo(5);
const addTwo = function (num) {
  return num + 2;
};
