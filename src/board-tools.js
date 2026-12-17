import {ARROW_COLORS,CLASSIFICATIONS,arrowPath,squarePoint} from './annotations.js';
const NS='http://www.w3.org/2000/svg';
function node(tag,attrs={}) {
  const el=document.createElementNS(NS,tag);
  for(const [k,v] of Object.entries(attrs)) el.setAttribute(k,String(v));
  return el;
}
// A badge stays in the upper left of its square in either board orientation.
export function badgePoint(square,flipped=false) {
  const p=squarePoint(square,flipped);
  return {x:p.x-29,y:p.y-29};
}
export function boardTools({board,overlay,getContext,onChange}) {
  let enabled=false,color='green',mode='arrow',markId='best',start=null,drag=null,preview=null,suppress=false;
  const drawings=new Map(),badges=new Map();
  function squareAt(e) {
    const r=board.getBoundingClientRect();
    const x=Math.floor((e.clientX-r.left)/r.width*8),y=Math.floor((e.clientY-r.top)/r.height*8);
    if(x<0||x>7||y<0||y>7) return null;
    return getContext().flipped ? 'hgfedcba'[x]+String(y+1) : 'abcdefgh'[x]+String(8-y);
  }
  function collection(map,make) {
    const key=getContext().key;
    if(!map.has(key)) map.set(key,make());
    return map.get(key);
  }
  const list=()=>collection(drawings,()=>[]);
  const placed=()=>collection(badges,()=>new Map());
  function add(from,to) {
    if(!from||!to) return;
    const items=list(),i=items.findIndex(a=>a.from===from&&a.to===to&&a.color===color);
    if(i>=0) items.splice(i,1); else items.push({from,to,color});
    render();
  }
  function place(square) {
    if(!square) return;
    if(placed().get(square)===markId) placed().delete(square);
    else placed().set(square,markId);
    render();
  }
  function arrow(a,flipped,engine=false,grade='best',showBadge=true) {
    const mark=engine?CLASSIFICATIONS.find(x=>x.id===grade)||CLASSIFICATIONS.find(x=>x.id==='best'):null;
    const c=engine?(mark?.color||'#78b84a'):ARROW_COLORS[a.color];
    if(a.from===a.to) {
      const p=squarePoint(a.from,flipped);
      overlay.append(node('circle',{cx:p.x,cy:p.y,r:31,fill:c,opacity:.34,stroke:c,'stroke-width':4}));
      return;
    }
    const from=squarePoint(a.from,flipped),to=squarePoint(a.to,flipped);
    const dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
    const px=-uy,py=ux,start={x:from.x+ux*17,y:from.y+uy*17},tip={x:to.x-ux*21,y:to.y-uy*21};
    const base={x:tip.x-ux*28,y:tip.y-uy*28},half=engine?5.5:6.5,head=engine?16:18;
    const pts=[
      [start.x+px*half,start.y+py*half],[base.x+px*half,base.y+py*half],
      [base.x+px*head,base.y+py*head],[tip.x,tip.y],
      [base.x-px*head,base.y-py*head],[base.x-px*half,base.y-py*half],
      [start.x-px*half,start.y-py*half]
    ];
    const d='M '+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L ')+' Z';
    overlay.append(node('path',{d,fill:c,stroke:'#11111c','stroke-width':2,'stroke-linejoin':'round',opacity:engine ? 0.94 : 0.84}));
    if(engine&&showBadge) engineBadge(mark);
  }
  function engineBadge(mark) {
    if(!mark)return;
    const g=node('g',{class:'engine-arrow-badge'});
    g.append(node('rect',{x:260,y:14,width:280,height:54,rx:25,fill:'#171622',stroke:mark.color,'stroke-width':3,opacity:.97}));
    if(mark.image) g.append(node('image',{href:mark.image,x:270,y:19,width:44,height:44}));
    else {
      g.append(node('circle',{cx:292,cy:41,r:17,fill:mark.color}));
      const symbol=node('text',{x:292,y:48,'text-anchor':'middle',fill:'#fff','font-size':23,'font-weight':900,stroke:'none'});
      symbol.textContent=mark.symbol;g.append(symbol);
    }
    const label=node('text',{x:325,y:48,fill:'#f4f0ff','font-size':20,'font-weight':750,stroke:'none'});
    label.textContent=mark.label+' ход';g.append(label);overlay.append(g);
  }
  function badge(id,square,flipped,titleText='',rank=0) {
    const mark=CLASSIFICATIONS.find(x=>x.id===id);
    if(!mark || !square) return;
    const {x,y}=badgePoint(square,flipped),g=node('g');
    if(titleText){const title=node('title');title.textContent=titleText;g.append(title);}
    if(mark.image) g.append(node('image',{href:mark.image,x:x-22,y:y-22,width:44,height:44}));
    else {
      g.append(node('circle',{cx:x,cy:y,r:18,fill:mark.color,stroke:'#fff','stroke-width':2}));
      const t=node('text',{x,y:y+6,'text-anchor':'middle',fill:'#fff','font-size':mark.symbol.length>1?17:23,'font-weight':800,stroke:'none'});
      t.textContent=mark.symbol;g.append(t);
    }
    if(rank){g.append(node('circle',{cx:x+15,cy:y+15,r:10,fill:'#151421',stroke:'#fff','stroke-width':2}));const n=node('text',{x:x+15,y:y+19,'text-anchor':'middle',fill:'#fff','font-size':11,'font-weight':900,stroke:'none'});n.textContent=String(rank);g.append(n);}
    overlay.append(g);
  }
  function render() {
    const ctx=getContext(),defs=node('defs');
    for(const [name,c] of [...Object.entries(ARROW_COLORS),['engine','#41d38a']]) {
      const m=node('marker',{id:'arrow-'+name,viewBox:'0 0 12 12',refX:10,refY:6,markerWidth:2,markerHeight:2,orient:'auto',markerUnits:'strokeWidth'});
      m.append(node('path',{d:'M 0 0 L 12 6 L 0 12 L 3 6 Z',fill:c}));defs.append(m);
    }
    overlay.replaceChildren(defs);
    const clearButton=document.getElementById('clear-arrows');
    if(clearButton) {
      const saved=drawings.get(ctx.key),savedMarks=badges.get(ctx.key);
      clearButton.disabled=!(saved?.length||savedMarks?.size);
    }
    for(const a of list()) arrow(a,ctx.flipped);
    if(preview) arrow(preview,ctx.flipped);
    if(ctx.candidates?.length){
      ctx.candidates.forEach((c,index)=>arrow(c,ctx.flipped,true,c.mark,false));
      ctx.candidates.forEach((c,index)=>badge(c.mark,c.to,ctx.flipped,c.title,index+1));
    } else if(ctx.hint && /^[a-h][1-8][a-h][1-8]/.test(ctx.hint))
      arrow({from:ctx.hint.slice(0,2),to:ctx.hint.slice(2,4)},ctx.flipped,true,ctx.hintMark||'best');
    if(ctx.mark && ctx.last) badge(ctx.mark,ctx.last,ctx.flipped);
    for(const [square,id] of placed()) badge(id,square,ctx.flipped);
  }
  board.addEventListener('contextmenu',e=>e.preventDefault());
  board.addEventListener('pointerdown',e=>{
    if(!enabled && e.button!==2) return;
    const sq=squareAt(e);if(!sq) return;
    e.preventDefault();drag={sq,x:e.clientX,y:e.clientY,button:e.button};
    board.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove',e=>{
    if(!drag || (mode==='mark' && drag.button!==2)) return;
    const sq=squareAt(e);
    if(sq && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7) {
      preview={from:drag.sq,to:sq,color};render();
    }
  });
  board.addEventListener('pointerup',e=>{
    if(!drag) return;
    const d=drag,sq=squareAt(e);drag=null;preview=null;suppress=true;
    setTimeout(()=>{suppress=false},0);
    if(!sq) {render();return;}
    if(mode==='mark' && d.button!==2) {place(sq);start=null;return;}
    const moved=Math.hypot(e.clientX-d.x,e.clientY-d.y)>7;
    if(moved || d.button===2) {add(d.sq,sq);start=null;}
    else if(start) {add(start,sq);start=null;}
    else {start=sq;preview={from:sq,to:sq,color};render();}
  });
  board.addEventListener('pointercancel',()=>{drag=null;preview=null;render();});
  board.addEventListener('click',e=>{
    if(suppress){e.preventDefault();e.stopImmediatePropagation();return;}
    if(enabled && e.detail===0) {
      const sq=e.target.closest('[data-square]')?.dataset.square;
      if(!sq) return;
      e.preventDefault();e.stopImmediatePropagation();
      if(mode==='mark') {place(sq);return;}
      if(start) {add(start,sq);start=null;preview=null;render();}
      else {start=sq;preview={from:sq,to:sq,color};render();}
    }
  },true);
  return {
    render,
    toggle() {
      enabled=!enabled;start=null;preview=null;
      board.classList.toggle('drawing',enabled);
      document.getElementById('draw-toggle').setAttribute('aria-pressed',String(enabled));
      document.getElementById('draw-tools').hidden=!enabled;
      onChange?.(enabled);render();return enabled;
    },
    color(c) {if(ARROW_COLORS[c]) {color=c;mode='arrow';start=null;preview=null;render();}},
    mark(id) {if(CLASSIFICATIONS.some(m=>m.id===id)) {markId=id;mode='mark';start=null;preview=null;render();}},
    clear() {drawings.delete(getContext().key);badges.delete(getContext().key);start=null;preview=null;render();}
  };
}
