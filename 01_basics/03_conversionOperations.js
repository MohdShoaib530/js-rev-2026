let number = 99;

console.log(typeof number);
console.log(typeof(number));

let numberInString = "33";
console.log(typeof(numberInString));

let stringToNumber = Number(numberInString)

let nanNumber = "343abc";
console.log(typeof Number(nanNumber));

let scoreNull = null;
console.log(typeof Number(scoreNull));

let undefinedNan = undefined;
console.log(typeof Number(undefinedNan));

let boolenaConert = true;
console.log(typeof Number(boolenaConert));

let isLoggedIn = 0;
let inBoolean = Boolean(isLoggedIn)

let isLoggedInString = "w";
let inBooleanString = Boolean(isLoggedInString)

let isLoggedInArray2 = [];
let isLoggedInArray3 = Boolean(isLoggedInArray2)
console.log(isLoggedInArray3);

let someNumber = 55;
let numberToString = String(typeof someNumber)

/* Operations */
let firstName = "Mohd";
let lastName = "Shoaib";
let fullName = firstName + ' ' + lastName;
console.log(fullName);

/* Increment Operator */

let x = 9;
let y = x++;
console.log(x,y);

let a = 5;
let b = ++a;
console.log(a,b);
