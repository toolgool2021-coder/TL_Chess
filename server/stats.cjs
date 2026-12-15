const { createStore } = require('./store.cjs');
const s = createStore(process.env.DB_PATH || './data/chess.sqlite');
console.table(s.db.prepare('SELECT * FROM metrics ORDER BY day DESC,event').all());
s.close();
