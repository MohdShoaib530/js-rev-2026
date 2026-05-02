// functions

function addTwoNumbers(a, b) {
  // → parameters
  const addition = a + b;
  console.log(addition);
  return addition;
}

const addedNumbers = addTwoNumbers(3, 5); // → arguments
addedNumbers;

function loginUserMessage(username = "sample") {
  if (!username) {
    console.log(`${username} is not logged in`);
  } else {
    console.log(`${username} just logged in `);
    return;
  }
}
loginUserMessage("mohd");

function calculateCartPrice(val1, val2, ...num1) {
  return val1;
}
calculateCartPrice(23, 535, 464, 757, 8);
