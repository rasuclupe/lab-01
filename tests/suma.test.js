const test = require('node:test');
const assert = require('node:assert');
const { suma, resta } = require('../src/index.js');

test('suma dos numeros', () => {
  assert.strictEqual(suma(2, 3), 5);
});
test('resta dos numeros', () => {
  assert.strictEqual(resta(5, 2), 3);
});
