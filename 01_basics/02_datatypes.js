// data types in js 

let name = "Mohd Shoaib"; // string data types
let age = 22; // number data types
let isLoggedIn = true // Boolean data types

//  Primitive data types
// number dataTypes 
//Bigint
// string ""
// Boolean →→ true/false 
 // null → null is a standalone value is a special type and it can be defined as the value is null
 // undefined → it means that the variable has defined but the value has not defined
 // symbol → to find out the uniqueness 

//  objects 
// console.log(typeof "shoaib");
// console.log(typeof null);
// console.log(typeof undefined); 

// primitives are immutable data types
let myName = "Shoaib";
myName[0] = "M";
//console.log(myName); // it will not change the value of myName because it is immutable data type

// objects are mutable data types   
let myObj = {
    name: "Shoaib",
    age: 22
}
myObj.name = "Mohd Shoaib";
//console.log(myObj); // it will change the value of myObj because it is mutable data type

// console.log(typeof []);

let name1 = "Shoaib";
let age1 = 22;
let typeChange = name1 + age1;
// console.log(typeof typeChange);
// console.log(typeof "5"+2);
let typeChange1 = "5"-2;
// console.log(typeof typeChange1);

// console.log(typeof Number("4"));
// console.log(typeof String(2));
// console.log(Boolean(1));

const user = {
    name: "Shoaib",
    address: {
        city: "Lalganj"
    }
}
// console.log(user);
const user2 = {...user}
user2.address.city = "Pratapgarh";
// console.log(user);
// this is happening because spreding creates a new copy but 
// only on top level not on nested objects,nested object will still
// reference the same as spread operator will only creates a shallow copy
// means 1 level only