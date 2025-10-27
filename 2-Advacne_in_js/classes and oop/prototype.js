// let myName = 'jawad           '

// console.log(myName.trueLength());

let myHero = ["thor", "iron man", "captin america"];

let heroPower = {
  thor: "hammer",
  ironman: " thier mind",
  captainAmerica: " there willpower",
  spiderMan: " sling",

  getSpiderPower: function () {
    console.log(`spidy power is ${this.spiderMan}`);
  },
};
Object.prototype.jawad = function () {
  console.log(`jawad is present in all objects`);
};
Array.prototype.jawadGi = function () {
  console.log(`jawadgi said hello form the array`);
};
// heroPower.jawad();// and here we gave the method to the object so in that way every datatype can access this method.
// myHero.jawad()
// myHero.jawadGi(); // here is we gave a method to the array

//inheritance

const Teacher = {
  makeVide: true,
};
const TeachingSupport = {
  isAvailabe: false,
};
const TASsupport = {
  makeAssignment: "Js assignment",
  fullTime: true}

  // __proto__: TeachingSupport
  // this one is to share the inhertance of the prototype now we can access it from the other object

// you can do it out side here as well.

// Teacher.__proto__ = User;

// console.log(User);
//modern syntax
// Object.setPrototypeOf(TeachingSupport, Teacher);

let anotherUserName = "chai and code     ";

String.prototype.trueLenght = function () {
  console.log(`${this}`);
  console.log(`true lenght is: ${this.trim().length}`);
};
anotherUserName.trueLenght();
"jawad    jlk".trueLenght();
"iceTea    fd0  ".trueLenght();
