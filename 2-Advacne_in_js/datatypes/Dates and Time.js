// let myDate = new Date()
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toString());
// console.log(myDate.toLocaleTimeString());
// console.log(typeof myDate);

let myCreatedDate = new Date ("2025-09-13")
// let myCreatedDate = new Date ("09-13-2025")
// console.log(myCreatedDate.toString());

let myDate = Date.now()
// console.log(myDate);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

// console.log(dateNew.getMonth());//FOUND THE month
// console.log(dateNew.getHours());
// console.log(dateNew.getDay());
// console.log(dateNew.getMinutes());
let dateNew = new Date();

console.log(dateNew.toLocaleString('default', {
    weekday: "short",
    month : "2-digit",
    day: "numeric",
    
})
)





