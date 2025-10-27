const url = `http://futurebutton.com/log`;

function log(message){
    //  send an HTTP request
    console.log(message); 
}
// this function and the log is private and the other file like main file dont know about it.


// module.exports.log = log; // this one is the object.

module.exports = log; // here we directly called the function.

// we can export the function and the objects and variables

// to make it public so we can access it from the outer part like the global part 