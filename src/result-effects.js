export function playResultEffect(stage,kind,style) {
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  stage.querySelectorAll('.result-fx').forEach(el=>el.remove());
  const layer=document.createElement('div');layer.className='result-fx result-'+style+' result-'+kind;layer.setAttribute('aria-hidden','true');
  stage.append(layer);
  const width=stage.clientWidth,height=stage.clientHeight,items=[];
  const win=kind==='win';
  const count=['fireworks','shatter'].includes(style)?88:['stars','rain','burst','prism','nebula','glitch'].includes(style)?72:style==='royal'?56:44;
  for(let i=0;i<count;i++) {
    const p=document.createElement('i');p.className='result-particle';
    const symbol={royal:'♛',stars:'✦',prism:'◆',burst:'✧',aurora:'✦',rain:'·',frost:'❄',ash:'·',void:'●',nebula:'✧',fireworks:'✹',glitch:'╳',shatter:'❖'}[style]||'';
    p.textContent=symbol;
    const x=(i*73%101)/100*width, y=(i*37%71)/100*height;
    p.style.left=x+'px';p.style.top=y+'px';layer.append(p);
    const dx=x-width/2,dy=y-height/2,spin=(i%2?1:-1)*(100+i%5*45);
    const radial=['burst','prism','fireworks','shatter'].includes(style);
    const start=radial?'translate('+(-dx*.7)+'px,'+(-dy*.7)+'px) scale(.25)':'translateY(-18px) scale(.55)';
    const finish=radial
      ?'translate('+(dx*(style==='burst'||style==='fireworks'?1.2:.65))+'px,'+(dy*(style==='burst'||style==='fireworks'?1.2:.65))+'px) rotate('+spin+'deg) scale(.1)'
      :style==='aurora'||style==='nebula'?'translate('+(dx*.22)+'px,'+(-height*.55)+'px) rotate('+spin+'deg) scale(1.25)'
      :style==='void'?'translate(0,-8px) scale(0)'
      :'translate('+(win?dx*.18:dx*.08)+'px,'+(win?height*(.2+(i%5)*.05):height*.16)+'px) rotate('+spin+'deg) scale(.35)';
    const a=p.animate([{opacity:0,transform:start},
      {opacity:.95,transform:radial?'translate(0,0) scale(1)':'translateY(0) scale(1)',offset:.2},
      {opacity:0,transform:finish}],
      {duration:1500+(i%5)*120,delay:(i%12)*42,easing:'cubic-bezier(.12,.72,.18,1)',fill:'both'});
    items.push(a.finished.catch(()=>{}));
  }
  Promise.all(items).then(()=>layer.remove());
}
