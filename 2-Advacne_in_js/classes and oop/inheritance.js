class User {
  constructor(username) {
    this.username = username;
  }
  logMe() {
    console.log(`USERNAME is ${this.username}`);
  }
}// parent class 
class Teacher extends User {
  constructor(username, email, password) {
    super(username);
    this.email = email;
    this.password = password;
  }
  addCource() {
    console.log(`A new cource was added by ${this.username}`);
  }
}// child class who have the inhertance properties of the parent means ka khandi cheeza haa or apni new bhi haa 
const chai = new Teacher("chai", "chai@teacher.com", "123");make form the child..
const masalaChai = new User("masalaChai"); // make it form the parents.
console.log(masalaChai);

// masalaChai.logMe();
// chai.logMe();
// chai.addCource();

