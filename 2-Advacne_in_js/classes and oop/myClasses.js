// class User {
//   constructor(userName, email, password) {
//     this.userName = userName;
//     this.email = email;
//     this.password = password;
//   }
//   encryptPassword() {
//     return `${this.password}abc`;
//   }
//   changeUserName() {
//     return `${this.userName.toUpperCase()}`;
//   }
// }


// behind the scenes
function User(userName, password, email) {
  this.userName = userName;
  this.email = email;
  this.password = password;
}
User.prototype.encryptPassword = function () {
    return `${this.password}3abc12@#$`
}
User.prototype.changeUserName = function () {
    return `${this.userName.toUpperCase()}`
}


const Tea = new User("Tea", "123", "Tea@gmail.com");
console.log(Tea.encryptPassword());
console.log(Tea.changeUserName());

Tea.