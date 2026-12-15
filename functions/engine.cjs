const { Chess } = require('chess.js');

function replay(moves) {
  const chess = new Chess();
  for (const move of moves) chess.move(move);
  return chess;
}

function result(chess) {
  if (chess.isCheckmate()) return { outcome: chess.turn() === 'w' ? 'black' : 'white', reason: 'checkmate' };
  if (chess.isStalemate()) return { outcome: 'draw', reason: 'stalemate' };
  if (chess.isThreefoldRepetition()) return { outcome: 'draw', reason: 'repetition' };
  if (chess.isInsufficientMaterial()) return { outcome: 'draw', reason: 'insufficient-material' };
  if (chess.isDraw()) return { outcome: 'draw', reason: 'fifty-move' };
  return null;
}

function play(game, uid, input, now) {
  if (game.status !== 'active') throw new Error('Game is not active');
  const chess = replay(game.moves);
  const side = chess.turn() === 'w' ? 'white' : 'black';
  if (game[side] !== uid) throw new Error('Not your turn');
  const elapsed = Math.max(0, now - game.lastMoveAt);
  if (elapsed >= game.remaining[side]) {
    return { ...game, status: 'finished', outcome: side === 'white' ? 'black' : 'white',
      reason: 'timeout', remaining: { ...game.remaining, [side]: 0 }, finishedAt: now };
  }
  if (!input || !/^[a-h][1-8]$/.test(input.from) || !/^[a-h][1-8]$/.test(input.to) ||
      (input.promotion !== undefined && !/^[qrbn]$/.test(input.promotion))) throw new Error('Invalid move');
  const move = chess.move({ from: input.from, to: input.to, ...(input.promotion ? { promotion: input.promotion } : {}) });
  const record = { from: move.from, to: move.to, ...(move.promotion ? { promotion: move.promotion } : {}) };
  const end = result(chess);
  return { ...game, moves: [...game.moves, record], san: [...game.san, move.san],
    fen: chess.fen(), turn: chess.turn(), lastMoveAt: now,
    remaining: { ...game.remaining, [side]: game.remaining[side] - elapsed },
    ...(end ? { status: 'finished', ...end, finishedAt: now } : {}) };
}

function elo(a, b, score) {
  const delta = Math.round(32 * (score - 1 / (1 + 10 ** ((b - a) / 400))));
  return [a + delta, b - delta];
}
module.exports = { replay, result, play, elo };
