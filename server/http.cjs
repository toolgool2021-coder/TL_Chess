const { createServer } = require('node:http');
const { EventEmitter } = require('node:events');
const { readFile, stat } = require('node:fs/promises');
const { resolve, extname, sep } = require('node:path');
const { ApiError } = require('./store.cjs');
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.png':'image/png', '.webp':'image/webp', '.svg':'image/svg+xml', '.ico':'image/x-icon' };
const fail = (status,msg) => { throw new ApiError(status,msg); };
function createChessServer(store, options = {}) {
  const root = resolve(options.root || 'dist');
  const origin = options.origin ? new URL(options.origin).origin : null;
  const secure = origin?.startsWith('https://');
  const events = new EventEmitter(); events.setMaxListeners(220);
  const limits = new Map(), streams = new Map();
  let totalStreams = 0;
  function rate(key, max, period) {
    const now = Date.now(), old = limits.get(key);
    if (!old || old.until <= now) {
      if (limits.size > 20000) {
        for (const [k,v] of limits) if (v.until <= now) limits.delete(k);
        if (limits.size > 20000) fail(503,'Сервер занят');
      }
      limits.set(key,{ n:1, until:now+period }); return;
    }
    if (++old.n > max) fail(429,'Слишком много запросов. Попробуй позже.');
  }
  function token(req) {
    const bearer = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '');
    if (bearer) return bearer[1];
    return /(?:^|;\s*)tl_session=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '')?.[1];
  }
  function send(res, status, value, headers = {}) {
    res.writeHead(status, { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store', ...headers });
    res.end(JSON.stringify(value));
  }
  function sessionResponse(res, s, plugin = false) {
    if (plugin) return send(res,200,{id:s.id,profile:s.profile,token:s.token});
    const cookie = 'tl_session='+s.token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age=2592000'+(secure?'; Secure':'');
    return send(res,200,{id:s.id,profile:s.profile},{'Set-Cookie':cookie});
  }
  async function body(req) {
    if (!(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) fail(415,'Ожидается JSON');
    if (Number(req.headers['content-length'] || 0) > 8192) fail(413,'Запрос слишком большой');
    let size = 0, chunks = [];
    for await (const chunk of req) {
      size += chunk.length; if (size > 8192) fail(413,'Запрос слишком большой'); chunks.push(chunk);
    }
    try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); }
    catch { fail(400,'Некорректный JSON'); }
  }
  function checkOrigin(req) {
    if (req.headers['sec-fetch-site'] === 'cross-site') fail(403,'Запрос отклонён');
    const expected = origin || 'http://' + req.headers.host;
    if (req.headers.origin && req.headers.origin !== expected) fail(403,'Запрос отклонён');
  }
  function auth(req) {
    const id = store.session(token(req));
    if (!id) fail(401,'Сессия истекла. Обнови страницу.');
    return id;
  }
  const server = createServer({ maxHeaderSize:16384, requestTimeout:15000, headersTimeout:10000 }, async (req,res) => {
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','same-origin');
    res.setHeader('X-Frame-Options','DENY');
    res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
    if (secure) res.setHeader('Strict-Transport-Security','max-age=31536000');
    try {
      const url = new URL(req.url, 'http://localhost');
      const path = decodeURIComponent(url.pathname);
      const ip = options.trustProxy ? (req.headers['x-forwarded-for'] || '').split(',').at(-1).trim() || req.socket.remoteAddress : req.socket.remoteAddress;
      if (path.startsWith('/api/')) {
        if (req.method === 'POST') checkOrigin(req);
        if (path === '/api/health' && req.method === 'GET') return send(res,200,{ok:true,version:1});
        if (path === '/api/leaderboard' && req.method === 'GET') {
          rate('read:'+ip,120,60000); return send(res,200,store.leaderboard());
        }
        if (path === '/api/session' && req.method === 'POST') {
          const data = await body(req);
          const existing = store.session(token(req));
          if (existing) return send(res,200,{id:existing,profile:store.profile(existing)});
          rate('session:'+ip,30,3600000);
          const s = store.createSession();
          return sessionResponse(res,s,data?.client === 'plugin');
        }
        if (path === '/api/recover' && req.method === 'POST') {
          rate('recover:'+ip,10,900000);
          const data = await body(req);
          return sessionResponse(res,store.recover(data?.key),data?.client === 'plugin');
        }
        if (path === '/api/chess' && req.method === 'POST') {
          const id = auth(req); rate('user:'+id,120,60000);
          const data = await body(req), result = store.action(id,data);
          if (['join','move','resign','timeout','cancel','offer_draw','accept_draw','decline_draw'].includes(data.action)) events.emit('game:'+data.id);
          return send(res,200,result);
        }
        const match = /^\/api\/games\/([a-f0-9]{24})\/events$/.exec(path);
        if (match && req.method === 'GET') {
          const id = auth(req), gameId = match[1];
          store.getGame(gameId,id);
          if (totalStreams >= 200 || (streams.get(id)||0) >= 4) fail(429,'Слишком много подключений');
          totalStreams++; streams.set(id,(streams.get(id)||0)+1);
          res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no'});
          const publish = () => {
            try { if (store.session(token(req)) !== id) return res.end();
              res.write('data: '+JSON.stringify(store.getGame(gameId,id))+'\n\n'); }
            catch { res.end(); }
          };
          const key = 'game:'+gameId;
          events.on(key,publish); publish();
          const heartbeat = setInterval(() => {
            if (store.session(token(req)) !== id) res.end(); else res.write(': heartbeat\n\n');
          },15000);
          res.on('close',() => { clearInterval(heartbeat); events.off(key,publish);
            totalStreams--; const n=(streams.get(id)||1)-1; if(n) streams.set(id,n); else streams.delete(id); });
          return;
        }
        if (path === '/api/metrics' && req.method === 'POST') {
          const id = auth(req); rate('metric:'+id,30,60000);
          const data = await body(req); store.metric(data?.event); return send(res,200,{ok:true});
        }
        return send(res,404,{error:'Маршрут не найден'});
      }
      if (!['GET','HEAD'].includes(req.method)) return send(res,405,{error:'Метод запрещён'});
      const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
      if (!file.startsWith(root+sep) || path.includes(String.fromCharCode(0))) return send(res,404,{error:'Не найдено'});
      let info;
      try { info = await stat(file); } catch { return send(res,404,{error:'Не найдено'}); }
      if (!info.isFile()) return send(res,404,{error:'Не найдено'});
      const ext = extname(file);
      res.writeHead(200,{'Content-Type':MIME[ext] || 'application/octet-stream',
        'Cache-Control':path.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache'});
      res.end(req.method === 'HEAD' ? undefined : await readFile(file));
    } catch (e) {
      if (res.headersSent) return res.end();
      if (!(e instanceof ApiError)) console.error('Request failed:',e.message);
      send(res,e.status || 500,{error:e instanceof ApiError ? e.message : 'Ошибка сервера'});
    }
  });
  const sweep = setInterval(() => {
    try { for (const id of store.sweep()) events.emit('game:'+id); } catch(e) { console.error('Cleanup failed:',e.message); }
  },10000);
  sweep.unref();
  server.on('close',() => clearInterval(sweep));
  return server;
}
module.exports = { createChessServer };
