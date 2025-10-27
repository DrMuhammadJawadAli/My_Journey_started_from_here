// immedatily function invoked experssion.

// () one is for the statment and the othe one is for execution()

(function chai() {// named iffie
    console.log("Db Is Connected");
    
})();

((names) => { // without name iffie
    console.log(`DB CONNECTED TWO ${names}`);
    
})("Jawad shab");
