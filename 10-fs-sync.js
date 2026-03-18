const {readFileSync, writeFileSync} = require('fs'); // prende le funzioni, e le salva in variabili con lo stesso nome
console.log('start')

const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log(first, second);

writeFileSync('./content/result-sync.txt', `here is the result: ${first}, ${second}`, {flag: 'a'});
console.log('finish');
console.log('next');