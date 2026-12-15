// Same-origin transport. Session credentials stay in an HttpOnly cookie.
export function createChessClient() {
  let sessionPromise, healthPromise;
  async function json(path, options = {}) {
    const response = await fetch(path, { credentials:'same-origin', ...options,
      headers:{ 'Content-Type':'application/json', ...options.headers } });
    if (!(response.headers.get('content-type') || '').includes('application/json'))
      throw Object.assign(new Error('Сервер не подключён. Локальная тренировка доступна.'), { code:'server/unavailable' });
    const data = await response.json();
    if (!response.ok) throw Object.assign(new Error(data.error || 'Ошибка сервера'), { code:'server/'+response.status });
    return data;
  }
  function health() {
    if (!healthPromise) healthPromise = json('/api/health').then(x => !!x.ok).catch(() => false);
    return healthPromise;
  }
  function signIn() {
    if (!sessionPromise) sessionPromise = json('/api/session',{ method:'POST', body:'{}' })
      .then(s => ({ uid:s.id, profile:s.profile }))
      .catch(e => { sessionPromise = null; throw e; });
    return sessionPromise;
  }
  async function request(action, data = {}) {
    await signIn();
    return json('/api/chess',{ method:'POST', body:JSON.stringify({ ...data, action }) });
  }
  function watchGame(id, callback, error) {
    const stream = new EventSource('/api/games/'+encodeURIComponent(id)+'/events');
    stream.onmessage = e => { try { callback(JSON.parse(e.data)); } catch (err) { error?.(err); } };
    stream.onerror = () => error?.(Object.assign(new Error('Связь потеряна. Переподключаемся.'), { code:'server/connection' }));
    return () => stream.close();
  }
  function watchLeaderboard(callback, error) {
    let stopped = false;
    const refresh = async () => {
      if (!await health()) { if (!stopped) error?.(); return; }
      try { const rows = await json('/api/leaderboard'); if (!stopped) callback(rows); }
      catch (e) { if (!stopped) error?.(e); }
    };
    refresh(); const timer = setInterval(refresh,30000);
    return () => { stopped = true; clearInterval(timer); };
  }
  async function metric(event) {
    await signIn(); return json('/api/metrics',{ method:'POST', body:JSON.stringify({event}) });
  }
  async function recover(key) {
    const result = await json('/api/recover',{ method:'POST', body:JSON.stringify({key}) });
    sessionPromise = null;
    return result;
  }
  return { health, signIn, request, watchGame, watchLeaderboard, metric, recover };
}
