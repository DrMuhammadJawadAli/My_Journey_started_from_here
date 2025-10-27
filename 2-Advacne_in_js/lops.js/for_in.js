const myObject = {
    js : "javascript", 
    cpp : "c++", 
    rb : "ruby"
}

// for (const key in myObject) {
//      console.log(`${key} shortcut is for ${myObject[key]}`);
// }

const myArray = [ "javascript", 
    "c++", 
    "ruby"
]
for (const key in myArray) {// this one is not specialy for the array its for the objects.
    console.log(`${key} shortcut is for ${myArray[key]}`)
}



