const accountId = 123;
let accountEmail = "mohdshoaib43@gmail.com";
var accountPassword = "2121";
accountCity = "Jaipur";
let accountState;
// accountId = 4343; not allowed
// prefer not to user war because of issue of block scope and functional scope

console.log('accountId ', accountId);
console.log(accountId, accountEmail, accountPassword,accountCity);
console.log('userData',[accountId, accountEmail, accountPassword,accountCity]);
console.table([accountId, accountEmail, accountPassword,accountCity, accountState]);

