import { initializeApp, getApps } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFunctions, httpsCallable } from 'firebase/functions';
import { getFirestore, doc, onSnapshot, collection, query, orderBy, limit } from 'firebase/firestore';

export function createChessClient(config) {
  const app = getApps().find(a => a.name === 'tl-chess-client') ||
    initializeApp(config, 'tl-chess-client');
  const auth = getAuth(app);
  const db = getFirestore(app);
  const call = httpsCallable(getFunctions(app, 'europe-west1'), 'chessApi');
  let ready;
  function signIn() {
    if (!ready) ready = new Promise((resolve, reject) => {
      const stop = onAuthStateChanged(auth, user => {
        stop();
        if (user) resolve(user);
        else signInAnonymously(auth).then(r => resolve(r.user), reject);
      }, reject);
    }).catch(e => { ready = null; throw e; });
    return ready;
  }
  async function request(action, data = {}) {
    await signIn();
    return (await call({ ...data, action })).data;
  }
  return {
    signIn, request,
    watchGame(id, callback, error) {
      if (!/^[a-f0-9]{24}$/.test(id)) throw new Error('Invalid game ID');
      return onSnapshot(doc(db, 'games', id), s => callback(s.exists() ? { id, ...s.data() } : null), error);
    },
    watchLeaderboard(callback, error) {
      return onSnapshot(query(collection(db, 'leaderboard'), orderBy('rating', 'desc'), limit(50)),
        s => callback(s.docs.map(d => ({ id: d.id, ...d.data() }))), error);
    }
  };
}
