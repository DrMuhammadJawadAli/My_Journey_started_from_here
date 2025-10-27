//singleton (object making method)
//Object.create
//object literals (main way to making objects)


const mySum = Symbol("key1");
const jsUser = {
name: "jawad",
age: 18 ,
"full name": "Muhammad Jawad",
location :"mzd",
[mySum]: "key1",  // add square to make it symbol datatype
email : "j@gmail.com",
isLoggedIn : false , 
lastLoginDays : ["Monday" , "saturday"]

} 

// console.log(jsUser.email);
// console.log(jsUser["email"]);
// console.log(jsUser["full name"]);
// console.log(jsUser [mySum]);
// console.log(jsUser);
// Object.freeze(jsUser);// to freeze the object so nobody can change it 
jsUser.email = "jawad@gmail.com";
// console.log(jsUser);

jsUser.greeting = function (){
    console.log("hello js us");
} 
jsUser.greetingTwo = function (){
    console.log(`hello js user ${this.name}`);
} 


console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());




