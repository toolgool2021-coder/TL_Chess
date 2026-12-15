import test from 'node:test';
import assert from 'node:assert/strict';
import {levelFor,earnedXp,unlocked,requiredLevel} from '../src/progression.js';
import {effectId,trailPoints} from '../src/move-effects.js';
test('levels grow with increasing requirements',()=>{
 assert.deepEqual(levelFor(0),{level:1,within:0,needed:100,xp:0});
 assert.equal(levelFor(99).level,1);assert.equal(levelFor(100).level,2);
 assert.equal(levelFor(225).level,3);assert.equal(levelFor(375).level,4);
 assert.equal(levelFor(374).within,149);
});
test('only positive rating gain on wins grants experience',()=>{
 assert.equal(earnedXp(700,715,1000),15);
 assert.equal(earnedXp(700,715,500),0);assert.equal(earnedXp(700,685,0),0);
 assert.equal(earnedXp(700,699,1000),0);
});
test('rewards unlock at the level threshold',()=>{
 assert.equal(requiredLevel('skin:pixel'),3);
 assert.equal(unlocked('skin:pixel',224),false);assert.equal(unlocked('skin:pixel',225),true);
});
test('trail interpolation and fallback',()=>{
 assert.equal(effectId('unknown'),'soft');
 assert.deepEqual(trailPoints({x:0,y:0},{x:30,y:60},2)[0],{x:10,y:20,t:1/3});
});
