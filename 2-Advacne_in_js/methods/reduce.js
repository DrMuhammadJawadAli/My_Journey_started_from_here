const myNum = [1, 2, 3];


const myTotal =  myNum.reduce( (acc , cur) => acc+cur, 90);

// console.log(myTotal);

const shoppingCart = [
    {
        item: "js couce", 
        price: 1200
    },
      {
        item: "pl-sql couce", 
        price: 10000
    },  
    {
        item: "java couce", 
        price: 10000
    },
      {
        item: "cpp couce", 
        price: 13300
    }, 
      {
        item: "Pyton couce", 
        price: 12000
    }
]

let bill = shoppingCart.reduce((acc , item) => acc + item.price, 0);
console.log(bill);




