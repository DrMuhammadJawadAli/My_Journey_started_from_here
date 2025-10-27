//stack (Primitive) *** 
// , Heap (Non-Primitive)

let myYoutubeName = "Dr.muhammadJawadAli";
let anotherName = myYoutubeName 
anotherName = 123
myYoutubeName = "newName"

let userOne = {
    name : "Muhammad Jawad Ali",
    email : "Jawad@goggle.com",
    phoneNo : "0318"
}
console.log(userOne);
let userTwo = userOne ;
// console.log(userTwo);

userTwo.email = "new@goggle.com"

// console.log(userTwo);
// console.log(userTwo);
// console.log(userOne);

let ay = 56 ;
console.log(ay);

let ny = ay;
ny = 90;
console.log(ay);
console.log(ny);

// TYPES OF THE DATATYPES

// Primitive

/***Copies of the genuine   ****/
// 7 types: string , Number , Boolean , undfined , symbol, bigInt

// Refernce ( Non primitive )
// Array , Objects , Functions
// . Dynamically Typed

// You don’t declare variable types (like int, string, etc.).

// A variable’s type can change at runtime.
/*************** Differnece **************/ 
// if you change the value in the primitive it will change becuase this one dont have access to the heap and just have a copy and the examples of the primitives are the NUMBER , BOLEAN , NUMBER UNDIFINED AND THE OTHERS BUT NOT THE "ARRAY , OBJECT AND THE FUNCTIONS"
//AND THE NON PRIMITIVE WORK OPPOSITE THE PRIMITIVE THIS ONE HAVE THE ACCESS TO HEAP AND WHEN YOU CHANGE THE VALUE THE MAIN VALUE WILL BE CHANGED.
// PRIMITIVES >   COPY + STACK
// NON PRIMITIVES > HEAP + GENUINE VALUE FROM CORE (HEAP)




