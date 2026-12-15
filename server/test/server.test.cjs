const test = require('node:test');
const assert = require('node:assert/strict');
const { createStore } = require('../store.cjs');
const { createChessServer } = require('../http.cjs');

test('two guests play, validate turns and settle rating once', () => {
  const s = createStore();
  try {
    const a = s.createSession(), b = s.createSession(), stranger = s.createSession();
    assert.equal(s.session(a.token),a.id);
    assert.equal(s.session('bad'),null);
    const { id } = s.action(a.id,{action:'create',public:true});
    assert.equal(s.action(b.id,{action:'lobby'})[0].id,id);
    assert.throws(() => s.action(a.id,{action:'join',id}));
    s.action(b.id,{action:'join',id});
    assert.throws(() => s.getGame(id,stranger.id));
    assert.throws(() => s.action(b.id,{action:'move',id,move:{from:'e7',to:'e5'}}));
    assert.throws(() => s.action(a.id,{action:'move',id,move:{from:'e2',to:'e5'}}));
    s.action(a.id,{action:'move',id,move:{from:'e2',to:'e4'}});
    s.action(b.id,{action:'move',id,move:{from:'e7',to:'e5'}});
    assert.deepEqual(s.getGame(id,a.id).san,['e4','e5']);
    s.action(b.id,{action:'resign',id});
    assert.throws(() => s.action(b.id,{action:'resign',id}));
    assert.equal(s.profile(a.id).rating,1216);
    assert.equal(s.profile(b.id).rating,1184);
    assert.equal(s.leaderboard()[0].rating,1216);
  } finally { s.close(); }
});

test('HTTP sessions, origin protection and live updates', async () => {
  const s = createStore(), server = createChessServer(s);
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const base = 'http://127.0.0.1:'+server.address().port;
  const post = (path,body,cookie,origin=base) => fetch(base+path,{method:'POST',
    headers:{'Content-Type':'application/json',Origin:origin,...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(body)});
  let reader;
  try {
    assert.equal((await post('/api/session',{},null,'https://evil.example')).status,403);
    const ra = await post('/api/session',{}), rb = await post('/api/session',{});
    const ca = ra.headers.get('set-cookie').split(';')[0], cb = rb.headers.get('set-cookie').split(';')[0];
    assert.match(ra.headers.get('set-cookie'),/HttpOnly/);
    const create = await post('/api/chess',{action:'create'},ca);
    const { id } = await create.json();
    const stream = await fetch(base+'/api/games/'+id+'/events',{headers:{Cookie:ca}});
    assert.equal(stream.status,200);
    reader = stream.body.getReader();
    const initial = new TextDecoder().decode((await reader.read()).value);
    assert.match(initial,/waiting/);
    await post('/api/chess',{action:'join',id},cb);
    const update = new TextDecoder().decode((await reader.read()).value);
    assert.match(update,/active/);
    assert.equal((await post('/api/chess',{action:'profile'})).status,401);
  } finally {
    if (reader) await reader.cancel();
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    s.close();
  }
});

test('recovery key is single use and rotation invalidates old keys', () => {
  const s = createStore();
  try {
    const a = s.createSession();
    const first = s.action(a.id,{action:'recovery'}).key;
    const second = s.action(a.id,{action:'recovery'}).key;
    assert.throws(() => s.recover(first));
    const restored = s.recover(second);
    assert.equal(restored.id,a.id);
    assert.equal(s.session(restored.token),a.id);
    assert.throws(() => s.recover(second));
  } finally { s.close(); }
});

test('draw agreement and cancelled rooms', () => {
  const s = createStore();
  try {
    const a = s.createSession(), b = s.createSession();
    const { id } = s.action(a.id,{action:'create'});
    assert.throws(() => s.action(b.id,{action:'cancel',id}));
    s.action(b.id,{action:'join',id});
    s.action(a.id,{action:'offer_draw',id});
    assert.throws(() => s.action(a.id,{action:'accept_draw',id}));
    s.action(b.id,{action:'accept_draw',id});
    assert.equal(s.getGame(id,a.id).outcome,'draw');
    assert.equal(s.profile(a.id).draws,1);
    const room = s.action(a.id,{action:'create'});
    s.action(a.id,{action:'cancel',id:room.id});
    assert.throws(() => s.action(b.id,{action:'join',id:room.id}));
  } finally { s.close(); }
});
