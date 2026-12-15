const test = require('node:test');
const assert = require('node:assert/strict');
const { play, replay, result, elo } = require('../engine.cjs');
const game = () => ({ white: 'a', black: 'b', status: 'active', moves: [], san: [],
  remaining: { white: 600000, black: 600000 }, lastMoveAt: 1000 });
test('legal moves, turn and clock', () => {
  const next = play(game(), 'a', { from: 'e2', to: 'e4' }, 2000);
  assert.equal(next.turn, 'b');
  assert.equal(next.remaining.white, 599000);
  assert.throws(() => play(next, 'a', { from: 'd2', to: 'd4' }, 2100));
  assert.throws(() => play(game(), 'a', { from: 'e2', to: 'e5' }, 2000));
});
test('timeout and checkmate', () => {
  assert.equal(play(game(), 'a', {}, 601000).reason, 'timeout');
  const chess = replay([{from:'f2',to:'f3'},{from:'e7',to:'e5'},{from:'g2',to:'g4'},{from:'d8',to:'h4'}]);
  assert.deepEqual(result(chess), { outcome: 'black', reason: 'checkmate' });
});
test('Elo preserves total', () => {
  assert.deepEqual(elo(1200,1200,1), [1216,1184]);
  assert.deepEqual(elo(1200,1200,0.5), [1200,1200]);
});
