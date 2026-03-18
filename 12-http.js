const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.end('Welcome to my homepage')
  }
  else if (req.url === '/about') {
    res.end('our short history');
  }
  else {
    res.end(`
      <h1>OOPS!</h1>
      <h1>not found!</h1>
      <a href="/">back home</a>
    `);
  }
})

server.listen(5000);