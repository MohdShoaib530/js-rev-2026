const myDate = new Date();
myDate.toDateString();
myDate.toISOString();
myDate.toLocaleDateString();
myDate.toLocaleString();
myDate.toTimeString();
myDate.toString();
myDate.getFullYear();

const setDate = new Date(2025, 5, 23);
setDate.toDateString();

let myCreatedDate = new Date("03-04-2026");
myCreatedDate.toLocaleString();

let myTimeStamps = new Date();
const realTime = myTimeStamps.getTime();
const createdDateTime = myCreatedDate.getTime();

const timeDifference = realTime - createdDateTime;
const differenceBetween = new Date(timeDifference);
differenceBetween.toLocaleString();

console.log(
  myTimeStamps.toLocaleString("en-IN", {
    day: "numeric",
    weekday: "long",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
  }),
);
