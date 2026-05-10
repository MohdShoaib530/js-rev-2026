// for loop
const arrayNums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
for (let i = 0; i < arrayNums.length; i++) {
  const element = i;
  console.log("i", element);
}
// console.log(element);

for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    console.log(`for i ${i} the value of j is ${j}`);
  }
}

const myArray = [2, 4, 5];
// console.log(myArray.length);

for (let i = 1; i < 20; i++) {
  if (i == 15) {
    console.log("the value is 5");
    break;
  }
  if (i % 2 == 0) {
    continue;
  }
  console.log(`for i - ${i} `);
}

const height = parseInt("1");
console.log("height", height);
