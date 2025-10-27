const marvel_heros = ['thor','ironman','spiderman']
const dc = ['superman', 'flash', 'batman']

// marvel_heros.push(dc)
// console.log(marvel_heros);
// console.log(marvel_heros[3][2])

const all_heros = marvel_heros.concat(dc);
const all_new_heros = [...all_heros,...dc]
// console.log(all_new_heros);

const phas = [1,2,3,4,[5,5,6, [1,2,3,4]] ,1,2,3,4]
const solve = phas.flat(Infinity);
// console.log(solve);

// console.log(Array.isArray("jawad"));
// console.log(Array.from("JAWAD"));
// console.log(Array.from({names:"jawad"}));/// we need to gave the exact info like you need to make it from the keys or values.

let score = 89;
let score2 = 90;
let score3 = 70;

console.log(Array.of(score , score2 , score3));












