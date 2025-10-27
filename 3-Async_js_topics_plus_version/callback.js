// a call back is function which we pass to anothe function as a an argument here is the example.

function sum(a, b) {
    console.log(a + b);
}
function calculator(a, b, sumfunCall) {
    sumfunCall(a, b);
}
calculator(1, 2, sum); // here is the example where we get the refernce of the perbuild function.

calculator(1, 2, () => {
    console.log(1 + 2);
}); // this is another example we can declare the whole function here as well.


// passing the call back to the another function 

// here is the example of the call back Hell is the nested of the callback and they also call pyarmid of dom 
function getNewData(dataId, data2) {

    
    setTimeout(() => {
        console.log("data", dataId);
        if (data2) {
            data2();
        }
    }, 2000)
}
getNewData(1, () => {
        console.log("getting data2");
    getNewData(2, () => {
            console.log("getting data3");
        getNewData(23, () => {
                console.log("getting data4");
            getNewData(90);
        })
    })
    getNewData(354)
});