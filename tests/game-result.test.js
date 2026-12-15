import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { checkedKing, resultFromMoves, resultForPosition } from '../src/game-result.js';

test('check identifies the king and legal responses',()=>{
  const c=new Chess('4k3/8/8/8/8/8/4R3/4K3 b - - 0 1');
  assert.equal(checkedKing(c),'e8');
  assert.ok(c.moves({verbose:true}).every(m=>m.from==='e8'));
  assert.equal(resultForPosition(c),null);
});
test('mate is detected from the shared move history',()=>{
  const c=new Chess();
  for(const san of ['f3','e5','g4','Qh4#']) c.move(san);
  assert.deepEqual(resultFromMoves(c.history({verbose:true})),{outcome:'black',reason:'checkmate'});
  assert.equal(checkedKing(c),'e1');
  assert.equal(c.moves().length,0);
});
test('repetition survives replay',()=>{
  const c=new Chess();
  for(const san of ['Nf3','Nf6','Ng1','Ng8','Nf3','Nf6','Ng1','Ng8']) c.move(san);
  assert.deepEqual(resultFromMoves(c.history({verbose:true})),{outcome:'draw',reason:'draw'});
});
