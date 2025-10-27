// const tinderUser = new Object() //singleton object

const tinderUser = {};
// console.log(tinderUser);

tinderUser.name = "JAZZY"
tinderUser.id = "123abx"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const newUser = {
    userinfo: {
        userName : "Muhammad Jawad ali",
        fatherName : "waqar hussain",
    },
    userLocation : "fsd"
}
// console.log(newUser.userinfo.fatherName);

const obj1 = { 1: "a" , 2 : "b"}
const obj2 = { 3: "a" , 4 : "b"}
const obj3 = { 3: "a" , 4 : "b"}
const obj4 = { 3: "a" , 4 : "b"}
const obj5 = Object.assign({}  ,obj1 , obj2 , obj3 , obj4) 
// console.log(obj5);
const obj6 = { ...obj1 , ...obj3};
// console.log(obj6);
// console.log(Object.keys(obj5)) //methods
// console.log(Object.values(obj5)) //methods
//  console.log(Object.entries(obj5)) //methods
const users = {
    courceNam e : "JavaScript", 
    price: 999 , 
    courceInstructor : "Muhammad Jawad Ali"
}

//cource.courceInstructor ...... this is long version.
const {courceInstructor : ins} = users //destucture of the objects.
console.log(ins);




