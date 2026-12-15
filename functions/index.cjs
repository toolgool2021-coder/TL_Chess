const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const { randomBytes } = require('node:crypto');
const { play, elo, replay } = require('./engine.cjs');

initializeApp();
const db = getFirestore();
const region = 'europe-west1';
const initialFen = replay([]).fen();
const fail = (code, message) => { throw new HttpsError(code, message); };
const profileRef = uid => db.doc('profiles/' + uid);
const gameRef = id => db.doc('games/' + id);
const publicRef = uid => db.doc('leaderboard/' + uid);
function defaultProfile(uid) {
  return { name: 'Гость ' + uid.slice(0, 6), rating: 1200, games: 0, wins: 0, draws: 0, losses: 0 };
}
function publicProfile(p) {
  return { name: p.name, rating: p.rating, games: p.games, wins: p.wins, draws: p.draws, losses: p.losses };
}
function checkedId(value) {
  if (typeof value !== 'string' || !/^[a-f0-9]{24}$/.test(value)) fail('invalid-argument', 'Invalid game ID');
  return value;
}
async function limit(uid) {
  const ref = db.doc('rateLimits/' + uid);
  await db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    const now = Date.now();
    const recent = (snap.data()?.recent || []).filter(t => t > now - 10000);
    if (recent.length >= 20) fail('resource-exhausted', 'Too many requests');
    tx.set(ref, { recent: [...recent, now], updatedAt: FieldValue.serverTimestamp() });
  });
}
// All rating changes and the final game state are committed in one transaction.
async function saveGame(tx, ref, before, after) {
  if (before.status !== 'finished' && after.status === 'finished' && after.white && after.black) {
    const refs = [profileRef(after.white), profileRef(after.black)];
    const snaps = await tx.getAll(...refs);
    const profiles = snaps.map((s, i) => s.data() || defaultProfile(i ? after.black : after.white));
    const score = after.outcome === 'draw' ? 0.5 : after.outcome === 'white' ? 1 : 0;
    const ratings = elo(profiles[0].rating, profiles[1].rating, score);
    after.ratingChange = {};
    profiles.forEach((p, i) => {
      const old = p.rating;
      p.rating = ratings[i]; p.games++;
      const s = i ? 1 - score : score;
      if (s === 1) p.wins++; else if (s === 0.5) p.draws++; else p.losses++;
      const uid = i ? after.black : after.white;
      after.ratingChange[uid] = p.rating - old;
      tx.set(refs[i], p);
      tx.set(publicRef(uid), publicProfile(p));
    });
  }
  tx.set(ref, after);
}
exports.chessApi = onCall({ region, timeoutSeconds: 30, maxInstances: 10 }, async request => {
  const uid = request.auth?.uid;
  if (!uid) fail('unauthenticated', 'Sign in first');
  const data = request.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail('invalid-argument', 'Invalid request');
  await limit(uid);
  const action = data.action;
  if (action === 'profile') {
    return db.runTransaction(async tx => {
      const ref = profileRef(uid);
      const snap = await tx.get(ref);
      const p = snap.data() || defaultProfile(uid);
      if (data.name !== undefined) {
        if (typeof data.name !== 'string' || !/^[\p{L}\p{N}_ ]{3,20}$/u.test(data.name.trim()))
          fail('invalid-argument', 'Name must contain 3–20 letters, digits, spaces or underscores');
        p.name = data.name.trim();
      }
      tx.set(ref, p);
      tx.set(publicRef(uid), publicProfile(p));
      return p;
    });
  }
  if (action === 'create') {
    const id = randomBytes(12).toString('hex');
    const game = { white: uid, black: null, status: 'waiting', visibility: data.public === true ? 'public' : 'invite',
      moves: [], san: [], fen: initialFen, turn: 'w', remaining: { white: 600000, black: 600000 },
      createdAt: Date.now(), lastMoveAt: 0 };
    await gameRef(id).create(game);
    return { id };
  }
  if (action === 'lobby') {
    const snap = await db.collection('games').where('status', '==', 'waiting').where('visibility', '==', 'public').limit(50).get();
    return snap.docs.filter(d => d.data().visibility === 'public' && d.data().white !== uid)
      .map(d => ({ id: d.id, createdAt: d.data().createdAt }));
  }
  if (!['join', 'get', 'move', 'resign', 'timeout'].includes(action)) fail('invalid-argument', 'Unknown action');
  const id = checkedId(data.id);
  const ref = gameRef(id);
  return db.runTransaction(async tx => {
    const snap = await tx.get(ref);
    if (!snap.exists) fail('not-found', 'Game not found');
    const game = snap.data();
    const now = Date.now();
    if (action === 'get') {
      if (uid !== game.white && uid !== game.black) fail('permission-denied', 'Not a player');
      return { id, ...game };
    }
    if (action === 'join') {
      if (game.status !== 'waiting' || game.white === uid) fail('failed-precondition', 'Game cannot be joined');
      const updated = { ...game, black: uid, status: 'active', lastMoveAt: now };
      tx.set(ref, updated);
      return { id };
    }
    if (uid !== game.white && uid !== game.black) fail('permission-denied', 'Not a player');
    if (game.status !== 'active') fail('failed-precondition', 'Game is not active');
    let updated;
    if (action === 'move') {
      try { updated = play(game, uid, data.move, now); }
      catch (e) { fail('failed-precondition', e.message); }
    } else if (action === 'resign') {
      updated = { ...game, status: 'finished', outcome: uid === game.white ? 'black' : 'white', reason: 'resignation', finishedAt: now };
    } else {
      const side = game.turn === 'w' ? 'white' : 'black';
      if (now - game.lastMoveAt < game.remaining[side]) fail('failed-precondition', 'Clock has not expired');
      updated = { ...game, status: 'finished', outcome: side === 'white' ? 'black' : 'white',
        reason: 'timeout', remaining: { ...game.remaining, [side]: 0 }, finishedAt: now };
    }
    await saveGame(tx, ref, game, updated);
    return { status: updated.status };
  });
});
