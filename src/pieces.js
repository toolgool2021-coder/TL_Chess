import { visibleSkin } from './skin-policy.js';
const names={k:'King',q:'Queen',r:'Rook',b:'Bishop',n:'Knight',p:'Pawn'};
const glyphs={
  w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},
  b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}
};
const sets=import.meta.glob('../image/pieces/*/*/*.{png,webp,svg}',{eager:true,query:'?url',import:'default'});
const legacy=import.meta.glob('../image/*_{default,Skin_1}.{png,webp,svg}',{eager:true,query:'?url',import:'default'});
export function availableSkins() {
  const ids=new Set(['classic']);
  for(const path of Object.keys(sets)) {
    const id=path.split('/')[3];
    if(/^[a-z0-9_-]+$/.test(id)) ids.add(id);
  }
  if(Object.keys(legacy).some(p=>p.includes('_Skin_1.'))) ids.add('blue');
  return [...ids];
}
function findImage(type,color,skin) {
  const name=names[type], side=color==='w'?'white':'black';
  for(const ext of ['png','webp','svg']) {
    const url=sets['../image/pieces/'+skin+'/'+side+'/'+name+'.'+ext];
    if(url) return {url,blackFilter:false};
  }
  if(skin==='blue' && color==='b') {
    for(const ext of ['png','webp','svg']) {
      const url=legacy['../image/'+name+'_Skin_1.'+ext];
      if(url) return {url,blackFilter:false};
    }
  }
  if(skin==='classic') {
    for(const ext of ['png','webp','svg']) {
      const url=legacy['../image/'+name+'_default.'+ext];
      if(url) return {url,blackFilter:color==='b'};
    }
  }
  return null;
}
export function pieceImage(piece,selected='classic',ownColor=null) {
  const skin=visibleSkin(piece.color,selected,ownColor);
  const art=findImage(piece.type,piece.color,skin) || (skin!=='classic' ? findImage(piece.type,piece.color,'classic') : null);
  if(art) {
    const img=document.createElement('img');
    img.src=art.url;img.alt='';img.draggable=false;
    img.className='chess-piece'+(art.blackFilter?' classic-black':'');
    return img;
  }
  const span=document.createElement('span');
  span.className='chess-piece piece-glyph '+(piece.color==='w'?'glyph-white':'glyph-black');
  span.textContent=glyphs[piece.color][piece.type]+'\uFE0E';
  span.setAttribute('aria-hidden','true');
  return span;
}
