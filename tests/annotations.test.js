import test from 'node:test';
import assert from 'node:assert/strict';
import {squarePoint,arrowPath,CLASSIFICATIONS} from '../src/annotations.js';
test('board coordinates respect orientation',()=>{
  assert.deepEqual(squarePoint('a8'),{x:50,y:50});
  assert.deepEqual(squarePoint('a8',true),{x:750,y:750});
});
test('knight arrows turn at a right angle',()=>{
  assert.equal((arrowPath('b1','c3').match(/ L /g)||[]).length,2);
  assert.equal((arrowPath('e2','e4').match(/ L /g)||[]).length,1);
  assert.equal(arrowPath('e2','e2'),'');
});
test('classification IDs are unique',()=>assert.equal(new Set(CLASSIFICATIONS.map(x=>x.id)).size,CLASSIFICATIONS.length));
