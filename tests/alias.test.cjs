'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

test('aliasFromName gera nomes de link legíveis e seguros', () => {
  process.env.DATABASE_URL = process.env.DATABASE_URL || 'mysql://u:p@127.0.0.1:3306/x';
  const { aliasFromName, ALIAS_PATTERN } = require('../lib/alias-store.cjs');
  assert.equal(aliasFromName('Douglas B.'), 'Douglas-B');
  assert.equal(aliasFromName('  José  da Conceição '), 'Jose-da-Conceicao');
  assert.equal(aliasFromName('日本語'), 'Explorador');
  assert.equal(aliasFromName('<script>alert(1)</script>'), 'script-alert-1-script');
  assert.equal(aliasFromName('x'), 'Explorador');
  for (const name of ['Douglas B.', 'A'.repeat(80), 'Kuro_kawa 2']) assert.match(aliasFromName(name), ALIAS_PATTERN);
});
