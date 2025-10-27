const user = {
    username: "jawad",
    loginCount: 8,
    signedIn: true,
    getUserDetails: function () {
        // console.log("Got user details form database");
        console.log(`here is the user details:\n username of the user : ${this.username}\n
        loging Count of the user:  ${this.loginCount}\n 
        logging details of the user: ${this.signedIn}`);

    }
}

// console.log(user.username);
// console.log(user.getUserDetails());

// const promiseOne = new Promise();
// const date = new Date();// constructor function "new keyword to make the new context "

function User(username, logingCount , isLoggedIn) {
    this.username  = username
    this.loginCount = isLoggedIn
    this.loginCount = isLoggedIn
this.greeting = function () {
    console.log(`Welcome ${this.username}`);
    
}
}
const userOne = new User("hitesh" , "7", 'true');// if we make the new user without the new keyword the result is going to the overwrite. wihtout use
const userTwo = new User("chai and code" , "4" , "false")
console.log(userTwo.greeting());
console.log(userOne.constructor);

