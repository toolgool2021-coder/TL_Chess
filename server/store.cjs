const { DatabaseSync } = require('node:sqlite');
const { randomBytes, createHash } = require('node:crypto');
const { mkdirSync } = require('node:fs');
const { dirname } = require('node:path');
const { play, elo, replay } = require('../functions/engine.cjs');
const INITIAL = replay([]).fen();
const tokenHash = token => createHash('sha256').update(token).digest('hex');
const randomId = () => randomBytes(12).toString('hex');
class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const fail = (status, message) => { throw new ApiError(status, message); };

function createStore(path = ':memory:') {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive:true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, rating INTEGER NOT NULL DEFAULT 1200,
      games INTEGER NOT NULL DEFAULT 0, wins INTEGER NOT NULL DEFAULT 0,
      draws INTEGER NOT NULL DEFAULT 0, losses INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS sessions (
      hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires);
    CREATE TABLE IF NOT EXISTS recovery (
      user_id TEXT PRIMARY KEY REFERENCES users(id), hash TEXT UNIQUE NOT NULL
    );
    CREATE TABLE IF NOT EXISTS games (
      id TEXT PRIMARY KEY, white TEXT NOT NULL REFERENCES users(id), black TEXT REFERENCES users(id),
      status TEXT NOT NULL, visibility TEXT NOT NULL, created INTEGER NOT NULL, state TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS lobby_index ON games(status,visibility,created);
    CREATE TABLE IF NOT EXISTS metrics (
      day TEXT NOT NULL, event TEXT NOT NULL, count INTEGER NOT NULL, PRIMARY KEY(day,event)
    );
  `);
  function transaction(fn) {
    db.exec('BEGIN IMMEDIATE');
    try { const result = fn(); db.exec('COMMIT'); return result; }
    catch (e) { db.exec('ROLLBACK'); throw e; }
  }
  const user = id => db.prepare('SELECT * FROM users WHERE id=?').get(id);
  function session(token) {
    if (typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token)) return null;
    return db.prepare('SELECT user_id FROM sessions WHERE hash=? AND expires>?').get(tokenHash(token), Date.now())?.user_id || null;
  }
  function issueSession(id) {
    const token = randomBytes(32).toString('hex');
    db.prepare('INSERT INTO sessions(hash,user_id,expires) VALUES(?,?,?)').run(tokenHash(token),id,Date.now()+30*86400000);
    return { id, token, profile:user(id) };
  }
  function recover(key) {
    if (typeof key !== 'string' || !/^[a-f0-9]{64}$/.test(key)) fail(401,'Ключ недействителен');
    return transaction(() => {
      const row = db.prepare('SELECT user_id FROM recovery WHERE hash=?').get(tokenHash(key));
      if (!row) fail(401,'Ключ недействителен или уже использован');
      db.prepare('DELETE FROM recovery WHERE user_id=?').run(row.user_id);
      return issueSession(row.user_id);
    });
  }
  function createSession() {
    const id = randomId();
    return transaction(() => {
      db.prepare('INSERT INTO users(id,name) VALUES(?,?)').run(id, 'Гость ' + id.slice(0,6));
      return issueSession(id);
    });
  }
  function profile(id, name) {
    if (!user(id)) fail(401, 'Нужна авторизация');
    if (name !== undefined) {
      if (typeof name !== 'string' || !/^[\p{L}\p{N}_ ]{3,20}$/u.test(name.trim())) fail(400, 'Имя должно содержать от 3 до 20 букв, цифр или пробелов');
      db.prepare('UPDATE users SET name=? WHERE id=?').run(name.trim(), id);
    }
    return user(id);
  }
  function load(id) {
    if (typeof id !== 'string' || !/^[a-f0-9]{24}$/.test(id)) fail(400, 'Некорректный код партии');
    const row = db.prepare('SELECT state FROM games WHERE id=?').get(id);
    if (!row) fail(404, 'Партия не найдена');
    return JSON.parse(row.state);
  }
  function save(g) {
    db.prepare('UPDATE games SET black=?,status=?,state=? WHERE id=?').run(g.black || null,g.status,JSON.stringify(g),g.id);
  }
  function decorate(g) {
    return { ...g, whiteName:user(g.white)?.name || 'Белые', blackName:g.black ? user(g.black)?.name || 'Чёрные' : null };
  }
  function participant(g, id) {
    if (!id || (g.white !== id && g.black !== id)) fail(403, 'Нет доступа к партии');
    return g;
  }
  function finish(g) {
    if (g.status !== 'finished' || !g.black) return;
    const a = user(g.white), b = user(g.black);
    const score = g.outcome === 'draw' ? .5 : g.outcome === 'white' ? 1 : 0;
    const ratings = elo(a.rating, b.rating, score);
    g.ratingChange = {};
    for (const [i, p] of [a,b].entries()) {
      const s = i ? 1-score : score;
      g.ratingChange[p.id] = ratings[i] - p.rating;
      db.prepare('UPDATE users SET rating=?,games=games+1,wins=wins+?,draws=draws+?,losses=losses+? WHERE id=?')
        .run(ratings[i], +(s===1), +(s===.5), +(s===0), p.id);
    }
  }
  function action(id, data) {
    if (!id || !user(id)) fail(401, 'Нужна авторизация');
    if (!data || typeof data !== 'object' || Array.isArray(data)) fail(400, 'Некорректный запрос');
    if (data.action === 'profile') return profile(id, data.name);
    if (data.action === 'recovery') {
      const key = randomBytes(32).toString('hex');
      db.prepare('INSERT INTO recovery(user_id,hash) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET hash=excluded.hash')
        .run(id,tokenHash(key));
      return { key };
    }
    if (data.action === 'lobby') return db.prepare("SELECT id,created FROM games WHERE status='waiting' AND visibility='public' AND white<>? ORDER BY created DESC LIMIT 50").all(id).map(r => ({ id:r.id, createdAt:r.created }));
    if (data.action === 'create') return transaction(() => {
      const n = db.prepare("SELECT count(*) AS n FROM games WHERE white=? AND status='waiting'").get(id).n;
      if (n >= 3) fail(429, 'Слишком много ожидающих комнат');
      const g = { id:randomId(), white:id, black:null, status:'waiting', visibility:data.public===true?'public':'invite',
        moves:[], san:[], fen:INITIAL, turn:'w', remaining:{white:600000,black:600000}, createdAt:Date.now(), lastMoveAt:0 };
      db.prepare('INSERT INTO games(id,white,black,status,visibility,created,state) VALUES(?,?,?,?,?,?,?)')
        .run(g.id,id,null,g.status,g.visibility,g.createdAt,JSON.stringify(g));
      return { id:g.id };
    });
    if (data.action === 'get') return decorate(participant(load(data.id), id));
    return transaction(() => {
      const g = load(data.id);
      if (data.action === 'join') {
        if (g.status !== 'waiting' || g.white === id) fail(409, 'Нельзя войти в эту комнату');
        g.black = id; g.status = 'active'; g.lastMoveAt = Date.now(); save(g); return { id:g.id };
      }
      if (data.action === 'cancel') {
        if (g.white !== id || g.status !== 'waiting') fail(403,'Нельзя закрыть комнату');
        g.status='cancelled'; save(g); return { status:g.status };
      }
      participant(g,id);
      if (g.status !== 'active') fail(409, 'Партия не активна');
      const now = Date.now(), side = g.turn === 'w' ? 'white' : 'black';
      if (!['move','resign','timeout','offer_draw','accept_draw','decline_draw'].includes(data.action))
        fail(400,'Неизвестное действие');
      if (now-g.lastMoveAt >= g.remaining[side]) {
        const ended = { ...g, status:'finished', outcome:side==='white'?'black':'white', reason:'timeout',
          remaining:{...g.remaining,[side]:0}, finishedAt:now };
        delete ended.drawOffer; finish(ended); save(ended); return { status:ended.status };
      }
      let updated;
      if (data.action === 'move') {
        try { updated = play(g,id,data.move,now); delete updated.drawOffer; } catch { fail(400,'Недопустимый ход или сейчас ход соперника'); }
      } else if (data.action === 'offer_draw') {
        if (g.drawOffer) fail(409,'Предложение уже отправлено');
        updated = { ...g, drawOffer:id };
      } else if (data.action === 'decline_draw') {
        if (!g.drawOffer || g.drawOffer === id) fail(403,'Нет предложения соперника');
        updated = { ...g }; delete updated.drawOffer;
      } else if (data.action === 'accept_draw') {
        if (!g.drawOffer || g.drawOffer === id) fail(403,'Нет предложения соперника');
        updated = { ...g, status:'finished', outcome:'draw', reason:'agreement', finishedAt:now };
        delete updated.drawOffer;
      } else if (data.action === 'resign') {
        if (now-g.lastMoveAt >= g.remaining[side]) {
          updated = { ...g, status:'finished', outcome:side==='white'?'black':'white', reason:'timeout',
            remaining:{...g.remaining,[side]:0}, finishedAt:now };
        } else updated = { ...g, status:'finished', outcome:id===g.white?'black':'white', reason:'resignation', finishedAt:now };
      } else if (data.action === 'timeout') {
        if (now-g.lastMoveAt < g.remaining[side]) fail(409,'Время ещё не вышло');
        updated = { ...g, status:'finished', outcome:side==='white'?'black':'white', reason:'timeout',
          remaining:{...g.remaining,[side]:0}, finishedAt:now };
      } else fail(400, 'Неизвестное действие');
      if (updated.status === 'finished') finish(updated);
      save(updated); return { status:updated.status };
    });
  }
  function leaderboard() {
    return db.prepare('SELECT name,rating,games,wins,draws,losses FROM users WHERE games>0 ORDER BY rating DESC,games DESC LIMIT 50').all();
  }
  function sweep() {
    const now = Date.now();
    const expired = db.prepare("SELECT id,state FROM games WHERE status='active'").all();
    const changed = [];
    for (const row of expired) {
      const g = JSON.parse(row.state), side = g.turn === 'w' ? 'white' : 'black';
      if (now-g.lastMoveAt < g.remaining[side]) continue;
      transaction(() => {
        g.status='finished'; g.outcome=side==='white'?'black':'white'; g.reason='timeout'; g.finishedAt=now;
        g.remaining[side]=0; finish(g); save(g);
      });
      changed.push(g.id);
    }
    db.prepare("DELETE FROM games WHERE status='waiting' AND created<?").run(now-86400000);
    db.prepare('DELETE FROM sessions WHERE expires<?').run(now);
    return changed;
  }
  function metric(event) {
    if (!['game_created','game_joined','interface_open'].includes(event)) fail(400,'Неизвестное событие');
    db.prepare('INSERT INTO metrics(day,event,count) VALUES(?,?,1) ON CONFLICT(day,event) DO UPDATE SET count=count+1')
      .run(new Date().toISOString().slice(0,10),event);
  }
  return { db, session, createSession, recover, profile, action, leaderboard, sweep, metric,
    getGame:(gameId,id) => decorate(participant(load(gameId),id)), close:() => db.close() };
}
module.exports = { createStore, ApiError };
