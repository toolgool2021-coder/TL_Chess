import { visibleSkin } from './skin-policy.js';
const names={k:'King',q:'Queen',r:'Rook',b:'Bishop',n:'Knight',p:'Pawn'};
const glyphs={
  w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},
  b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}
};
export const BUILTIN_SKINS=[
  {id:'classic',name:'Классика'},
  {id:'outline',name:'Контур'},
  {id:'graphite',name:'Графит'},
  {id:'amethyst',name:'Аметист'},
  {id:'sapphire',name:'Сапфир'},
  {id:'nebula',name:'Туманность'},
  {id:'glitch',name:'Глитч'},
  {id:'toxic',name:'Токсин'},
  {id:'hologram',name:'Голограмма'},
  {id:'obsidian',name:'Обсидиан'},
  {id:'gold',name:'Золото'},
  {id:'ruby',name:'Рубин'},
  {id:'frost',name:'Лёд'},
  {id:'crimson',name:'Алый кристалл'},
  {id:'mint',name:'Мятный неон'}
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
  const flatName=skin==='classic' || ['outline','graphite','amethyst'].includes(skin) ? name+'_'+(color==='w'?'W':'B')+'_default.webp'
    : ['pixel','sapphire'].includes(skin) ? name+'_'+(color==='w'?'W':'B')+'_Skin_1.webp'
    : ['ornament','ruby'].includes(skin) ? name+'_Skin_2.webp' : null;
  const flatUrl=flatName&&flat['../image/optimized/pieces/'+flatName];
  if(flatUrl) return {url:flatUrl,darken:['ornament','ruby'].includes(skin)&&color==='b'};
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
    img.className='chess-piece'+(art.blackFilter?' classic-black':'')+(art.ornamentBlack?' ornament-black':'')+(art.darken?' custom-dark':'')+(builtin && !['classic','sapphire','ruby'].includes(skin)?' art-style-'+skin:'');
    if(art.darken) img.style.filter='brightness(.42) saturate(.85) contrast(1.15) drop-shadow(0 2px 1px #0005)';
    return img;
  }
  const span=document.createElement('span');
  span.className='chess-piece piece-glyph '+(piece.color==='w'?'glyph-white':'glyph-black')+
    (skin!=='classic' && BUILTIN_SKINS.some(s=>s.id===skin)?' glyph-style-'+skin:'');
  span.textContent=glyphs[piece.color][piece.type]+'\uFE0E';
  span.setAttribute('aria-hidden','true');
  return span;
}
