function calculateCartValue(...num1) {  /// this is not the spread operator 
    return num1
}
// console.log(calculateCartValue(200 , 300 , 400 , 500 ));

const user = {
    userName : "Muhammad Jawad Ali",
    price : 199
}
function objectHandler (anyObject){// passing the objects
    console.log(`username is ${anyObject.userName} and price is ${anyObject.price}`);
    
}

// objectHandler(user);

const myNewArray = [200 , 400 ,100 , 600]

function returnValue (getArray){ // passing the array
    return getArray[2]
}
console.log(returnValue([299, 400 , 500 , 600 , 700]));
