import test from 'node:test';
import assert from 'node:assert/strict';
import {ratingAfter,MODES} from '../src/rating.js';
test('equal players gain and lose 15 at 700',()=>{
  assert.equal(ratingAfter(700,700,1000),715);
  assert.equal(ratingAfter(700,700,0),685);
  assert.equal(ratingAfter(700,700,500),700);
});
test('lower ratings use the larger K factor',()=>assert.equal(ratingAfter(600,600,1000),630));
test('stronger opponents give more points',()=>assert.ok(ratingAfter(900,1100,1000)>ratingAfter(900,700,1000)));
test('rating is bounded',()=>assert.equal(ratingAfter(0,4000,0),0));
test('all time controls have positive base',()=>assert.ok(Object.values(MODES).every(m=>m.base>0)));
