export const MOVE_EFFECTS=[
  {id:'classic',name:'Классический',description:'Мягкое движение без следа'},
  {id:'soft',name:'Мягкий след',description:'Лёгкое свечение за фигурой'},
  {id:'comet',name:'Комета',description:'Яркий хвост с искрами'},
  {id:'spark',name:'Звёзды',description:'Рассыпающиеся звёздочки'},
  {id:'neon',name:'Неон',description:'Цветная световая полоса'},
  {id:'ink',name:'Чернила',description:'Тёмные плавные частицы'},
  {id:'ribbon',name:'Лента',description:'Переливающийся след по траектории'},
  {id:'portal',name:'Портал',description:'Фиолетовые искры и вспышка на клетке'},
  {id:'aurora',name:'Северное сияние',description:'Бирюзово-фиолетовое мерцание по траектории'},
  {id:'embers',name:'Угольки',description:'Тёплые искры медленно гаснут за фигурой'},
  {id:'lightning',name:'Молния',description:'Резкие электрические импульсы вдоль хода'}
];
export const CAPTURE_EFFECTS=[
  {id:'burst',name:'Искры',description:'Световой импульс прямо на клетке взятия'},
  {id:'shards',name:'Осколки',description:'Несколько фрагментов разлетаются от снятой фигуры'},
  {id:'vortex',name:'Вихрь',description:'Короткое кольцо закручивается вокруг клетки'},
  {id:'glitch',name:'Глитч',description:'Цветовой сдвиг и цифровой распад фигуры'},
  {id:'pulse',name:'Импульс',description:'Мягкая волна расходится от точки взятия'}
];
export function effectId(id) {
  return MOVE_EFFECTS.some(e=>e.id===id)?id:'soft';
}
export function captureEffectId(id) {
  return CAPTURE_EFFECTS.some(e=>e.id===id)?id:'burst';
}
export function trailPoints(from,to,count) {
  return Array.from({length:count},(_,i)=>{
    const t=(i+1)/(count+1);
    return {x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t,t};
  });
}
export function playTrail(stage,from,to,id,duration=220) {
  id=effectId(id);
  if(id==='classic' || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  stage.querySelectorAll('.move-trail').forEach(el=>el.remove());
  const layer=document.createElement('div');layer.className='move-trail trail-'+id;layer.setAttribute('aria-hidden','true');
  stage.append(layer);
  const size=Math.max(4,Math.min(18,stage.getBoundingClientRect().width/48));
  const count=id==='neon'||id==='portal'?16:id==='spark'?18:id==='ribbon'?22:12;
  const animations=[];
  for(const [i,p] of trailPoints(from,to,count).entries()) {
    const el=document.createElement('i');el.className='trail-particle';
    const wave=Math.sin(i*2.4)*size*(id==='spark'||id==='ink'?1.7:.45);
    const dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy)||1;
    const x=p.x-dy/len*wave,y=p.y+dx/len*wave;
    el.style.left=x+'px';el.style.top=y+'px';
    const s=size*(.5+p.t*.7);
    el.style.width=s+'px';el.style.height=s+'px';
    if(id==='spark'||id==='portal') el.textContent=id==='portal'?'✧':'✦';
    if(id==='embers')el.textContent='✦';
    if(id==='lightning')el.textContent='ϟ';
    layer.append(el);
    const a=el.animate([
      {opacity:0,transform:'translate(-50%,-50%) scale(.35)'},
      {opacity:.9,transform:'translate(-50%,-50%) scale(1)',offset:.22},
      {opacity:0,transform:'translate(-50%,-50%) scale(.15)'}
    ],{duration:id==='ink'?430:330,delay:p.t*duration,easing:'ease-out',fill:'both'});
    animations.push(a.finished.catch(()=>{}));
  }
  Promise.all(animations).then(()=>layer.remove());
}
export function playCapture(stage,rect,id='burst') {
  id=captureEffectId(id);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
  const bounds=stage.getBoundingClientRect();
  const burst=document.createElement('div');
  burst.className='capture-burst capture-'+id;
  burst.setAttribute('aria-hidden','true');
  burst.style.left=(rect.left+rect.width/2-bounds.left)+'px';
  burst.style.top=(rect.top+rect.height/2-bounds.top)+'px';
  stage.append(burst);
  const glyphs=id==='shards'?['◆','◇','✦','◆','◇','✦']:
    id==='glitch'?['▰','▱','▰','▱','▰','▱']:['✦','✧','✦','✧','✦','✧'];
  for(let i=0;i<glyphs.length;i++) {
    const particle=document.createElement('i');
    particle.className='capture-spark';particle.textContent=glyphs[i];
    const angle=(Math.PI*2*i/glyphs.length)+Math.PI/6;
    const distance=rect.width*(id==='shards'?.62:.48);
    const dx=Math.cos(angle)*distance,dy=Math.sin(angle)*distance;
    burst.append(particle);
    particle.animate([
      {opacity:0,transform:'translate(-50%,-50%) scale(.25)'},
      {opacity:1,offset:.18,transform:'translate(-50%,-50%) scale(1)'},
      {opacity:0,transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.12) rotate(140deg)`}
    ],{duration:id==='vortex'?660:470,delay:i*16,easing:'cubic-bezier(.16,.72,.25,1)',fill:'both'});
  }
  burst.animate([{opacity:1,scale:.4},{opacity:0,scale:id==='pulse'?2:1.45}],
    {duration:id==='glitch'?420:560,easing:'ease-out',fill:'both'}).finished.catch(()=>{}).finally(()=>burst.remove());
}
export function stagePoint(stage,rect) {
  const bounds=stage.getBoundingClientRect();
  return {x:rect.left+rect.width/2-bounds.left,y:rect.top+rect.height/2-bounds.top};
}
