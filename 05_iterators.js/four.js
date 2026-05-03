const user = {
  name: "mohd shoaib",
  email: "mohd12@gmail.com",
  city: "delhi",
  age: 24,
};

for (const key in user) {
  if (!Object.hasOwn(user, key)) continue;

  const element = user[key];
  console.log(element);
}

const languages = ["c++", "js", "py", "ruby"];
for (const key in languages) {
  console.log(languages[key]);
}

const map1 = new Map();
map1.set("name", "shoaib");
map1.set(true, "this is also true");
map1.set(77, "this is the best number");

for (const ma in map1) {
  console.log(ma);
}
