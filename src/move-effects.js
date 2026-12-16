export const MOVE_EFFECTS=[
  {id:'classic',name:'Классический',description:'Мягкое движение без следа'},
  {id:'soft',name:'Мягкий след',description:'Лёгкое свечение за фигурой'},
  {id:'comet',name:'Комета',description:'Яркий хвост с искрами'},
  {id:'spark',name:'Звёзды',description:'Рассыпающиеся звёздочки'},
  {id:'neon',name:'Неон',description:'Цветная световая полоса'},
  {id:'ink',name:'Чернила',description:'Тёмные плавные частицы'},
  {id:'ribbon',name:'Лента',description:'Переливающийся след по траектории'},
  {id:'portal',name:'Портал',description:'Фиолетовые искры и вспышка на клетке'}
];
export function effectId(id) {
  return MOVE_EFFECTS.some(e=>e.id===id)?id:'soft';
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
export function stagePoint(stage,rect) {
  const bounds=stage.getBoundingClientRect();
  return {x:rect.left+rect.width/2-bounds.left,y:rect.top+rect.height/2-bounds.top};
}
