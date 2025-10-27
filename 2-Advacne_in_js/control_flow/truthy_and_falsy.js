// falsy values 
// false , 0 , -0 , BigInt 0n, "" , null , undifined , NaN.

// truthy values 
//"0" , "false" , " " , {} , [] , funciton(){}

//****** ternary operators ****//

// const user = true;

// user === true ? console.log("user is logged in") : console.log("user is not Found");

//**  Nullish Coalescing Operator (??): null undefined **//

let val;
// val = 5 ?? 19 ;
// console.log(val);
// val = null ?? undefined;
// val = null ?? 19 ;
// val = undefined ?? 23 ;
// val = true ?? 255;
val = false ?? 255;

console.log(val);


