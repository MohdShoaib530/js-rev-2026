// const promiseOne = new Promise(function (resolve, reject) {
//   /// your async taks
//   setTimeout(() => {
//     const error = true;
//     if (!error) {
//       console.log("resolved");
//       resolve({ name: "mohd shoaib", email: "mohd@gmil.com" });
//     } else {
//       console.log("not resolved");
//       reject("promise is not resolved");
//     }
//   }, 2000);
// });

// promiseOne
//   .then((value) => {
//     console.log("resolved value", value);
//     return value.name;
//   })
//   .then((value) => {
//     console.log("name", value);
//   })
//   .catch((err) => {
//     console.log("rejected value", err);
//   })
//   .finally(() => {
//     console.log("this will always run");
//   });

// const consumePromise = async function () {
//   try {
//     const res = await promiseOne;
//     console.log("res", res);
//   } catch (error) {
//     console.log("eror", error);
//   }
// };
// consumePromise();

async function getAllUsrs() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("error:", error);
  }
}
// console.log("hi");
// getAllUsrs();
// console.log("hello");

fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
