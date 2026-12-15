import { Chess } from 'chess.js';

// Replay the moves to retain repetition history as well as the final position.
export function resultFromMoves(moves) {
  const chess = new Chess();
  for (const m of moves) chess.move({from:m.from,to:m.to,...(m.promotion ? {promotion:m.promotion} : {})});
  return resultForPosition(chess);
}
export function resultForPosition(chess) {
  if (chess.isCheckmate()) return {outcome:chess.turn()==='w'?'black':'white',reason:'checkmate'};
  if (chess.isDraw()) return {outcome:'draw',reason:'draw'};
  return null;
}
export function checkedKing(chess) {
  if (!chess.isCheck()) return null;
  return chess.board().flat().find(p=>p && p.type==='k' && p.color===chess.turn())?.square || null;
}
