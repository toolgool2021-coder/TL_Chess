const { createStore } = require('./store.cjs');
const { createChessServer } = require('./http.cjs');
const origin = process.env.PUBLIC_ORIGIN;
if (process.env.NODE_ENV === 'production' && !origin) {
  console.error('Set PUBLIC_ORIGIN to the public HTTPS origin before starting in production.');
  process.exit(1);
}
if (process.env.NODE_ENV === 'production') {
  const url = new URL(origin);
  if (url.protocol !== 'https:' && !['localhost','127.0.0.1','[::1]'].includes(url.hostname)) {
    console.error('Production PUBLIC_ORIGIN must use HTTPS.');
    process.exit(1);
  }
}
const store = createStore(process.env.DB_PATH || './data/chess.sqlite');
const server = createChessServer(store,{origin,trustProxy:process.env.TRUST_PROXY === '1'});
const port = Number(process.env.PORT || 3000);
server.listen(port,'0.0.0.0',() => console.log('TL Chess listening on port '+port));
for (const signal of ['SIGTERM','SIGINT']) process.on(signal,() => {
  server.close(() => { store.close(); process.exit(0); });
  setTimeout(() => process.exit(0),5000).unref();
});
