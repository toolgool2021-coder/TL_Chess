import './style.css';
import { Chess } from 'chess.js';
import { createChessClient } from './chess-client.js';
import { pieceImage, pieceUrl } from './pieces.js';

const $ = id => document.getElementById(id);
const client = createChessClient();
let local = new Chess(), user = null, game = null, gameId = null, unsubscribe;
let selected = null, flipped = false, busy = false;
let metricsEnabled = localStorage.getItem('tl-server-metrics') === 'yes';
let lastPosition = '';
let blackSkin = localStorage.getItem('tl-chess-black-skin') === 'classic' ? 'classic' : 'blue';
let currentView = 'play', panelTab = 'overview';
const sideName = c => c === 'w' ? 'Белые' : 'Чёрные';
const online = () => !!game;
const position = () => game ? new Chess(game.fen) : local;
const icon = name => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#i-' + name); svg.append(use); return svg;
};
function notice(text = '') {
  $('notice').textContent = text;
  $('notice').hidden = !text;
}
function friendlyError(e) {
  const code = e?.code || '';
  if (code === 'server/connection') return 'Связь потеряна. Переподключаемся.';
  if (code === 'server/unavailable') return 'Сервер не подключён. Локальная тренировка доступна.';
  if (code.includes('permission-denied')) return 'Нет доступа к партии. Проверь аккаунт и код.';
  if (code.includes('network') || code.includes('unavailable') || code.includes('internal'))
    return 'Сервер недоступен. Проверь подключение.';
  if (code.includes('not-found')) return 'Партия или серверная функция не найдена.';
  if (code.startsWith('server/') && e.message) return e.message;
  if (code.includes('/')) return 'Не удалось подключиться к онлайн сервису. Попробуй позже.';
  return e?.message || 'Не удалось выполнить действие.';
}
function report(e) { notice(friendlyError(e)); }
async function run(fn) {
  try { await fn(); } catch (e) { report(e); }
}
function log(name) { if (metricsEnabled) client.metric(name).catch(() => {}); }
function setView(view, updateHash = true) {
  if (!['play','leaders','profile','settings'].includes(view)) view = 'play';
  const changed = currentView !== view;
  currentView = view;
  if (changed) window.scrollTo(0, 0);
  document.querySelectorAll('.view').forEach(el => { el.hidden = el.id !== view + '-view'; });
  document.querySelectorAll('[data-view]').forEach(el => {
    const active = el.dataset.view === view;
    el.classList.toggle('active', active);
    if (active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
  });
  if (updateHash && location.hash !== '#' + view) history.replaceState(null, '', '#' + view);
}
document.querySelectorAll('[data-view]').forEach(el => el.onclick = () => setView(el.dataset.view));
document.querySelector('.brand').onclick = e => { e.preventDefault(); setView('play'); };
window.addEventListener('hashchange', () => setView(location.hash.slice(1), false));
function setPanel(tab) {
  panelTab = tab;
  for (const key of ['overview','moves']) {
    const active = key === tab;
    $(key + '-tab').classList.toggle('active', active);
    $(key + '-tab').setAttribute('aria-selected', String(active));
    $(key + '-content').hidden = !active;
  }
}
$('overview-tab').onclick = () => setPanel('overview');
$('moves-tab').onclick = () => setPanel('moves');
function previewSkin() {
  $('piece-skin').value = blackSkin;
  $('skin-preview').src = pieceUrl('n', blackSkin === 'blue' ? 'blue' : 'default');
  $('skin-preview').classList.toggle('classic-black', blackSkin === 'classic');
}
$('piece-skin').onchange = () => {
  blackSkin = $('piece-skin').value;
  localStorage.setItem('tl-chess-black-skin', blackSkin);
  previewSkin(); render();
};
function coord(text, cls) {
  const el = document.createElement('span'); el.className = 'coord ' + cls;
  el.textContent = text; el.setAttribute('aria-hidden','true'); return el;
}
function render() {
  const chess = position(), board = $('board');
  const files = flipped ? 'hgfedcba' : 'abcdefgh';
  const ranks = flipped ? '12345678' : '87654321';
  const myTurn = !game ? !chess.isGameOver() : (game.status === 'active' && game[chess.turn() === 'w' ? 'white' : 'black'] === user?.uid);
  const legal = selected && myTurn ? chess.moves({ square:selected, verbose:true }) : [];
  const last = game ? game.moves.at(-1) : local.history({ verbose:true }).at(-1);
  const focusedSquare = document.activeElement?.dataset?.square;
  const previousSource = last && board.querySelector('[data-square="' + last.from + '"]')?.getBoundingClientRect();
  const fenKey = chess.fen();
  const animateMove = lastPosition && lastPosition !== fenKey && previousSource &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const squares = document.createDocumentFragment();
  for (const [ri, rank] of [...ranks].entries()) for (const [fi, file] of [...files].entries()) {
    const sq = file + rank, piece = chess.get(sq);
    const btn = document.createElement('button');
    const dark = ('abcdefgh'.indexOf(file) + Number(rank)) % 2 === 1;
    const target = legal.find(m => m.to === sq);
    btn.className = 'square ' + (dark ? 'dark' : 'light') +
      (selected === sq ? ' selected' : '') + (last && (last.from === sq || last.to === sq) ? ' last' : '') +
      (target ? ' target' : '') + (target?.captured ? ' capture' : '');
    btn.setAttribute('aria-label', sq + (piece ? ' ' + sideName(piece.color) + ' ' + piece.type : ''));
    btn.setAttribute('aria-pressed', String(selected === sq));
    btn.dataset.square = sq;
    btn.onkeydown = e => {
      const delta = { ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1] }[e.key];
      if (!delta) return;
      e.preventDefault();
      const x = fi + delta[0], y = ri + delta[1];
      if (x >= 0 && x < 8 && y >= 0 && y < 8) board.children[y * 8 + x]?.focus();
    };
    if (piece) btn.append(pieceImage(piece, blackSkin));
    if (fi === 0) btn.append(coord(rank, 'rank'));
    if (ri === 7) btn.append(coord(file, 'file'));
    btn.onclick = () => run(() => selectSquare(sq, piece, target, myTurn));
    squares.append(btn);
  }
  board.replaceChildren(squares);
  if (animateMove) {
    const dest = board.querySelector('[data-square="' + last.to + '"] img');
    if (dest) {
      const rect = dest.getBoundingClientRect();
      dest.animate([{ transform:'translate(' + (previousSource.left-rect.left) + 'px,' + (previousSource.top-rect.top) + 'px)' },
        { transform:'translate(0,0)' }], { duration:190, easing:'cubic-bezier(.2,.75,.25,1)' });
    }
  }
  lastPosition = fenKey;
  if (focusedSquare) board.querySelector('[data-square="' + focusedSquare + '"]')?.focus({ preventScroll:true });
  const turn = chess.turn();
  const finished = game ? game.status === 'finished' : chess.isGameOver();
  const waiting = game?.status === 'waiting';
  $('mode-badge').lastChild.textContent = game ? ' Онлайн' : ' Тренировка';
  $('panel-title').textContent = game ? 'Онлайн партия' : 'Тренировка';
  const playerName = c => game?.[c === 'w' ? 'whiteName' : 'blackName'] || sideName(c);
  $('top-name').textContent = playerName(flipped ? 'w' : 'b');
  $('bottom-name').textContent = playerName(flipped ? 'b' : 'w');
  for (const [slot, color] of [['top', flipped ? 'w' : 'b'], ['bottom', flipped ? 'b' : 'w']]) {
    $(slot + '-role').textContent = game ? (game[color === 'w' ? 'white' : 'black'] === user?.uid ? 'Ты' : 'Соперник') : 'Локальная игра';
    $(slot + '-time').hidden = !game;
  }
  $('status').textContent = game?.status === 'cancelled' ? 'Комната закрыта' : waiting ? 'Ожидание соперника' : finished ? 'Партия завершена' : 'Ход ' + (turn === 'w' ? 'белых' : 'чёрных');
  $('status-detail').textContent = game?.status === 'cancelled' ? 'Можно начать новую партию' : waiting ? 'Отправь ссылку сопернику' : finished
    ? (game ? (game.outcome === 'draw' ? 'Ничья' : game.outcome === 'white' ? 'Победили белые' : 'Победили чёрные') : localResult(chess))
    : chess.isCheck() ? 'Шах' : game && !myTurn ? 'Ход соперника' : selected ? 'Выбери поле для хода' : 'Выбери фигуру на доске';
  $('turn-indicator').classList.toggle('black', turn === 'b');
  $('resign').hidden = !game || game.status !== 'active';
  $('cancel-room').hidden = !(waiting && game.white === user?.uid);
  $('draw-controls').hidden = game?.status !== 'active';
  const incomingDraw = !!game?.drawOffer && game.drawOffer !== user?.uid;
  $('offer-draw').hidden = incomingDraw;
  $('offer-draw').disabled = !!game?.drawOffer;
  $('offer-draw').textContent = game?.drawOffer === user?.uid && game?.drawOffer ? 'Ничья предложена' : 'Предложить ничью';
  $('accept-draw').hidden = !incomingDraw;
  $('decline-draw').hidden = !incomingDraw;
  $('reset').hidden = !!game;
  $('local-mode').hidden = !game;
  $('resume').hidden = !!game || !localStorage.getItem('tl-chess-last-game');
  updateClocks();
  renderMoves();
}
function localResult(chess) {
  if (chess.isCheckmate()) return 'Мат';
  return 'Ничья';
}
function choosePromotion(color) {
  const dialog = $('promotion'), options = $('promotion-options');
  options.replaceChildren();
  return new Promise(resolve => {
    let choice = null;
    for (const type of ['q','r','b','n']) {
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', ({q:'Ферзь',r:'Ладья',b:'Слон',n:'Конь'})[type]);
      btn.append(pieceImage({ color, type }, blackSkin));
      btn.onclick = () => { choice = type; dialog.close(); };
      options.append(btn);
    }
    $('cancel-promotion').onclick = () => dialog.close();
    dialog.addEventListener('close', () => resolve(choice), { once:true });
    dialog.showModal();
  });
}
async function selectSquare(sq, piece, target, myTurn) {
  if (!myTurn || busy) return;
  const chess = position();
  if (selected && target) {
    const from = selected;
    let promotion;
    if (target.promotion) {
      promotion = await choosePromotion(chess.turn());
      if (!promotion) return;
    }
    const move = { from, to:sq, ...(promotion ? { promotion } : {}) };
    selected = null;
    if (game) {
      busy = true;
      try { await client.request('move', { id:gameId, move }); notice(); }
      finally { busy = false; }
    } else { local.move(move); render(); }
  } else {
    selected = piece?.color === chess.turn() ? sq : null;
    render();
  }
}
function renderMoves() {
  const moves = game ? game.san : local.history();
  $('move-count').textContent = moves.length;
  const list = $('move-list'); list.replaceChildren();
  if (!moves.length) { const p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Ходы появятся после первого хода.'; list.append(p); }
  for (let i = 0; i < moves.length; i += 2) {
    const row = document.createElement('div'); row.className = 'move-row';
    for (const value of [String(i / 2 + 1) + '.', moves[i], moves[i+1] || '']) {
      const span = document.createElement('span'); span.textContent = value; row.append(span);
    }
    list.append(row);
  }
  if (panelTab === 'moves') list.scrollTop = list.scrollHeight;
}
function updateClocks() {
  if (!game) return;
  const remaining = { ...game.remaining };
  const turn = game.turn === 'w' ? 'white' : 'black';
  if (game.status === 'active') remaining[turn] = Math.max(0, remaining[turn] - Math.max(0, Date.now() - game.lastMoveAt));
  const fmt = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2,'0'); };
  for (const [slot, side] of [['top',flipped ? 'white' : 'black'],['bottom',flipped ? 'black' : 'white']]) {
    $(slot + '-time').textContent = fmt(remaining[side]);
    $(slot + '-time').classList.toggle('running', game.status === 'active' && side === turn);
  }
}
setInterval(updateClocks, 500);
setInterval(() => {
  if (game?.status === 'active') {
    const side = game.turn === 'w' ? 'white' : 'black';
    if (Date.now() - game.lastMoveAt >= game.remaining[side]) client.request('timeout', { id:gameId }).catch(() => {});
  }
}, 5000);
$('local-mode').onclick = () => {
  if (unsubscribe) unsubscribe();
  unsubscribe = null; game = null; gameId = null; flipped = false; selected = null;
  notice(); render();
};
$('resume').onclick = () => onlineAction(async () => {
  const id = localStorage.getItem('tl-chess-last-game');
  const g = await client.request('get', { id }); watch(id, g);
});
$('flip').onclick = () => { flipped = !flipped; selected = null; render(); };
$('reset').onclick = () => {
  if (local.history().length && !confirm('Начать тренировку заново?')) return;
  local = new Chess(); selected = null; notice(); render();
};
async function ensureUser() {
  user = await client.signIn();
  $('connection').textContent = 'Сервер подключён';
  $('connection-dot').classList.add('online');
  return user;
}
async function onlineAction(fn) {
  notice();
  try { await ensureUser(); await fn(); }
  catch (e) { $('connection').textContent = 'Локальный режим'; report(e); }
}
function watch(id, initialGame = null) {
  if (unsubscribe) unsubscribe();
  gameId = id; game = initialGame; selected = null;
  flipped = !!user && initialGame?.black === user.uid;
  localStorage.setItem('tl-chess-last-game', id);
  $('game-id').value = id;
  if (game) render();
  unsubscribe = client.watchGame(id, g => {
    if (!g) { notice('Партия не найдена.'); return; }
    const first = !game; game = g; selected = null;
    if (first) flipped = !!user && g.black === user.uid;
    render();
  }, report);
  setView('play'); setPanel('overview');
}
async function createRoom(isPublic) {
  const { id } = await client.request('create', { public:isPublic });
  const g = await client.request('get', { id });
  watch(id, g);
  const url = new URL(location.href); url.hash = ''; url.search = ''; url.searchParams.set('game', id);
  const link = document.createElement('a'); link.href = url.href; link.textContent = 'Ссылка на партию';
  $('invite').replaceChildren(link, document.createTextNode(' · ' + id));
  $('invite').hidden = false; log('game_created');
}
$('create').onclick = () => onlineAction(() => createRoom(false));
$('public').onclick = () => onlineAction(() => createRoom(true));
async function join(id) {
  await client.request('join', { id });
  const g = await client.request('get', { id });
  watch(id, g); notice(); log('game_joined');
}
$('join-form').onsubmit = e => { e.preventDefault(); onlineAction(() => join($('game-id').value.trim())); };
$('lobby').onclick = () => onlineAction(async () => {
  const rooms = await client.request('lobby'); $('rooms').replaceChildren();
  if (!rooms.length) { const p = document.createElement('p'); p.className = 'muted'; p.textContent = 'Открытых комнат пока нет.'; $('rooms').append(p); }
  for (const room of rooms) {
    const b = document.createElement('button'); b.className = 'secondary'; b.textContent = 'Войти · ' + room.id.slice(0,8);
    b.onclick = () => onlineAction(() => join(room.id)); $('rooms').append(b);
  }
});
$('cancel-room').onclick = () => run(async () => {
  if (gameId && confirm('Закрыть комнату?')) await client.request('cancel',{ id:gameId });
});
for (const [button, action] of [['offer-draw','offer_draw'],['accept-draw','accept_draw'],['decline-draw','decline_draw']]) {
  $(button).onclick = () => run(() => client.request(action,{ id:gameId }));
}
$('resign').onclick = () => run(async () => {
  if (gameId && confirm('Сдаться в этой партии?')) await client.request('resign', { id:gameId });
});
$('profile-form').onsubmit = e => {
  e.preventDefault();
  onlineAction(async () => {
    const p = await client.request('profile', { name:$('name').value.trim() });
    $('stats').textContent = 'Рейтинг ' + p.rating + ' · партий ' + p.games + ' · побед ' + p.wins;
  });
};
$('make-recovery').onclick = () => onlineAction(async () => {
  if (!confirm('Создать новый ключ? Предыдущий ключ перестанет работать.')) return;
  const { key } = await client.request('recovery');
  $('recovery-key').textContent = key;
  $('recovery-key').hidden = false;
});
$('recover-form').onsubmit = e => {
  e.preventDefault();
  if (!confirm('Переключиться на профиль из ключа?')) return;
  run(async () => {
    await client.recover($('recover-input').value.trim());
    location.reload();
  });
};
client.watchLeaderboard(rows => {
  $('leader-empty').hidden = rows.length > 0;
  $('leaders').replaceChildren(...rows.map(p => {
    const li = document.createElement('li'), name = document.createElement('span'), rating = document.createElement('b');
    name.textContent = p.name; rating.textContent = p.rating; li.append(name, rating); return li;
  }));
}, () => { $('leader-empty').textContent = 'Рейтинг станет доступен после подключения сервера.'; });
$('analytics').checked = metricsEnabled;
$('analytics').onchange = () => {
  metricsEnabled = $('analytics').checked;
  localStorage.setItem('tl-server-metrics', metricsEnabled ? 'yes' : 'no');
  if (metricsEnabled) client.health().then(ok => { if (ok) log('interface_open'); });
};
client.health().then(ok => {
  $('connection').textContent = ok ? 'Сервер доступен' : 'Локальный режим';
  $('connection-dot').classList.toggle('online', ok);
  if (ok && metricsEnabled) log('interface_open');
});
const inviteId = new URL(location.href).searchParams.get('game');
if (inviteId && /^[a-f0-9]{24}$/.test(inviteId)) {
  $('game-id').value = inviteId;
  notice('Код приглашения заполнен. Нажми «Войти», чтобы подключиться.');
}
previewSkin(); setPanel('overview'); setView(location.hash.slice(1) || 'play', false); render();
