import { visibleSkin } from './skin-policy.js';
const names={k:'King',q:'Queen',r:'Rook',b:'Bishop',n:'Knight',p:'Pawn'};
const glyphs={
  w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},
  b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}
};
export const BUILTIN_SKINS=[
  {id:'classic',name:'Классика'},
  {id:'pixel',name:'Пиксель'},
  {id:'ornament',name:'Орнамент'},
  {id:'outline',name:'Контур'},
  {id:'graphite',name:'Графит'},
  {id:'amethyst',name:'Аметист'}
];
export function skinName(id) {
  return BUILTIN_SKINS.find(s=>s.id===id)?.name || (id==='blue'?'Синий':id.replace(/[_-]/g,' '));
}
const flat=import.meta.glob('../image/optimized/pieces/*.webp',{eager:true,query:'?url',import:'default'});
const sets=import.meta.glob('../image/pieces/*/*/*.{png,webp,svg}',{eager:true,query:'?url',import:'default'});
const legacy=import.meta.glob('../image/*_{default,Skin_1}.{png,webp,svg}',{eager:true,query:'?url',import:'default'});
export function availableSkins() {
  const ids=new Set(BUILTIN_SKINS.map(s=>s.id));
  for(const path of Object.keys(sets)) {
    const id=path.split('/')[3];
    if(/^[a-z0-9_-]+$/.test(id)) ids.add(id);
  }
  if(Object.keys(legacy).some(p=>p.includes('_Skin_1.'))) ids.add('blue');
  return [...ids];
}
function findImage(type,color,skin) {
  const name=names[type], side=color==='w'?'white':'black';
  const prefix='../image/optimized/pieces/'+name+'_';
  const flatName=skin==='classic' || ['outline','graphite','amethyst'].includes(skin) ? (color==='w'?'W':'B')+'_default'
    : skin==='pixel' ? (color==='w'?'W':'B')+'_Skin_1' : skin==='ornament' ? 'Skin_2' : null;
  const flatUrl=flatName && flat[prefix+flatName+'.webp'];
  if(flatUrl) return {url:flatUrl,blackFilter:false,ornamentBlack:skin==='ornament' && color==='b'};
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
  const builtin=BUILTIN_SKINS.some(s=>s.id===skin);
  const art=findImage(piece.type,piece.color,skin) || (skin!=='classic' ? findImage(piece.type,piece.color,'classic') : null);
  if(art) {
    const img=document.createElement('img');
    img.src=art.url;img.alt='';img.draggable=false;
    img.className='chess-piece'+(art.blackFilter?' classic-black':'')+(art.ornamentBlack?' ornament-black':'')+(builtin && ['outline','graphite','amethyst'].includes(skin)?' art-style-'+skin:'');
    return img;
  }
  const span=document.createElement('span');
  span.className='chess-piece piece-glyph '+(piece.color==='w'?'glyph-white':'glyph-black')+
    (skin!=='classic' && BUILTIN_SKINS.some(s=>s.id===skin)?' glyph-style-'+skin:'');
  span.textContent=glyphs[piece.color][piece.type]+'\uFE0E';
  span.setAttribute('aria-hidden','true');
  return span;
}
