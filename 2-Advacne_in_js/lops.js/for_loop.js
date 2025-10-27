// newArr = [1 , 2, 3 , 5 , 6, 7, 8,10 ,9 , 78 , 89 , 10 ]
// for (let i = 0; i < newArr.length; i++) {
//     const element = newArr[index];
//     console.log(element);
    
// }

// for (let index = 0; index < 10; index++) {
//     const element = index;
//     if (element == 5) {
//         console.log("5 is the best number");
//     }
//     console.log(element);
    
    
// }
// for (let g = 0; g <= 10; g++) {
//     const element = g;
//     console.log(element);
    
// }
// for (let index = 0; index <= 10; index++) {
//     const element = index;
//     if (element === 5) {
//          console.log("5 is the best number");
//      break   
//     }
//     console.log(element);
// }


// *****Nested loops*****/////
// for (let i = 1; i <= 10; i++) {// first loop came here and check the values.
//     console.log(`outer loop value is ${i}`);
//     for (let j = 1; j <= 10; j++) {
         
//         console.log(i + "*" + j +  ' = ' + i*j );// then came here and multiple with that no which print first and then multiple with that
         
//     }    
// }

// let myArray = ["flash" , "batman", "superman"]
// for (let index = 0; index < myArray.length; index++) {
//     const element = myArray[index];
//     console.log(element);   
// }
let myArray = ["flash", "batman", "superman"];
// console.log(myArray.length);
// for (let index = 0; index < myArray.length; index++) {
//     const element = myArray[index];
//     console.log(element);
    
    
// }
// for (let index = 0; index <= 30 ; index++) {
//     const element = index;
//     if (element === 5) {
//         console.log("DETECTED 5"); 
//         break   // THIS IS GOING TO BREAK ON THE 5
//     }
//    console.log(element);
    
    
// }

for (let index = 1; index <= 30 ; index++) {
    const element = index;
    if (element === 5) {
        console.log("5 is detected"); 
        
        continue   // THIS IS GOING TO SKIP ON THE 5 AND GOING ON WITHOUT THE 5
    }
   console.log(`Value of index is ${index}`);
    
    
}
