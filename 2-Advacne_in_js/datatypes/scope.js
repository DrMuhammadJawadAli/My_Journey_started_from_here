let a = 10 // scope applied in the {}
const b = 30 // scope applied in the {}
var c = 30 // scope free and not applied on it.
c = 30 // scope free and not applied on it.

//these all variable whom are outside they have global scope 
if (true){
    let a = 78 ;
    const b = 89 ; 
    var c = 90 ; 

    // all variable except the var is block scope
}


// console.log(a);
// console.log(b);
// console.log(c);


function one (){


    const userName = "Muhammad Jawad Ali "
    
    function two(){
        const website = "youtube"
        console.log(userName)
    }
    // console.log(website);
    
    two()
}

one();

if (true){
    const userName = "Muhammad Jawad Ali"
    if(userName === "Muhammad Jawad Ali")
    { const website = " youtube";
        console.log(userName + website);
        
    }
    // console.log(website); // this is outside the block
    
}

// console.log(userName); // this one is th
// e outside the block and



addone(5)// you can call before the function run in alone method *** this is called hoesting and execution
console.log(addone(89));


function addone(num){ //you cna mkae it like the alone without adding it in the 
return num + 1
}


const addTwo = function(num){ // you can make function like this with declare it in the variable.
    return num + 2 
    
}
addTwo(89)//you must need to call funciton after the declartion in varaible method
console.log(addTwo(89));
 


