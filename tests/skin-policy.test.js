import test from 'node:test';
import assert from 'node:assert/strict';
import {visibleSkin,ownPieceColor} from '../src/skin-policy.js';
test('a selected skin applies only to the viewer’s own color',()=>{
  assert.equal(visibleSkin('w','blue','w'),'blue');
  assert.equal(visibleSkin('b','blue','w'),'classic');
  assert.equal(visibleSkin('b','blue','b'),'blue');
  assert.equal(visibleSkin('w','blue','b'),'classic');
  assert.equal(visibleSkin('w','blue',null),'classic');
});
test('spectators have no personal side',()=>{
  const game={white:'a',black:'b'};
  assert.equal(ownPieceColor(game,'b'),'b');
  assert.equal(ownPieceColor(game,'a',true),null);
  assert.equal(ownPieceColor(null,null),'w');
});
