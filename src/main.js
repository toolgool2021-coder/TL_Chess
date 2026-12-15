import './style.css';
import { Chess } from 'chess.js';
import { createChessClient } from './chess-client.js';
import { firebaseConfig } from './firebase-config.js';
import { pieceImage, pieceUrl } from './pieces.js';

const client = createChessClient(firebaseConfig);
const $ = id => document.getElementById(id);
let user, game, gameId, stopGame, selected, analytics, analyticsModule;
let blackSkin = localStorage.getItem('tl-chess-black-skin') === 'classic' ? 'classic' : 'blue';
$('piece-skin').value = blackSkin;
function previewSkin() {
  const img = $('skin-preview');
  img.src = pieceUrl('n', blackSkin === 'blue' ? 'blue' : 'default');
  img.classList.toggle('classic-black', blackSkin === 'classic');
}
$('piece-skin').onchange = () => {
  blackSkin = $('piece-skin').value;
  localStorage.setItem('tl-chess-black-skin', blackSkin);
  previewSkin();
  render();
};
previewSkin();
function message(s) { $('status').textContent = s; }
function error(e) { message(e?.message || 'Ошибка подключения'); }
async function run(fn) { try { await fn(); } catch(e) { error(e); } }
function event(name) { if (analytics && analyticsModule) analyticsModule.logEvent(analytics, name); }
function position() { return game ? new Chess(game.fen) : new Chess(); }
function render() {
  const chess = position(), board = $('board');
  board.replaceChildren();
  const flipped = game?.black === user?.uid;
  const files = flipped ? 'hgfedcba' : 'abcdefgh';
  const ranks = flipped ? '12345678' : '87654321';
  const myTurn = game?.status === 'active' && game[chess.turn() === 'w' ? 'white' : 'black'] === user?.uid;
  const targets = selected && myTurn ? chess.moves({ square:selected, verbose:true }).map(m => m.to) : [];
  for (const rank of ranks) for (const file of files) {
    const sq = file + rank, piece = chess.get(sq);
    const btn = document.createElement('button');
    const dark = ('abcdefgh'.indexOf(file) + Number(rank)) % 2 === 1;
    btn.className = 'square ' + (dark ? 'dark' : 'light') + (sq === selected ? ' selected' : '') + (targets.includes(sq) ? ' target' : '');
    btn.setAttribute('aria-label', sq + (piece ? ' ' + piece.type : ''));
    if (piece) btn.append(pieceImage(piece, blackSkin));
    btn.onclick = () => run(async () => {
      if (!myTurn) return;
      if (selected && targets.includes(sq)) {
        const candidates = chess.moves({ square:selected, verbose:true }).filter(m => m.to === sq);
        let promotion;
        if (candidates.some(m => m.promotion)) {
          promotion = window.prompt('Превращение: q, r, b или n', 'q')?.toLowerCase();
          if (!['q','r','b','n'].includes(promotion)) return;
        }
        const move = { from:selected, to:sq, ...(promotion ? { promotion } : {}) };
        selected = null;
        await client.request('move', { id:gameId, move });
      } else { selected = piece?.color === chess.turn() ? sq : null; render(); }
    });
    board.append(btn);
  }
  $('resign').disabled = game?.status !== 'active';
  $('game-title').textContent = game ? 'Партия ' + gameId.slice(0, 8) : 'Доска';
  if (game) message(game.status === 'waiting' ? 'Ожидание соперника' : game.status === 'finished'
    ? 'Партия завершена: ' + game.outcome + ' · ' + game.reason : myTurn ? 'Твой ход' : 'Ход соперника');
  updateClock();
}
function updateClock() {
  if (!game) { $('clock').textContent = ''; return; }
  const remaining = { ...game.remaining };
  if (game.status === 'active') {
    const side = game.turn === 'w' ? 'white' : 'black';
    remaining[side] = Math.max(0, remaining[side] - Math.max(0, Date.now() - game.lastMoveAt));
  }
  const fmt = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2,'0'); };
  $('clock').textContent = 'Белые ' + fmt(remaining.white) + ' · Чёрные ' + fmt(remaining.black);
}
setInterval(updateClock, 500);
function watch(id) {
  if (stopGame) stopGame();
  gameId = id; game = null; selected = null;
  $('game-id').value = id;
  stopGame = client.watchGame(id, g => { game = g; selected = null; render(); }, error);
}
async function profile(name) {
  const p = await client.request('profile', name ? { name } : {});
  $('name').value = p.name;
  $('stats').textContent = 'Рейтинг ' + p.rating + ' · партий ' + p.games + ' · побед ' + p.wins + ' · ничьих ' + p.draws;
}
async function create(isPublic) {
  const { id } = await client.request('create', { public:isPublic });
  const url = new URL(location.href); url.search = ''; url.searchParams.set('game', id);
  const a = document.createElement('a'); a.href = url.href; a.textContent = 'Ссылка на партию';
  $('invite').replaceChildren(a, document.createTextNode(' · ' + id));
  watch(id); event('game_created');
}
$('create').onclick = () => run(() => create(false));
$('public').onclick = () => run(() => create(true));
$('join-form').onsubmit = e => { e.preventDefault(); run(async () => {
  const id = $('game-id').value.trim(); await client.request('join', { id }); watch(id); event('game_joined');
}); };
$('profile-form').onsubmit = e => { e.preventDefault(); run(() => profile($('name').value.trim())); };
$('lobby').onclick = () => run(async () => {
  const rooms = await client.request('lobby'); $('rooms').replaceChildren();
  if (!rooms.length) $('rooms').textContent = 'Нет открытых комнат';
  for (const room of rooms) {
    const b = document.createElement('button'); b.textContent = 'Войти ' + room.id.slice(0,8);
    b.onclick = () => run(async () => { await client.request('join', { id:room.id }); watch(room.id); }); $('rooms').append(b);
  }
});
$('resign').onclick = () => run(async () => {
  if (window.confirm('Сдаться?')) await client.request('resign', { id:gameId });
});
setInterval(() => {
  if (game?.status === 'active') {
    const side = game.turn === 'w' ? 'white' : 'black';
    if (Date.now() - game.lastMoveAt >= game.remaining[side])
      client.request('timeout', { id:gameId }).catch(() => {});
  }
}, 5000);
$('analytics').onchange = () => run(async () => {
  const enabled = $('analytics').checked;
  localStorage.setItem('tl-analytics-consent', enabled ? 'yes' : 'no');
  if (enabled) {
    analyticsModule = await import('firebase/analytics');
    if (!await analyticsModule.isSupported()) { message('Аналитика недоступна в браузере'); return; }
    const { getApp } = await import('firebase/app');
    analytics = analyticsModule.getAnalytics(getApp('tl-chess-client'));
    analyticsModule.setAnalyticsCollectionEnabled(analytics, true);
  } else if (analytics) analyticsModule.setAnalyticsCollectionEnabled(analytics, false);
});
render();
run(async () => {
  user = await client.signIn(); $('connection').textContent = 'Подключено';
  await profile();
  client.watchLeaderboard(rows => {
    $('leaders').replaceChildren(...rows.map(p => { const li = document.createElement('li'); li.textContent = p.name + ' · ' + p.rating; return li; }));
  }, error);
  const id = new URL(location.href).searchParams.get('game');
  if (id && /^[a-f0-9]{24}$/.test(id)) $('game-id').value = id;
  if (localStorage.getItem('tl-analytics-consent') === 'yes') { $('analytics').checked = true; $('analytics').onchange(); }
});
