export function normalizeUsername(value) {
  const name=String(value||'').trim().replace(/^@/,'').toLowerCase();
  if(!/^[a-z0-9_]{3,20}$/.test(name)) throw new Error('Юзернейм должен содержать 3–20 латинских букв, цифр или _.');
  return name;
}
export function imageUrl(value) {
  const raw=String(value||'').trim();
  if(!raw) return '';
  let url;
  try { url=new URL(raw); } catch { throw new Error('Укажи прямую HTTPS-ссылку на изображение.'); }
  if(raw.length>1000 || url.protocol!=='https:' || url.username || url.password || url.port ||
    !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(url.hostname) || /^(?:\d+\.)+\d+$/.test(url.hostname))
    throw new Error('Укажи прямую HTTPS-ссылку на изображение.');
  return url.href;
}
export function verifyImage(url) {
  if(!url) return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.referrerPolicy='no-referrer';
    const finish=ok=>{
      clearTimeout(timer); img.onload=null; img.onerror=null;
      ok ? resolve() : reject(new Error('По ссылке не удалось открыть изображение.'));
    };
    const timer=setTimeout(()=>finish(false),10000);
    img.onload=()=>finish(img.naturalWidth>0 && img.naturalHeight>0);
    img.onerror=()=>finish(false);
    img.src=url;
  });
}
