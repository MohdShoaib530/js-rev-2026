const balance = 1000;

if (balance < 500) {
  console.log("balance is less than 500");
} else if (balance < 750) {
  console.log("balance is less than 750");
} else if (balance < 900) {
  console.log("balance is less than 900");
} else {
  console.log("balance is greater than or equal to 900");
}

const isUserLoggedIn = true;
const userHasDebitCard = true;
const isLoggedInGoogle = true;
const isLoggedInEmail = false;

if (isUserLoggedIn && userHasDebitCard) {
  console.log("user is eligible to buy course");
}
if (isLoggedInEmail && isLoggedInGoogle) {
  console.log("user is logged in");
}
