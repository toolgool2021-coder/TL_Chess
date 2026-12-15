import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeUsername,imageUrl} from '../src/identity.js';
test('normalizes handles',()=>{
  assert.equal(normalizeUsername(' @Tool_Gool '),'tool_gool');
  for(const value of ['ab','a b','имя','a'.repeat(21)]) assert.throws(()=>normalizeUsername(value));
});
test('only accepts public-format HTTPS image URLs',()=>{
  assert.equal(imageUrl(''),'');
  assert.equal(imageUrl('https://example.com/avatar.png'),'https://example.com/avatar.png');
  for(const value of ['http://example.com/a','javascript:alert(1)','https://user:pass@example.com/a','https://127.0.0.1/a','https://localhost/a','https://example.com:8443/a']) assert.throws(()=>imageUrl(value));
});
