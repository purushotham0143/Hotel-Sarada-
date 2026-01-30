const http = require('http');

const PORT = 808;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  if (req.url === '/welcome' && req.method === 'GET') {
    res.end('Welcome to server\n');
  } else {
    res.end('Hello, Node.js server is running on port 808\n');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
