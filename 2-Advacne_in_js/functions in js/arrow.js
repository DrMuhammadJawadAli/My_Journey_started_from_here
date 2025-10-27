const user = {

    userName : "muhammad",
   age : 24, 

   welcomeMessage : function(){
   console.log(`${this.userName} , welcome to website`);
   }

}

// user.welcomeMessage();
// user.userName = "jado";
// user.welcomeMessage();
// console.log(this);

const lasi =  () => { // without the function keywords
    console.log(this);
    
}
// lasi();

// () => {} //this is the arrow function.

const addTwono = (num1 , num2 , num3 = 2) =>{
    return num1 + num2 + num3
 }// explecet return method .if we use brackets we must need to use  "return"

const addTwo = (num1 , num2 , num3 = 2) => num1 + num2 + num3; // impleset return method without the "return" and brackets. here we dont need to add the word "return" in this method
// console.log(addTwo(89 , 89));

const objRetunA = (num1 , num2) => ({userName : "muhammad"}) // we use brackets but under the curle one to print the object 
console.log(objRetunA(89 , 89));



