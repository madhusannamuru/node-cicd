const test = require('node:test');
const assert = require('assert');
const http = require('http');
const handler = require('./app');

test('health check returns OK', async (t) => {
  const server = http.createServer(handler).listen(0);
  t.after(() => server.close());
  const res = await fetch(`http://localhost:${server.address().port}/health`);
  assert.strictEqual(await res.text(), 'OK');
});
