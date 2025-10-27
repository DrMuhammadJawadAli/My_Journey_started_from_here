// function sayName(name){
//     console.log(`Hello ${name}`);
// }
// sayName('  Muhammad Jawad Ali')

// console.log(); // global function we can use it every browser and the node.js Enviornment.
// there is another globla Objects like the 
// setInterval();
// setTimeout();
// clearTimeout();
// clearInterval();


// window.console.log(); // every function is in the window object // this one is the exist in the browser and we use the other one in system where the node.js is working 
// here we use 

//in every node js file there is the main file of module which is globaly scoped.

// in node every file is module
// console.log(module);

// result of this module is 
// {
//   id: '.',
//   path: 'd:\\coding\\codings start\\Node By Mosh',
//   exports: {},
//   filename: 'd:\\coding\\codings start\\Node By Mosh\\Main.js',
//   loaded: false,
//   children: [],
//   paths: [
//     'd:\\coding\\codings start\\Node By Mosh\\node_modules',
//     'd:\\coding\\codings start\\node_modules',
//     'd:\\coding\\node_modules',
//     'd:\\node_modules'
//   ],
//   [Symbol(kIsMainSymbol)]: true,
//   [Symbol(kIsCachedByESMLoader)]: false,
//   [Symbol(kIsExecuting)]: true
// }

// const log = require("./create_module");
// const logger = require(`./create_module`)
// log('Message')

// to load the or get the access of the variable which we make it ready to export and we

// console.log(logger);
// logger.log( " Hello i am now accessable from the main file ");



// const path = require('Path');
// var PathObj = path.parse(__filename);
// console.log(PathObj);

const os = require('os')


