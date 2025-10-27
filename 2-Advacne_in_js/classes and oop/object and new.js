// in end of the every thing is an object and it work on inheratence and take the and the last is null then it came back. 

function multipleby5(num) {
    let value = num*5
    console.log(value);
    return  value
 
}
// multipleby5(90);
// multipleby5.power = 2
// console.log(multipleby5.power);
// console.log(multipleby5(90));
// console.log(multipleby5.prototype);
function createUser(username , score , ) {
    this.username = username;
    this.score = score;

}
createUser.prototype.incremnet = function () {
 this.score++   // this is jis "jis na bulaya ha usi ka pass jao "
}
createUser.prototype.printMe = function () {
console.log(`Price is ${this.score}`);
    
}
const chai = new createUser("chai", 25)
// Here's what happend when the new kewyword is used: 
// the new object is created: The new keyword initiate the creation of a new javascript object.
//new keyword gave you the constractor function. 
// A prototype is linked: The newly created object gets linked to the prototye property of the constructor function. This means that is has access to properties and methods defined on the constructor's prototype.
// The constructor is called. The constructor function is called whit the specified arguments and this is bound to the newly created object. if no explicit return value is specified form the constructor javascript assume this.

const tea = new createUser("tea", 200)


chai.printMe()
