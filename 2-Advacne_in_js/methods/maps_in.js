const myNumber = [1 , 2 , 3 , 4 ,5 ,6 ,7 , 8 , 9 , 10]

const newNums = myNumber.map( (num) => num + 100);
// console.log(newNums);

const absNums = myNumber
              .map( (num) => num * 10 )
              .map( (num) => num * 10)
              .filter( (num)=> num >= 100 );

              console.log(absNums);
              
