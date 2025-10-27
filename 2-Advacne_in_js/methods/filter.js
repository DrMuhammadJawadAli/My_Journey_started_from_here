const myNum = [1 , 2 ,3 ,4 ,5 , 6 ,7 ,8 ,9,10]
// console.log(myNum);

let newNums = myNum.filter( (num) => {
   return num > 5 // if you open the scopt then you will need to add the return word
})
// console.log(newNums);

const newNumber = [];

myNum.forEach((num) => {
    if (num > 4) { 
        newNumber.push(num)
    }
})
// console.log(newNumber);

const books = [ {
    bname : "history" , title : "new amzing" , published: "2008"
} , 
{
    bname : "history" , title : "the amzing" , published: "2008"
} ,{
    bname : "history" , title : "the amzing" , published: "1998"
}   ]
const ourBook = books.filter((bk) => bk.bname === 'history')// first we declare a variable and then add a filter on it and then a call back function on it and the declare a paramameter like an alias in pl-sql to easily add then the values with adding "." and then check the condtion. and one thing if we open the scope by adding the {} then we need to return it by adding the word "return".

// console.log(ourBook);

const favouriteBook = books.filter((book) => book.bname === "history" && book.title === "the amzing" && book.published >=2000 );


const favouriteBooks = books.filter((book) => { return book.bname === "history" && book.title === "the amzing" && book.published >=2000 });// if you open the scope in call back funciton you must need to add the "return" keyword to return the value.

console.log(favouriteBooks);
