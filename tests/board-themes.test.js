import test from 'node:test';
import assert from 'node:assert/strict';
import { BOARD_THEMES,boardTheme,applyBoardTheme } from '../src/board-themes.js';
test('themes have unique IDs and valid colors',()=>{
  assert.ok(BOARD_THEMES.length>=12);
  assert.equal(new Set(BOARD_THEMES.map(t=>t.id)).size,BOARD_THEMES.length);
  for(const t of BOARD_THEMES) for(const c of [t.light,t.dark]) assert.match(c,/^#[0-9a-f]{6}$/i);
});
test('unknown saved themes fall back to the default',()=>{
  assert.equal(boardTheme('missing').id,'lavender');
  const values={};applyBoardTheme({style:{setProperty:(k,v)=>values[k]=v}},'ocean');
  assert.equal(values['--dark'],boardTheme('ocean').dark);
});
