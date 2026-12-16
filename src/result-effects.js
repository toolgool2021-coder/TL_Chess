export function playResultEffect(stage,kind,style) {
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  stage.querySelectorAll('.result-fx').forEach(el=>el.remove());
  const layer=document.createElement('div');layer.className='result-fx result-'+style;layer.setAttribute('aria-hidden','true');
  stage.append(layer);
  const width=stage.clientWidth,height=stage.clientHeight,items=[];
  const win=kind==='win';
  const count=style==='stars'||style==='rain'?28:style==='royal'?20:12;
  for(let i=0;i<count;i++) {
    const p=document.createElement('i');p.className='result-particle';
    const symbol={royal:'♛',stars:'✦',prism:'◆',burst:'✧',aurora:'✦',rain:'·',frost:'❄',ash:'·',void:'●'}[style]||'';
    p.textContent=symbol;
    const x=(i*73%101)/100*width, y=(i*37%71)/100*height;
    p.style.left=x+'px';p.style.top=y+'px';layer.append(p);
    const dy=win?height*(.15+(i%5)*.045):height*.12;
    const a=p.animate([{opacity:0,transform:'translateY(-15px) scale(.5)'},
      {opacity:.9,offset:.2},{opacity:0,transform:'translateY('+dy+'px) rotate('+((i%2?1:-1)*80)+'deg) scale(.4)'}],
      {duration:850+(i%4)*100,delay:(i%6)*45,easing:'ease-out',fill:'both'});
    items.push(a.finished.catch(()=>{}));
  }
  Promise.all(items).then(()=>layer.remove());
}
