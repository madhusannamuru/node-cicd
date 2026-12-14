const http = require('http');
const VERSION = '1';

function handler(req, res) {
  if (req.url === '/health') return res.end('OK');
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<h1>My Node App - Version ${VERSION}</h1>`);
}

if (require.main === module) http.createServer(handler).listen(3000);
module.exports = handler;
