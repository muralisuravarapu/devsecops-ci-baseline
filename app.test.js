const test = require('node:test');
const assert = require('node:assert/strict');
const status = require('./app');
test('Application reports OK', () => {
  assert.equal(status(), 'OK');
});
