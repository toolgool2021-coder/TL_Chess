// Optional image paths are relative to the site root. Add artwork to image/moves/.
export const CLASSIFICATIONS = [
  {id:'brilliant',label:'Блестящий',symbol:'!!',color:'#1bbfae',image:null},
  {id:'great',label:'Отличный',symbol:'!',color:'#59b8e9',image:null},
  {id:'best',label:'Лучший',symbol:'★',color:'#78b84a',image:null},
  {id:'excellent',label:'Превосходный',symbol:'✦',color:'#84b957',image:null},
  {id:'good',label:'Хороший',symbol:'✓',color:'#81a969',image:null},
  {id:'book',label:'Теоретический',symbol:'▤',color:'#ad8861',image:null},
  {id:'inaccuracy',label:'Неточность',symbol:'?!',color:'#e5ae42',image:null},
  {id:'mistake',label:'Ошибка',symbol:'?',color:'#e88642',image:null},
  {id:'blunder',label:'Грубая ошибка',symbol:'??',color:'#dc5555',image:null},
  {id:'miss',label:'Упущенная возможность',symbol:'✕',color:'#dc5555',image:null},
  {id:'forced',label:'Вынужденный',symbol:'→',color:'#8d91a0',image:null},
  {id:'checkmate',label:'Мат',symbol:'#',color:'#dc5555',image:null},
  {id:'draw',label:'Ничья',symbol:'½',color:'#606171',image:null}
];
export const ARROW_COLORS={green:'#64bd54',orange:'#ed9c3c',red:'#e45d5d',blue:'#539ce5'};
export function squarePoint(square,flipped=false) {
  const file='abcdefgh'.indexOf(square[0]), rank=Number(square[1])-1;
  return {x:(flipped?7-file:file)*100+50,y:(flipped?rank:7-rank)*100+50};
}
export function arrowPath(from,to,flipped=false) {
  const a=squarePoint(from,flipped), b=squarePoint(to,flipped);
  const dx=b.x-a.x,dy=b.y-a.y;
  if(!dx&&!dy) return '';
  const knight=(Math.abs(dx)===200&&Math.abs(dy)===100)||(Math.abs(dx)===100&&Math.abs(dy)===200);
  const bend=knight ? (Math.abs(dx)===200?{x:b.x,y:a.y}:{x:a.x,y:b.y}) : null;
  const prev=bend||a, len=Math.hypot(b.x-prev.x,b.y-prev.y);
  const end={x:b.x-(b.x-prev.x)/len*12,y:b.y-(b.y-prev.y)/len*12};
  return 'M '+a.x+' '+a.y+(bend?' L '+bend.x+' '+bend.y:'')+' L '+end.x+' '+end.y;
}
