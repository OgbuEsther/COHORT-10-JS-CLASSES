const {add , subtract} = require("./modules.js"); //cjs

const times = require('./modules.js').default; //cjs

console.log(add(2, 3)); 
console.log(subtract(2, 3)); 
console.log(times(2, 3)); 
