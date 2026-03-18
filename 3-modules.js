/*const  amount = 9;

if (amount < 10) {
  console.log('small num');
} else {
  console.log('large num')
};
console.log('first node app');

// non esiste window in node, ci sono le global.

console.log(__filename);*/
/*setInterval(() => {
  console.log('hello');
}, 1000);*/


// moduli

const names = require('./4-names');
const sayHi = require('./5-utils.js');
const genericData = require('./6-alternative-export.js')
require('./7-lesson7.js');

sayHi('susan')
sayHi(names.john);
sayHi(names.peter);