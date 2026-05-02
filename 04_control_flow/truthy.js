// truthy values → [], TRUE, 1, {}, "0","FALSE"," ",function(){}
// falsy values → false, 0, -0, BigInt 0n, "", null, undefined, NaN

// const userEmail = "mohd@gmail.com";
// if (userEmail) {
//   console.log("we got the useremail");
// } else {
//   console.log("useremail not found");
// }

const userName = {};
if (Object.keys(userName).length > 0) {
  console.log("we got the username");
} else {
  console.log("we did not got the username");
}

// nullish coalescing operator (??) null, undefined
// if the first value is null or undefined then the second value is used for the output

let name = "shoaib";

const value1 = name ?? "Guest";
console.log(value1);

const val2 = undefined;
value2 = null ?? undefined ?? 33;

// terniary operator

const userLoggedIn = false;
const userHasMoney = true;
userLoggedIn
  ? userHasMoney
    ? console.log("user is logged in and uesr has money")
    : console.log("user is logged in but uesr has no money")
  : console.log("user is not logged in ");
