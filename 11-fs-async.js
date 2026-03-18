const {readFile, writeFile} = require('fs'); // prende le funzioni, e le salva in variabili con lo stesso nome

console.log('start');
readFile('./content/first.txt', 'utf8', (err, result) => {
  if (err) {
    console.log(err);
    return
  }
  const first = result;
  readFile('./content/second.txt', 'utf8', (err, result) => {
    if (err) {
      console.log(err);
      return
    }
    const second = result;
    writeFile('./content/result-async.txt', `here is the result: ${first}, ${second}`, (err, result) => {
      if (err) {
        console.log(err)
      }
      console.log('done');
    })
  })
})
console.log('next');