import './style.css';
import { Chess } from 'chess.js';
import { createChessClient, ADMIN_UID } from './chess-client.js';
import { analyze, analyzePositions, analyzeVariations, checkMoves, playBotMove } from './engine.js';
import { MODES } from './rating.js';
import { boardTools } from './board-tools.js';
import { CLASSIFICATIONS } from './annotations.js';
import './move-art.js';
import { normalizeUsername, imageUrl, verifyImage } from './identity.js';
import { checkedKing, resultFromMoves, resultForPosition } from './game-result.js';
import { pieceImage, availableSkins, skinName } from './pieces.js';
import { BOARD_THEMES,boardTheme,applyBoardTheme } from './board-themes.js';
import { ownPieceColor } from './skin-policy.js';
import { MOVE_EFFECTS,CAPTURE_EFFECTS,effectId,captureEffectId,playTrail,playCapture,stagePoint } from './move-effects.js';
import { REWARDS,RESULT_EFFECTS,PASS_TIERS,levelFor,requiredLevel,unlocked } from './progression.js';
import { playResultEffect } from './result-effects.js';
import { playBoardSound } from './board-preferences.js';

const $ = id => document.getElementById(id);
const client = createChessClient();
let local = new Chess(), user = null, game = null, gameId = null, unsubscribe, pendingMove=null, premoves=[], premovePreview=-1, premoveSending=false;
let selected = null, flipped = false, busy = false;
let localBot=null, botGeneration=0, botAbort=null, botSpeech='';
let metricsEnabled = localStorage.getItem('tl-server-metrics') === 'yes';
let lastPosition = '',lastRenderPly=-1,lastRenderGame='',lastResultFx='';
const skins=availableSkins();
let mySkin=localStorage.getItem('tl-chess-my-skin') || localStorage.getItem('tl-chess-black-skin') || 'classic';
if(!skins.includes(mySkin)) mySkin='classic';
const myColor=()=>ownPieceColor(game,user?.uid,!!game && reviewing?.id===game.id);
let trail=effectId(localStorage.getItem('tl-chess-trail'));
let captureStyle=captureEffectId(localStorage.getItem('tl-chess-capture'));
let winStyle=localStorage.getItem('tl-chess-win') || 'glow',lossStyle=localStorage.getItem('tl-chess-loss') || 'fade';
let nameAnimation=localStorage.getItem('tl-chess-name-animation')||'shimmer';
let nameColor=localStorage.getItem('tl-chess-name-color')||'violet';
let nameLetterEffect=localStorage.getItem('tl-chess-name-letter-effect')||'none';
const NAME_LETTER_EFFECTS=['none','wave','bounce','rainbow','swing','glow','typewriter'];
const BASIC_NAME_LETTER_EFFECTS=['wave','glow'];
const NAME_ANIMATIONS=['shimmer','pulse','float','underline'];
const NAME_PALETTES={
  violet:{name:'Лавандовая',a:'#d9ccff',b:'#fff',c:'#9b7aff',glow:'#a98cff99'},
  cyan:{name:'Ледяная',a:'#b8f4ff',b:'#fff',c:'#48cbe8',glow:'#55dfff99'},
  sunset:{name:'Закат',a:'#ffb36b',b:'#fff0c7',c:'#ff5c8a',glow:'#ff765eaa'},
  gold:{name:'Золото',a:'#ffe58a',b:'#fff9d6',c:'#d79527',glow:'#ffc83d99'},
  emerald:{name:'Изумрудная',a:'#a9ffd3',b:'#effff8',c:'#26b77a',glow:'#39e89c99'},
  sapphire:{name:'Сапфир',a:'#9ccaff',b:'#f0f6ff',c:'#3979ff',glow:'#4d91ff99'},
  ruby:{name:'Рубин',a:'#ffb2c0',b:'#fff0f3',c:'#e53d68',glow:'#ff416c99'},
  aurora:{name:'Полярная',a:'#89ffe4',b:'#e8fff9',c:'#a27bff',glow:'#61ffe2aa'},
  silver:{name:'Серебро',a:'#d6deef',b:'#fff',c:'#8793ad',glow:'#d7e3ff88'},
  crimson:{name:'Кримсон',a:'#ff9d87',b:'#ffe0b7',c:'#d72f55',glow:'#ff523f99'},
  galaxy:{name:'Галактика',a:'#e7aaff',b:'#eff0ff',c:'#6878ff',glow:'#a66dff99'},
  neon:{name:'Неон',a:'#93fff4',b:'#fff',c:'#fb7aff',glow:'#43f4ffaa'}
};
const BASIC_NAME_PALETTES=['violet','cyan'];
if(!NAME_ANIMATIONS.includes(nameAnimation))nameAnimation='shimmer';
if(!NAME_PALETTES[nameColor])nameColor='violet';
function canUseNameAnimation(profile=user?.profile,uid=user?.uid) {return uid===ADMIN_UID||Number(profile?.rating||0)>=1200;}
function updateNameAnimationGate() {
  const select=$('name-animation'),colorSelect=$('name-color'),letterSelect=$('name-letter-effect'),note=$('name-animation-lock'),colorNote=$('name-color-privilege');
  if(!select)return;
  const allowed=canUseNameAnimation(),admin=user?.uid===ADMIN_UID;
  select.disabled=!allowed;
  if(note)note.hidden=allowed;
  if(colorSelect) {
    const tier=admin?'admin':'basic',ids=admin?Object.keys(NAME_PALETTES):BASIC_NAME_PALETTES;
    if(colorSelect.dataset.tier!==tier) {
      colorSelect.replaceChildren(...ids.map(id=>{const option=document.createElement('option');option.value=id;option.textContent=NAME_PALETTES[id].name;return option;}));
      colorSelect.dataset.tier=tier;
    }
    if(user&&!admin&&!BASIC_NAME_PALETTES.includes(nameColor)){nameColor='violet';localStorage.setItem('tl-chess-name-color',nameColor);}
    colorSelect.value=ids.includes(nameColor)?nameColor:'violet';
    colorSelect.disabled=!allowed;
    if(colorNote)colorNote.textContent=admin?'Все 12 раскрасок доступны админу.':'Доступны две базовые раскраски.';
  }
  if(letterSelect){
    const ids=admin?NAME_LETTER_EFFECTS:['none',...BASIC_NAME_LETTER_EFFECTS];
    const tier=admin?'admin':'basic';
    if(letterSelect.dataset.tier!==tier){
      const labels={none:'Без эффекта',wave:'Волна по буквам',bounce:'Прыгающие буквы',rainbow:'Цветовой перелив',swing:'Покачивание',glow:'Свечение по буквам',typewriter:'Мерцание по очереди'};
      letterSelect.replaceChildren(...ids.map(id=>{const option=document.createElement('option');option.value=id;option.textContent=labels[id];return option;}));
      letterSelect.dataset.tier=tier;
    }
    if(!ids.includes(nameLetterEffect))nameLetterEffect='none';
    letterSelect.value=nameLetterEffect;
    letterSelect.disabled=!allowed;
  }
  setNameAnimation($('name-animation-preview'),allowed);
}
function setNameAnimation(el,active) {
  el.classList.remove(...NAME_ANIMATIONS.map(x=>'admin-name-'+x));
  for(const prop of ['--name-a','--name-b','--name-c','--name-glow'])el.style.removeProperty(prop);
  el.querySelectorAll(':scope > .name-letter').forEach(span=>span.replaceWith(document.createTextNode(span.textContent)));
  if(!active)return;
  const palette=NAME_PALETTES[nameColor]||NAME_PALETTES.violet;
  el.style.setProperty('--name-a',palette.a);el.style.setProperty('--name-b',palette.b);
  el.style.setProperty('--name-c',palette.c);el.style.setProperty('--name-glow',palette.glow);
  if(nameAnimation!=='none')el.classList.add('admin-name-'+nameAnimation);
  if(nameLetterEffect!=='none'){
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode())if(walker.currentNode.textContent.trim())nodes.push(walker.currentNode);
    for(const node of nodes){const fragment=document.createDocumentFragment();[...node.textContent].forEach((char,index)=>{const span=document.createElement('span');span.className='name-letter name-letter-'+nameLetterEffect;span.textContent=char;span.style.setProperty('--letter-index',index);fragment.append(span);});node.replaceWith(fragment);}
  }
}
const xp=()=>user?.profile?.xp||0;
const rewardUnlocked=key=>user?.uid===ADMIN_UID||unlocked(key,xp());
const prefs={sound:localStorage.getItem('tl-chess-sound')!=='off',
  coords:localStorage.getItem('tl-chess-coords')!=='off',legal:localStorage.getItem('tl-chess-legal')!=='off'};
let currentView = 'play', panelTab = 'overview', searching = false, searchTimer, ownRoom, reviewing = null, authMode='login',stopLobby;
const playerProfiles=new Map();
let historyPly=null, lastEventKey='', eventTimer, demoEventTimer, captureDemoTimer, captureImpactTimer, settling=false, matchIntroGame='',historyRequestId=0,historyReviewing=false;
const marks=new Map();
const reviewAnalyses=new Map();
let reviewAbort=null;
let hintOn = false, hintAbort, hintMove = '', engineVariations=[], engineFen='', selectedVariation='', checked = new Set(), checking = new Set(), inspectedOpponentTurns=new Map();
const sideName = c => c === 'w' ? 'Белые' : 'Чёрные';
const online = () => !!game;
function ownColor(g=game) {
  if(!g || !user) return '';
  return g.white===user.uid?'w':g.black===user.uid?'b':'';
}
function canQueuePremove(g=game) {
  const color=ownColor(g);
  return !!color && g.status==='active' && g.turn!==color && !g.result && !pendingMove &&
    historyPly===null && reviewing?.id!==g.id;
}
function showPremove() {
  const banner=$('premove-banner');
  const list=$('premove-alternatives');
  const active=premoves.length>0 && premoves[0].id===game?.id;
  banner.hidden=!active;list.replaceChildren();
  if(!active) return;
  $('premove-title').textContent=premoves.length===1?'Премув':'Варианты премува · '+premoves.length;
  $('premove-label').textContent='Предпросмотр варианта '+(premovePreview+1)+'. После ответа сработает первый допустимый.';
  premoves.forEach((p,index)=>{
    const row=document.createElement('div');row.className='premove-option';
    const preview=document.createElement('button');preview.type='button';preview.className='premove-choice';
    preview.setAttribute('aria-pressed',String(premovePreview===index));
    preview.textContent=(index+1)+'. '+p.from+' → '+p.to;
    preview.title='Показать позицию после этого варианта';
    preview.onclick=()=>{premovePreview=index;render();};
    const remove=document.createElement('button');remove.type='button';remove.className='premove-remove';remove.setAttribute('aria-label','Убрать вариант '+(index+1));remove.textContent='×';
    remove.onclick=()=>{
      premoves.splice(index,1);
      if(!premoves.length) premovePreview=-1;
      else if(premovePreview===index) premovePreview=Math.min(index,premoves.length-1);
      else if(premovePreview>index) premovePreview--;
      selected=null;render();
    };
    row.append(preview,remove);list.append(row);
  });
}
function clearPremove(message='') {
  premoves=[];premovePreview=-1;selected=null;
  if(message) notice(message);
  showPremove();
}
async function playPremove(g,alternatives) {
  if(premoveSending || premoves!==alternatives || !ownColor(g) || g.status!=='active' || g.turn!==ownColor(g) ||
    historyPly!==null || reviewing?.id===g.id || g.moves.length<=alternatives[0].baseCount) return;
  const chess=new Chess(g.fen);
  const legalMoves=chess.moves({verbose:true});
  const chosen=alternatives.map(p=>({p,move:legalMoves.find(m=>m.from===p.from&&m.to===p.to)})).find(x=>x.move);
  if(!chosen) { clearPremove('Варианты премува стали невозможны после хода соперника.'); render(); return; }
  const move={from:chosen.p.from,to:chosen.p.to,...(chosen.move.promotion?{promotion:'q'}:{})};
  const played=chess.move(move);
  clearPremove();
  const pending={id:g.id,baseCount:g.moves.length,move:{from:played.from,to:played.to,promotion:played.promotion||''},san:played.san};
  pendingMove=pending;busy=true;premoveSending=true;render();
  try {
    await client.request('move',{id:g.id,move});
    if(pendingMove===pending) { game=await client.request('get',{id:g.id});pendingMove=null;render(); }
    notice();
  } catch(e) {
    if(pendingMove===pending) {pendingMove=null;render();}
    throw e;
  } finally {busy=false;premoveSending=false;}
}
function allMoves() {
  const moves=game ? game.moves : local.history({verbose:true});
  return game&&pendingMove?.id===game.id ? [...moves,pendingMove.move] : moves;
}
function position() {
  if(historyPly===null) {
    if(!game) return local;
    const live=new Chess(game.fen);
    if(pendingMove?.id===game.id) live.move(pendingMove.move);
    return live;
  }
  const c=new Chess();
  for(const m of allMoves().slice(0,historyPly)) c.move({from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})});
  return c;
}
const markKey=()=>game?.id||'local';
function currentPly() {return historyPly===null?allMoves().length:historyPly;}
function reviewKey() {return game?.id||'local:'+local.history().join(' ');}
function reviewLabels(key=reviewKey()) {
  if(user?.uid!==ADMIN_UID)return null;
  let labels=reviewAnalyses.get(key);
  if(!labels){try{labels=JSON.parse(localStorage.getItem('tl-chess-engine-review:v2:'+key)||'null');if(Array.isArray(labels))reviewAnalyses.set(key,labels);}catch{}}
  return labels;
}
function canAnalyzeReview() {const admin=user?.uid===ADMIN_UID;const activeAdmin=admin&&game?.status==='active'&&(game.white===user.uid||game.black===user.uid);return admin&&allMoves().length>0&&(!game||game.status==='finished'||activeAdmin||(historyReviewing&&game.status==='review'));}
function engineScore(result) {if(!result)return 0;if(result.mate!==null)return result.mate>0?100000-Math.min(99,Math.abs(result.mate))*1000:-100000+Math.min(99,Math.abs(result.mate))*1000;return result.scoreCp||0;}
function classifyEngineMove(before,after,move,forced,afterPosition) {
  const loss=Math.max(0,Math.round(engineScore(before)+engineScore(after)));
  const exact=before?.bestMove===move.from+move.to+(move.promotion||'');
  const response=after?.bestMove||'',reply=afterPosition?.moves({verbose:true}).find(m=>m.from===response.slice(0,2)&&m.to===response.slice(2,4));
  const pieceValue={p:100,n:320,b:330,r:500,q:900,k:20000};
  const netMaterialOffered=pieceValue[move.piece]-(move.captured?pieceValue[move.captured]:0);
  const sacrificed=move.piece!=='p'&&netMaterialOffered>=250&&reply?.to===move.to&&reply.captured===move.piece;
  let id='blunder';
  if(forced) id='forced';
  else if(exact&&loss<=10&&sacrificed) id='brilliant';
  else if(exact) id='best';
  else if(loss<=10) id='great';
  else if(loss<=25) id='excellent';
  else if(loss<=50) id='good';
  else if(loss<=100) id='inaccuracy';
  else if(loss<=200) id='mistake';
  return {id,loss,bestMove:before?.bestMove||''};
}
function engineAllowed() {
  if(user?.uid!==ADMIN_UID) return false;
  if(!game) return true;
  const participant=game.white===user.uid||game.black===user.uid;
  const adminReview=reviewing?.id===game.id;
  return game.status==='finished' || (game.status==='active'&&(participant||adminReview)) ||
    (game.status==='review'&&adminReview);
}
const tools=boardTools({board:$('board'),overlay:$('board-overlay'),getContext:()=>{
  const ply=currentPly(),m=allMoves()[ply-1],fen=position().fen();
  const analysisCurrent=hintOn&&engineAllowed()&&engineFen===fen;
  const chosen=analysisCurrent?engineVariations.find(v=>v.bestMove===hintMove):null,best=Math.max(-100000,...engineVariations.map(variationScore));
  const chosenIndex=engineVariations.indexOf(chosen),hintMark=chosen?variationMark(chosen,chosenIndex,best,fen)?.id:'best';
  const candidates=analysisCurrent?engineVariations.map((v,index)=>{
    const move=new Chess(fen).move({from:v.bestMove.slice(0,2),to:v.bestMove.slice(2,4),...(v.bestMove.length>4?{promotion:v.bestMove[4]}:{})});
    const mark=variationMark(v,index,best,fen);
    return move?{from:move.from,to:move.to,mark:mark?.id||'best',title:(mark?.label||'Вариант')+' ход · '+move.san}:null;
  }).filter(Boolean):[];
  return {key:markKey()+':'+fen,flipped,hint:analysisCurrent?hintMove:'',hintMark,candidates,mark:marks.get(markKey()+':'+ply)||reviewLabels()?.[ply-1]?.id,last:m?.to};
}});
const icon = name => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#i-' + name); svg.append(use); return svg;
};
function notice(text = '') {
  $('notice').textContent = text;
  $('notice').hidden = !text;
}
function friendlyError(e) {
  const code = e?.code || '';
  if (code === 'server/connection') return 'Связь потеряна. Переподключаемся.';
  if (code === 'server/unavailable') return 'Сервер не подключён. Локальная тренировка доступна.';
  if (code==='auth/invalid-credential' || code==='auth/wrong-password' || code==='auth/user-not-found') return 'Неверная почта или пароль.';
  if (code==='auth/email-already-in-use') return 'Эта почта уже зарегистрирована.';
  if (code==='auth/unauthorized-domain') return 'Вход через Google сейчас недоступен.';
  if (code==='auth/operation-not-allowed') return 'Этот способ входа сейчас недоступен.';
  if (code==='auth/too-many-requests') return 'Слишком много попыток. Попробуй позже.';
  if (code.includes('permission-denied')) return 'Нет доступа к партии. Проверь аккаунт и код.';
  if (code.includes('network') || code.includes('unavailable') || code.includes('internal'))
    return 'Сервер недоступен. Проверь подключение.';
  if (code.includes('not-found')) return 'Партия или серверная функция не найдена.';
  if (code.startsWith('server/') && e.message) return e.message;
  if (code.includes('/')) return 'Не удалось подключиться к онлайн сервису. Попробуй позже.';
  return e?.message || 'Не удалось выполнить действие.';
}
function report(e) { notice(friendlyError(e)); }
async function run(fn) {
  try { await fn(); } catch (e) { report(e); }
}
function log(name) { if (metricsEnabled) client.metric(name).catch(() => {}); }
function setView(view, updateHash = true) {
  if (!['play','leaders','profile','settings','admin'].includes(view) || (view==='admin' && user?.uid!==ADMIN_UID)) view = 'play';
  const changed = currentView !== view;
  currentView = view;
  if(view!=='play') historyReviewing=false;
  $('analysis-return').hidden=!historyReviewing;
  if (changed) window.scrollTo(0, 0);
  document.querySelectorAll('.view').forEach(el => { el.hidden = el.id !== view + '-view'; });
  document.querySelectorAll('[data-view]').forEach(el => {
    const active = el.dataset.view === view;
    el.classList.toggle('active', active);
    if (active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current');
  });
  if(view==='admin') run(loadReports);
  if(view==='profile'&&user) refreshGameHistory();
  if (updateHash && location.hash !== '#' + view) history.replaceState(null, '', '#' + view);
}
document.querySelectorAll('[data-view]').forEach(el => el.onclick = () => setView(el.dataset.view));
document.getElementById('login-unlock').onclick=()=>setView('profile');
document.querySelector('.brand').onclick = e => { e.preventDefault(); setView('play'); };
window.addEventListener('hashchange', () => setView(location.hash.slice(1), false));
let myBoard=boardTheme(localStorage.getItem('tl-chess-board')).id;
applyBoardTheme(document.querySelector('.board-frame'),myBoard);
function updateAppearancePreview() {
  const board=$('appearance-board');
  applyBoardTheme(board,myBoard);
  const cells=document.createDocumentFragment();
  for(const [r,row] of new Chess().board().entries()) for(const [c,piece] of row.entries()) {
    const cell=document.createElement('div');
    cell.className='preview-cell '+((r+c)%2?'preview-dark':'preview-light');
    if(piece) cell.append(pieceImage(piece,mySkin,'w'));
    cells.append(cell);
  }
  board.replaceChildren(cells);
  const demoPiece=$('demo-piece');
  if(demoPiece) {
    const chosen=pieceImage({type:'n',color:'w'},mySkin,'w');
    chosen.classList.add('effect-demo-art');
    demoPiece.replaceChildren(chosen);
  }
  const captureAttacker=$('capture-demo-attacker');
  if(captureAttacker) {
    const chosen=pieceImage({type:'n',color:'w'},mySkin,'w');
    chosen.classList.add('capture-demo-art');
    captureAttacker.replaceChildren(chosen);
  }
  const captureVictim=$('capture-demo-victim');
  if(captureVictim) {
    const chosen=pieceImage({type:'p',color:'b'},'classic','w');
    chosen.classList.add('capture-demo-art');
    captureVictim.replaceChildren(chosen);
  }
  $('preview-label').textContent=boardTheme(myBoard).name+' · '+skinName(mySkin);
  for(const button of $('board-themes').children) button.setAttribute('aria-pressed',String(button.dataset.id===myBoard));
  for(const button of $('piece-skins').children) button.setAttribute('aria-pressed',String(button.dataset.id===mySkin));
}
function choiceButton(id,name,art) {
  const button=document.createElement('button');
  button.type='button';button.className='theme-choice';button.dataset.id=id;
  const title=document.createElement('span');title.className='choice-title';title.textContent=name;
  const tick=document.createElement('span');tick.className='choice-tick';tick.textContent='✓';tick.setAttribute('aria-hidden','true');
  button.append(art,title,tick);
  return button;
}
function setupAppearance() {
  const boards=$('board-themes'),pieces=$('piece-skins'),animationSelect=$('name-animation'),colorSelect=$('name-color'),letterSelect=$('name-letter-effect');
  animationSelect.value=nameAnimation;
  updateNameAnimationGate();
  animationSelect.onchange=()=>{if(!canUseNameAnimation())return;nameAnimation=animationSelect.value;localStorage.setItem('tl-chess-name-animation',nameAnimation);setNameAnimation($('name-animation-preview'),true);renderPlayerIdentity();profileDisplay();};
  colorSelect.onchange=()=>{const ids=user?.uid===ADMIN_UID?Object.keys(NAME_PALETTES):BASIC_NAME_PALETTES;if(!canUseNameAnimation()||!ids.includes(colorSelect.value))return;nameColor=colorSelect.value;localStorage.setItem('tl-chess-name-color',nameColor);setNameAnimation($('name-animation-preview'),true);renderPlayerIdentity();profileDisplay();};
  letterSelect.onchange=()=>{const ids=user?.uid===ADMIN_UID?NAME_LETTER_EFFECTS:['none',...BASIC_NAME_LETTER_EFFECTS];if(!canUseNameAnimation()||!ids.includes(letterSelect.value))return;nameLetterEffect=letterSelect.value;localStorage.setItem('tl-chess-name-letter-effect',nameLetterEffect);setNameAnimation($('name-animation-preview'),true);renderPlayerIdentity();profileDisplay();};
  for(const theme of BOARD_THEMES) {
    const art=document.createElement('span');art.className='board-swatch';
    art.style.setProperty('--sw-light',theme.light);art.style.setProperty('--sw-dark',theme.dark);
    art.setAttribute('aria-hidden','true');
    const button=choiceButton(theme.id,theme.name,art);
    button.onclick=()=>{
      if(!rewardUnlocked('board:'+theme.id)) return;
      myBoard=theme.id;localStorage.setItem('tl-chess-board',myBoard);
      if(user) client.request('appearance',{boardTheme:myBoard}).then(()=>{user.profile.boardTheme=myBoard;}).catch(report);
      applyBoardTheme(document.querySelector('.board-frame'),myBoard);updateAppearancePreview();render();
    };
    boards.append(button);
  }
  for(const id of skins) {
    const art=document.createElement('span');art.className='piece-swatch';art.setAttribute('aria-hidden','true');
    for(const type of ['r','n','q']) {
      const sample=document.createElement('span');sample.className='sample-piece';
      sample.append(pieceImage({type,color:'w'},id,'w'));art.append(sample);
    }
    const button=choiceButton(id,skinName(id),art);
    button.onclick=()=>{
      if(!rewardUnlocked('skin:'+id)) return;
      mySkin=id;localStorage.setItem('tl-chess-my-skin',mySkin);
      if(user) client.request('appearance',{pieceSkin:mySkin}).then(()=>{user.profile.pieceSkin=mySkin;render();}).catch(report);
      updateAppearancePreview();render();
    };
    pieces.append(button);
  }
  updateAppearancePreview();
}
function applyRewardPreferences() {
  const savedBoard=user?.profile?.boardTheme||localStorage.getItem('tl-chess-board')||'lavender';
  myBoard=boardTheme(savedBoard).id;
  if(!rewardUnlocked('board:'+myBoard)) myBoard='lavender';
  localStorage.setItem('tl-chess-board',myBoard);
  applyBoardTheme(document.querySelector('.board-frame'),myBoard);
  const skin=user?.profile?.pieceSkin || localStorage.getItem('tl-chess-my-skin') || 'classic';
  mySkin=skins.includes(skin) && rewardUnlocked('skin:'+skin) ? skin : 'classic';
  localStorage.setItem('tl-chess-my-skin',mySkin);
  const t=effectId(localStorage.getItem('tl-chess-trail'));
  trail=rewardUnlocked('trail:'+t)?t:'soft';
  const c=captureEffectId(localStorage.getItem('tl-chess-capture'));
  captureStyle=rewardUnlocked('capture:'+c)?c:'burst';
  const w=localStorage.getItem('tl-chess-win') || 'glow',l=localStorage.getItem('tl-chess-loss') || 'fade';
  winStyle=RESULT_EFFECTS.win.some(e=>e.id===w) && rewardUnlocked('win:'+w)?w:'glow';
  lossStyle=RESULT_EFFECTS.loss.some(e=>e.id===l) && rewardUnlocked('loss:'+l)?l:'fade';
}
function demoTrail() {
  const stage=$('effect-demo'),piece=$('demo-piece');
  const r=stage.getBoundingClientRect(),start='b1',finish='c3';
  const legal=new Chess().moves({square:start,verbose:true}).some(m=>m.to===finish);
  if(!legal) return;
  const squarePoint=sq=>({x:(('abcdefgh'.indexOf(sq[0])+.5)/8)*100,y:((8-Number(sq[1])+.5)/8)*100});
  const from=squarePoint(start),to=squarePoint(finish);
  piece.getAnimations().forEach(a=>a.cancel());
  stage.querySelectorAll('.demo-land-ring').forEach(el=>el.remove());
  piece.style.left=from.x+'%';piece.style.top=from.y+'%';piece.style.transform='translate(-50%,-50%)';
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pxFrom={x:from.x/100*r.width,y:from.y/100*r.height},pxTo={x:to.x/100*r.width,y:to.y/100*r.height};
  playTrail(stage,pxFrom,pxTo,trail,600);
  const midX=(from.x+to.x)/2,midY=(from.y+to.y)/2-7;
  const animation=piece.animate([
    {left:from.x+'%',top:from.y+'%',transform:'translate(-50%,-50%) scale(1)',offset:0},
    {left:midX+'%',top:midY+'%',transform:'translate(-50%,-50%) scale(1.08)',offset:.52},
    {left:to.x+'%',top:to.y+'%',transform:'translate(-50%,-50%) scale(1)',offset:1}
  ],{duration:600,easing:'cubic-bezier(.18,.72,.24,1)',fill:'forwards'});
  animation.onfinish=()=>{
    const ring=document.createElement('span');ring.className='demo-land-ring';
    ring.style.left=to.x+'%';ring.style.top=to.y+'%';stage.append(ring);
  };
}
function demoCapture(id=captureStyle) {
  const stage=$('capture-demo');
  const target=stage?.querySelector('.capture-demo-target');
  const attacker=stage?.querySelector('#capture-demo-attacker');
  const victim=stage?.querySelector('#capture-demo-victim');
  if(!stage||!target||!attacker||!victim) return;
  clearTimeout(captureDemoTimer);clearTimeout(captureImpactTimer);
  stage.querySelectorAll('.capture-burst,.capture-demo-land').forEach(el=>el.remove());
  attacker.getAnimations().forEach(a=>a.cancel());victim.getAnimations().forEach(a=>a.cancel());
  const from={x:18.75,y:87.5},to={x:31.25,y:37.5};
  attacker.style.left=from.x+'%';attacker.style.top=from.y+'%';attacker.style.visibility='visible';
  victim.style.left=to.x+'%';victim.style.top=to.y+'%';victim.style.visibility='visible';victim.style.opacity='1';
  target.style.left=to.x+'%';target.style.top=to.y+'%';
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const move=attacker.animate([
    {left:from.x+'%',top:from.y+'%',transform:'translate(-50%,-50%) scale(1)',offset:0},
    {left:'25%',top:'56%',transform:'translate(-50%,-50%) scale(1.08)',offset:.52},
    {left:to.x+'%',top:to.y+'%',transform:'translate(-50%,-50%) scale(1)',offset:1}
  ],{duration:540,easing:'cubic-bezier(.18,.72,.24,1)',fill:'forwards'});
  victim.animate([
    {opacity:1,transform:'translate(-50%,-50%) scale(1)'},
    {opacity:.9,transform:'translate(-50%,-50%) scale(1.12)',offset:.25},
    {opacity:0,transform:'translate(-50%,-50%) scale(.12) rotate(24deg)'}
  ],{duration:230,delay:285,easing:'ease-in',fill:'forwards'});
  captureImpactTimer=setTimeout(()=>{
    playCapture(stage,target.getBoundingClientRect(),id);
    const ring=document.createElement('span');ring.className='capture-demo-land';stage.append(ring);
  },285);
  move.onfinish=()=>{attacker.style.left=to.x+'%';attacker.style.top=to.y+'%';victim.style.visibility='hidden';};
  captureDemoTimer=setTimeout(()=>{
    attacker.getAnimations().forEach(a=>a.cancel());victim.getAnimations().forEach(a=>a.cancel());
    attacker.style.left=from.x+'%';attacker.style.top=from.y+'%';
    victim.style.visibility='visible';victim.style.opacity='1';victim.style.transform='';
    stage.querySelectorAll('.capture-burst,.capture-demo-land').forEach(el=>el.remove());
  },1900);
}
function previewBoardCue(mate=false) {
  const stage=$('result-effect-demo'),event=$('result-demo-event');
  clearTimeout(demoEventTimer);
  event.textContent=mate?'МАТ':'ШАХ';event.hidden=false;
  event.className='demo-event '+(mate?'mate':'check');
  void event.offsetWidth;event.classList.add('play-event');
  playResultEffect(stage,mate?'win':'loss',mate?winStyle:lossStyle);
  demoEventTimer=setTimeout(()=>{event.hidden=true;},mate?4200:3200);
}
function refreshRewards() {
  for(const b of $('board-themes').children) {
    const key='board:'+b.dataset.id,locked=!rewardUnlocked(key);
    b.disabled=locked;b.classList.toggle('locked',locked);
    b.querySelector('.reward-lock')?.remove();
    if(locked) {const label=document.createElement('span');label.className='reward-lock';label.textContent='Уровень '+requiredLevel(key);b.append(label);}
  }
  for(const b of $('piece-skins').children) {
    const key='skin:'+b.dataset.id,locked=!rewardUnlocked(key);
    b.disabled=locked;b.classList.toggle('locked',locked);
    b.querySelector('.reward-lock')?.remove();
    if(locked) {const label=document.createElement('span');label.className='reward-lock';label.textContent='Уровень '+requiredLevel(key);b.append(label);}
  }
  updateAppearancePreview();
  updateSeasonPass();
  function choices(container,items,category,current,select) {
    const el=$(container);el.replaceChildren();
    for(const item of items) {
      const key=category+':'+item.id,locked=!rewardUnlocked(key),b=document.createElement('button');
      b.className='effect-choice'+(locked?' locked':'');b.disabled=locked;
      b.setAttribute('aria-pressed',String(current===item.id));
      const name=document.createElement('strong');name.textContent=item.name;b.append(name);
      const detail=document.createElement('small');detail.textContent=locked?'Уровень '+requiredLevel(key):(item.description||'Доступно');b.append(detail);
      b.onclick=()=>{select(item.id);refreshRewards();};el.append(b);
    }
  }
  choices('trail-options',MOVE_EFFECTS,'trail',trail,id=>{
    trail=id;localStorage.setItem('tl-chess-trail',id);demoTrail();
  });
  choices('capture-options',CAPTURE_EFFECTS,'capture',captureStyle,id=>{
    captureStyle=id;localStorage.setItem('tl-chess-capture',id);demoCapture(id);
  });
  choices('win-options',RESULT_EFFECTS.win,'win',winStyle,id=>{
    winStyle=id;localStorage.setItem('tl-chess-win',id);
    playResultEffect($('result-effect-demo'),'win',id);
  });
  choices('loss-options',RESULT_EFFECTS.loss,'loss',lossStyle,id=>{
    lossStyle=id;localStorage.setItem('tl-chess-loss',id);
    playResultEffect($('result-effect-demo'),'loss',id);
  });
}
function updateSeasonPass() {
  const level=levelFor(xp()).level;
  $('pass-level').textContent=user?.uid===ADMIN_UID?'Все награды открыты':'Уровень '+level;
  const track=$('season-track');track.replaceChildren();
  for(const tier of PASS_TIERS) {
    const open=user?.uid===ADMIN_UID||level>=tier.level;
    const item=document.createElement('div');item.className='season-tier'+(open?' unlocked':'');
    const marker=document.createElement('span');marker.className='season-tier-marker';marker.textContent=open?'✓':tier.level;
    const label=document.createElement('small');label.textContent=tier.name;
    item.append(marker,label);track.append(item);
  }
}
function setupMarkTools() {
  const box=$('move-tool-marks');
  for(const mark of CLASSIFICATIONS) {
    const b=document.createElement('button');b.className='mark-tool';b.setAttribute('aria-pressed','false');
    const badge=document.createElement('span');badge.className='classification-badge';
    badge.style.background=mark.color;
    if(mark.image) {const img=document.createElement('img');img.src=mark.image;img.alt='';badge.append(img);}
    else badge.textContent=mark.symbol;
    const title=document.createElement('span');title.textContent=mark.label;b.append(badge,title);
    b.onclick=()=>{
      tools.mark(mark.id);
      for(const x of box.children) x.setAttribute('aria-pressed',String(x===b));
      document.querySelectorAll('[data-color]').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false');});
    };
    box.append(b);
  }
}
$('replay-effect').onclick=demoTrail;
$('replay-capture').onclick=()=>demoCapture();
$('preview-win').onclick=()=>playResultEffect($('result-effect-demo'),'win',winStyle);
$('preview-loss').onclick=()=>playResultEffect($('result-effect-demo'),'loss',lossStyle);
$('preview-check').onclick=()=>previewBoardCue(false);
$('preview-mate').onclick=()=>previewBoardCue(true);
function setupBoardPreferences() {
  for(const key of ['sound','coords','legal']) {
    const el=$(key+'-setting');el.checked=prefs[key];
    el.onchange=()=>{prefs[key]=el.checked;localStorage.setItem('tl-chess-'+key,el.checked?'on':'off');render();};
  }
}
$('pgn-open').onclick=()=>{
  $('pgn-message').textContent='';$('pgn-text').value='';
  $('pgn-import').disabled=!!game;$('pgn-dialog').showModal();
};
$('pgn-close').onclick=()=>$('pgn-dialog').close();
$('pgn-export').onclick=()=>{
  const c=new Chess();
  for(const m of allMoves()) c.move({from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})});
  c.header('White',game?.whiteName||'Белые','Black',game?.blackName||'Чёрные');
  $('pgn-text').value=c.pgn();$('pgn-message').textContent='PGN готов.';
};
$('pgn-copy').onclick=async()=>{
  try {await navigator.clipboard.writeText($('pgn-text').value);$('pgn-message').textContent='Скопировано.';}
  catch {$('pgn-text').select();$('pgn-message').textContent='Выделено. Скопируй текст вручную.';}
};
$('pgn-import').onclick=()=>{
  if(game) return;
  try {
    const next=new Chess();next.loadPgn($('pgn-text').value);
    if(!next.history().length) throw Error('empty');
    if(local.history().length && !confirm('Заменить текущую тренировку?')) return;
    local=next;historyPly=null;selected=null;stopHint();$('pgn-dialog').close();render();
  } catch {$('pgn-message').textContent='Не удалось прочитать PGN.';}
};
function coord(text, cls) {
  const el = document.createElement('span'); el.className = 'coord ' + cls;
  el.textContent = text; el.setAttribute('aria-hidden','true'); return el;
}
function render() {
  const chess = position(), board = $('board');
  const files = flipped ? 'hgfedcba' : 'abcdefgh';
  const ranks = flipped ? '12345678' : '87654321';
  const myTurn = historyPly!==null || (game && !!game.result) ? false : !game ? !chess.isGameOver() && (!localBot || chess.turn()!==localBot.color) : (game.status === 'active' && game.id !== reviewing?.id && game[chess.turn() === 'w' ? 'white' : 'black'] === user?.uid);
  const king=checkedKing(chess), result=historyPly===null ? (game ?
    (pendingMove?.id===game.id ? resultForPosition(chess)||game.result : game.result) : resultForPosition(chess)) : null;
  const legal = selected && myTurn ? chess.moves({ square:selected, verbose:true }) : [];
  const escapes=king && myTurn && !selected && !result ? chess.moves({verbose:true}) : [];
  const last = allMoves()[currentPly()-1];
  const selectedPreview=premoves[0]?.id===game?.id && premovePreview>=0 ? premoves[premovePreview] : null;
  const previewPiece=selectedPreview ? chess.get(selectedPreview.from) : null;
  const focusedSquare = document.activeElement?.dataset?.square;
  const previousSource = last && board.querySelector('[data-square="' + last.from + '"]')?.getBoundingClientRect();
  const previousTarget = last && board.querySelector('[data-square="' + last.to + '"]');
  const occupiedTarget=!!previousTarget?.querySelector('.chess-piece');
  const enPassant=!!last&&last.from?.[0]!==last.to?.[0]&&last.from?.[1]!==last.to?.[1]&&
    chess.get(last.to)?.type==='p'&&!occupiedTarget;
  const previousCapture=occupiedTarget||enPassant;
  const captureSquare=previousCapture?(enPassant?last.to[0]+last.from[1]:last.to):null;
  const previousCaptureRect=captureSquare&&board.querySelector('[data-square="'+captureSquare+'"]')?.getBoundingClientRect();
  const fenKey = chess.fen();
  const animateMove = lastPosition && lastPosition !== fenKey && previousSource && lastRenderGame===markKey() && currentPly()===lastRenderPly+1 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const squares = document.createDocumentFragment();
  for (const [ri, rank] of [...ranks].entries()) for (const [fi, file] of [...files].entries()) {
    const sq = file + rank;
    const piece = selectedPreview ? (sq===selectedPreview.from?null:sq===selectedPreview.to?previewPiece:chess.get(sq)) : chess.get(sq);
    const btn = document.createElement('button');
    const dark = ('abcdefgh'.indexOf(file) + Number(rank)) % 2 === 1;
    const target = legal.find(m => m.to === sq);
    const escape=escapes.find(m=>m.to===sq);
    btn.className = 'square ' + (dark ? 'dark' : 'light') +
      (king===sq ? ' checked-king' : '') +
      (escapes.some(m=>m.from===sq) ? ' escape-source' : '') +
      (escape ? ' escape-target' : '') +
      (escape?.captured ? ' escape-capture' : '') +
      (selected === sq ? ' selected' : '') + (last && (last.from === sq || last.to === sq) ? ' last' : '') +
      (selectedPreview?.id===game?.id&&selectedPreview?.from===sq ? ' premove-source' : '') +
      (selectedPreview?.id===game?.id&&selectedPreview?.to===sq ? ' premove-target' : '') +
      (selectedPreview?.from===sq ? ' premove-preview-source' : '') +
      (selectedPreview?.to===sq ? ' premove-preview-target' : '') +
      (hintMove && (hintMove.slice(0,2)===sq || hintMove.slice(2,4)===sq) ? ' hint-square' : '') + (target && prefs.legal ? ' target' : '') + (target?.captured && prefs.legal ? ' capture' : '');
    btn.setAttribute('aria-label', sq + (piece ? ' ' + sideName(piece.color) + ' ' + piece.type : ''));
    btn.setAttribute('aria-pressed', String(selected === sq));
    btn.dataset.square = sq;
    btn.onkeydown = e => {
      const delta = { ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1] }[e.key];
      if (!delta) return;
      e.preventDefault();
      const x = fi + delta[0], y = ri + delta[1];
      if (x >= 0 && x < 8 && y >= 0 && y < 8) board.children[y * 8 + x]?.focus();
    };
    const outcome=result?.outcome || game?.outcome;
    const winnerUid=game&&outcome&&outcome!=='draw'?game[outcome]:null;
    const winnerProfile=winnerUid===user?.uid?user?.profile:playerProfiles.get(winnerUid);
    const winnerSkin=winnerUid?(winnerProfile?.pieceSkin||'classic'):mySkin;
    const winnerColor=outcome==='white'?'w':outcome==='black'?'b':'';
    if (piece) btn.append(pieceImage(piece,winnerUid?winnerSkin:mySkin,winnerUid?winnerColor:myColor()));
    if (prefs.coords && fi === 0) btn.append(coord(rank, 'rank'));
    if (prefs.coords && ri === 7) btn.append(coord(file, 'file'));
    btn.onclick = () => run(() => selectSquare(sq, piece, target, myTurn));
    squares.append(btn);
  }
  board.replaceChildren(squares);
  if (animateMove) {
    const dest = board.querySelector('[data-square="' + last.to + '"] .chess-piece');
    if (dest) {
      const rect = dest.getBoundingClientRect();
      const stage=document.querySelector('.board-stage');
      playBoardSound(result?'end':king?'check':previousCapture?'capture':'move',prefs.sound);
      playTrail(stage,stagePoint(stage,previousSource),stagePoint(stage,rect),trail,220);
      if(previousCaptureRect) playCapture(stage,previousCaptureRect,captureStyle);
      dest.animate([{ transform:'translate(' + (previousSource.left-rect.left) + 'px,' + (previousSource.top-rect.top) + 'px)' },
        { transform:'translate(0,0)' }], { duration:220, easing:'cubic-bezier(.2,.75,.25,1)' });
    }
  }
  lastPosition = fenKey;lastRenderPly=currentPly();lastRenderGame=markKey();
  tools.render();
  if (focusedSquare) board.querySelector('[data-square="' + focusedSquare + '"]')?.focus({ preventScroll:true });
  const turn = chess.turn();
  const finished = !!result || game?.status==='finished';
  const waiting = game?.status === 'waiting';
  $('accept-claim').hidden=true;
  $('mode-badge').lastChild.textContent = game ? ' Онлайн' : ' Тренировка';
  const playerName = c => game?.[c === 'w' ? 'whiteName' : 'blackName'] || sideName(c);
  $('top-name').textContent = playerName(flipped ? 'w' : 'b');
  $('bottom-name').textContent = playerName(flipped ? 'b' : 'w');
  renderPlayerIdentity();
  const outcome=result?.outcome || game?.outcome;
  const participant=game&&user&&[game.white,game.black].includes(user.uid);
  const winnerUid=!!finished&&!!participant&&!!outcome&&outcome!=='draw'?game[outcome]:null;
  const winnerTheme=winnerUid===user?.uid?user?.profile?.boardTheme:playerProfiles.get(winnerUid)?.boardTheme;
  applyBoardTheme(document.querySelector('.board-frame'),winnerTheme||myBoard);
  const resultText=outcome==='draw' ? 'Ничья' : outcome==='white' ? 'Победили белые' : outcome==='black' ? 'Победили чёрные' : 'Партия завершена';
  $('status').textContent = game?.status === 'review' ? 'Проверка fair-play' : game?.status === 'ready' ? 'Ожидание готовности' : game?.status === 'cancelled' ? 'Комната закрыта' : waiting ? 'Ожидание соперника' : finished ? resultText : king ? 'Шах' : 'Ход ' + (turn === 'w' ? 'белых' : 'чёрных');
  $('status-detail').textContent = finished ? (result?.reason==='checkmate' ? 'Мат' : 'Игра окончена') : king ? 'Король под боем' : waiting ? 'Отправь ссылку сопернику' : game?.status==='ready' ? 'Подтверди готовность' : game?.status==='review' ? 'Партия остановлена до решения администратора.' : selected ? 'Выбери поле для хода' : '';
  if(premoves.length && premoves[0].id===game?.id && !finished) $('status-detail').textContent='Предпросмотр '+(premovePreview+1)+' · сработает первый допустимый';
  else if(canQueuePremove() && !finished) $('status-detail').textContent=selected?'Выбери поле для варианта':'Выбери фигуру для премува';
  $('turn-indicator').classList.toggle('black', turn === 'b');
  $('turn-indicator').classList.toggle('in-check',!!king && !finished);
  const event=finished ? (result?.reason==='checkmate' ? 'Мат · '+resultText : resultText) : king && (!game || game.status==='active') ? 'Шах' : '';
  const personal=finished && participant && outcome && outcome!=='draw'
    ? (game[outcome]===user.uid ? 'Победа' : 'Поражение')+(result?.reason==='checkmate'?' · Мат':'') : event;
  showBoardEvent(personal, markKey()+':'+chess.fen()+':'+personal,finished);
  if(finished && historyPly===null && outcome && outcome!=='draw' && (!game || participant)) {
    const won=game ? game[outcome]===user?.uid : outcome==='white';
    const key=markKey()+':'+chess.fen()+':'+outcome;
    if(key!==lastResultFx && (!game || reviewing?.id!==game.id)) {
      lastResultFx=key;
      playResultEffect(document.querySelector('.board-stage'),won?'win':'loss',won?winStyle:lossStyle);
    }
  } else if(!finished) lastResultFx='';
  $('resign').hidden = !game || game.status !== 'active' || finished || reviewing?.id===game.id;
  $('cancel-room').hidden = !(waiting && game.white === user?.uid);
  $('draw-controls').hidden = game?.status !== 'active' || finished || reviewing?.id===game?.id;
  const incomingDraw = !!game?.drawOffer && game.drawOffer !== user?.uid;
  $('offer-draw').hidden = incomingDraw;
  $('offer-draw').disabled = !!game?.drawOffer;
  $('offer-draw').textContent = game?.drawOffer === user?.uid && game?.drawOffer ? 'Ничья предложена' : 'Предложить ничью';
  $('accept-draw').hidden = !incomingDraw;
  $('decline-draw').hidden = !incomingDraw;
  $('ready-box').hidden = game?.status !== 'ready';
  if(game?.status==='ready') $('actions-section').open=true;
  $('ready-btn').disabled = !!game && (game.white===user?.uid ? game.readyWhite : game.readyBlack);
  $('engine-box').hidden = !engineAllowed();
  $('review-engine-box').hidden=!canAnalyzeReview();
  $('review-engine-start').disabled=!canAnalyzeReview();
  $('review-engine-start').textContent=reviewAbort?'Остановить анализ':game?.status==='active'?'✦ Оценить ходы сейчас':'✦ Анализировать партию';
  $('engine-toggle').title='Личные игровые подсказки. Видны только администратору.';
  const canStartNext=!game||['finished','cancelled'].includes(game.status);
  $('online-open').hidden=!canStartNext&&!searching&&game.status!=='waiting';
  $('online-open').lastElementChild.textContent=game&&canStartNext?'Новая партия':'Онлайн';
  $('search-shortcut').hidden=!searching;
  $('search-shortcut').onclick=()=>$('online-dialog').showModal();
  $('reset').hidden=!!game;
  $('classify-live-move').hidden=historyPly!==null||currentPly()===0;
  if(!engineAllowed() && hintOn) stopHint();
  $('reset').hidden = !!game;
  $('local-mode').hidden = !game;
  $('bot-open').hidden = !!game;
  const speechDock=$('bot-speech-dock'),speech=$('bot-speech');speechDock.hidden=!localBot;
  const speechText=localBot?(botSpeech||'Соперник готов к партии.') : '';
  if(speech.textContent!==speechText){speech.textContent=speechText;speech.classList.remove('is-new');void speech.offsetWidth;speech.classList.add('is-new');}
  $('resume').hidden = !!game || !localStorage.getItem('tl-chess-last-game');
  updateClocks();
  renderMoves();
  showPremove();
}
function setAvatar(el,url) {
  if(el.dataset.avatarUrl===String(url||'')) return;
  el.dataset.avatarUrl=String(url||'');
  el.replaceChildren(icon('user'));
  if(!url) return;
  let safe;
  try { safe=imageUrl(url); } catch { return; }
  const img=document.createElement('img');
  img.alt='';img.referrerPolicy='no-referrer';img.decoding='async';
  img.onload=()=>{if(el.dataset.avatarUrl===url) el.replaceChildren(img);};
  img.onerror=()=>{};img.src=safe;
}
function renderPlayerIdentity() {
  for(const [slot,color] of [['top',flipped?'w':'b'],['bottom',flipped?'b':'w']]) {
    const uid=game?.[color==='w'?'white':'black'];
    const p=uid && uid===user?.uid ? user.profile : playerProfiles.get(uid);
    const self=!!uid && uid===user?.uid;
    setNameAnimation($(slot+'-name'),uid===ADMIN_UID||(self&&canUseNameAnimation(p,uid)));
    $(slot+'-name').classList.toggle('player-profile-link',!!uid);
    $(slot+'-name').tabIndex=uid?0:-1;
    $(slot+'-name').setAttribute('role',uid?'button':'text');
    $(slot+'-name').title=uid?'Открыть профиль игрока':'';
    $(slot+'-name').onclick=uid?()=>openPlayerProfile(uid):null;
    $(slot+'-name').onkeydown=uid?e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openPlayerProfile(uid);}}:null;
    if(!game&&localBot){
      const isBot=color===localBot.color;
      $(slot+'-name').textContent=isBot?localBot.name+' · '+localBot.rating:'Ты';
      $(slot+'-role').textContent=isBot?'Тренировка · условная сила':'Локальная партия';
    } else if(!game) {
      $(slot+'-name').textContent=color==='w'?'Белые':'Чёрные';
      $(slot+'-role').textContent='Локальная игра';
    } else $(slot+'-role').textContent=(p?.username ? '@'+p.username+' · ' : '')+(self?'Ты':reviewing?.id===game.id?'Наблюдение':'Соперник');
    $(slot+'-time').hidden=!game;
    setAvatar($(slot+'-avatar'),p?.avatarUrl);
  }
}
async function openPlayerProfile(uid) {
  if(!uid) return;
  const dialog=$('player-profile-dialog'),content=$('public-profile-content');
  $('public-profile-title').textContent='Загрузка профиля…';content.replaceChildren();
  if(!dialog.open) dialog.showModal();
  try {
    const p=uid===user?.uid?user.profile:await client.publicProfile(uid);
    if(!p) throw new Error('Профиль не найден.');
    $('public-profile-title').textContent=p.name||'Игрок';
    const identity=document.createElement('div');identity.className='public-profile-identity';
    const avatar=document.createElement('span');avatar.className='public-profile-avatar';setAvatar(avatar,p.avatarUrl);
    const nameBlock=document.createElement('div'),name=document.createElement('strong'),handle=document.createElement('small');
    name.textContent=p.name||'Игрок';setNameAnimation(name,uid===ADMIN_UID||(uid===user?.uid&&Number(p?.rating||0)>=1200));
    handle.textContent=p.username?'@'+p.username:'Игрок TL Chess';nameBlock.append(name,handle);identity.append(avatar,nameBlock);
    const stats=document.createElement('div');stats.className='public-profile-stats';
    const winRate=p.games?Math.round((p.wins||0)/p.games*100):0;
    const rows=[['Рейтинг',String(p.rating??700)+' ELO'],['Победы',String(p.wins||0)],['Поражения',String(p.losses||0)],['Ничьи',String(p.draws||0)],['Всего партий',String(p.games||0)],['Процент побед',winRate+'%'],['Уровень','Ур. '+levelFor(p.xp||0).level]];
    for(const [label,value] of rows){const item=document.createElement('div');item.className='public-stat';const caption=document.createElement('small'),number=document.createElement('strong');caption.textContent=label;number.textContent=value;item.append(caption,number);stats.append(item);}
    const note=document.createElement('p');note.className='muted profile-rating-note';note.textContent='Рейтинг общий для пули, блица, рапида и заочных партий.';
    const rank=document.createElement('p');rank.className='profile-rank-note';rank.textContent='Место в таблице: считаем…';
    content.replaceChildren(identity,stats,note,rank);
    client.rankFor(p.rating||700).then(place=>{if(dialog.open&&$('public-profile-title').textContent===(p.name||'Игрок'))rank.textContent='Место в таблице: #'+place;}).catch(()=>{rank.textContent='Место в таблице недоступно.';});
  } catch(e) {
    $('public-profile-title').textContent='Не удалось открыть профиль';
    const message=document.createElement('p');message.className='muted';message.textContent=friendlyError(e);content.replaceChildren(message);
  }
}
async function refreshGameHistory() {
  if(!user) return;
  const request=++historyRequestId,list=$('game-history-list'),empty=$('history-empty');
  $('game-history-panel').hidden=false;empty.hidden=false;empty.textContent='Загружаю партии…';list.replaceChildren();
  try {
    const games=await client.gameHistory();
    if(request!==historyRequestId||!user) return;
    empty.hidden=games.length>0;
    empty.textContent=games.length?'':'Завершённых партий пока нет.';
    for(const g of games) {
      const row=document.createElement('article');row.className='game-history-row';
      const outcome=g.outcome==='draw'?'Ничья':g[g.outcome]===user.uid?'Победа':'Поражение';
      const title=document.createElement('strong'),detail=document.createElement('small'),result=document.createElement('span'),open=document.createElement('button');
      title.textContent=(g.whiteName||'Белые')+' — '+(g.blackName||'Чёрные');
      detail.textContent=(MODES[g.mode]?.label||g.mode)+' · '+Math.ceil((g.moves?.length||0)/2)+' ходов'+(g.updatedAt?.toDate?(' · '+g.updatedAt.toDate().toLocaleDateString()):'');
      result.className='history-result '+(outcome==='Победа'?'history-win':outcome==='Поражение'?'history-loss':'history-draw');result.textContent=outcome;
      open.className='secondary history-replay';open.textContent='Разбор';open.onclick=()=>run(async()=>{
        const match=await client.request('get',{id:g.id});historyReviewing=true;watch(g.id,match);setView('play');
      });
      const meta=document.createElement('div');meta.className='history-match-meta';meta.append(title,detail);
      row.append(meta,result,open);list.append(row);
    }
  } catch(e) {
    if(request!==historyRequestId) return;
    empty.hidden=false;empty.textContent=friendlyError(e);
  }
}
function loadPlayerProfiles(g) {
  for(const uid of [g.white,g.black]) {
    if(!uid || uid===user?.uid || playerProfiles.has(uid)) continue;
    playerProfiles.set(uid,null);
    client.publicProfile(uid).then(p=>{playerProfiles.set(uid,p);renderPlayerIdentity();if(game?.id===g.id){render();refreshMatchIntro(g);}})
      .catch(()=>playerProfiles.delete(uid));
  }
}
function matchIntroCard(name,avatarUrl,theme,label,isAdmin=false,rating=0) {
  const card=document.createElement('div');card.className='match-intro-card';
  const sample=document.createElement('div');sample.className='match-intro-board';applyBoardTheme(sample,theme);
  const identity=document.createElement('div');identity.className='match-intro-identity';
  const avatar=document.createElement('span');avatar.className='match-intro-avatar';setAvatar(avatar,avatarUrl);
  const text=document.createElement('div'),who=document.createElement('strong'),caption=document.createElement('small');
  setNameAnimation(who,isAdmin||Number(rating||0)>=1200);
  who.textContent=name;caption.textContent=label;text.append(who,caption);identity.append(avatar,text);
  card.append(sample,identity);return card;
}
function refreshMatchIntro(g) {
  const overlay=$('match-intro');if(overlay.hidden||!g||g.id!==matchIntroGame)return;
  const mySide=g.white===user?.uid?'white':'black',opSide=mySide==='white'?'black':'white';
  const opponentUid=g[opSide],opponent=playerProfiles.get(opponentUid)||{};
  const mine=user?.profile||{};
  const opponentCard=matchIntroCard(g[opSide+'Name']||'Соперник',opponent.avatarUrl,opponent.boardTheme||'lavender','СОПЕРНИК',opponentUid===ADMIN_UID,opponent.rating);
  const selfCard=matchIntroCard(mine.name||'Ты',mine.avatarUrl,mine.boardTheme||myBoard,'ТВОЯ ДОСКА',user?.uid===ADMIN_UID,mine.rating);
  const vs=document.createElement('span');vs.className='match-intro-vs';vs.textContent='VS';
  overlay.replaceChildren(opponentCard,vs,selfCard);
}
function showMatchIntro(g) {
  if(!g||!user||matchIntroGame===g.id)return;
  matchIntroGame=g.id;const overlay=$('match-intro');overlay.hidden=false;
  refreshMatchIntro(g);overlay.classList.remove('opening');void overlay.offsetWidth;overlay.classList.add('visible');
  clearTimeout(showMatchIntro.timer);
  showMatchIntro.timer=setTimeout(()=>overlay.classList.add('opening'),1450);
  setTimeout(()=>{if(matchIntroGame===g.id){overlay.hidden=true;overlay.classList.remove('visible','opening');}},2350);
}
function localResult(chess) {
  if (chess.isCheckmate()) return 'Мат';
  return 'Ничья';
}
function choosePromotion(color) {
  const dialog = $('promotion'), options = $('promotion-options');
  options.replaceChildren();
  return new Promise(resolve => {
    let choice = null;
    for (const type of ['q','r','b','n']) {
      const btn = document.createElement('button');
      btn.setAttribute('aria-label', ({q:'Ферзь',r:'Ладья',b:'Слон',n:'Конь'})[type]);
      btn.append(pieceImage({ color, type }, mySkin, myColor()));
      btn.onclick = () => { choice = type; dialog.close(); };
      options.append(btn);
    }
    $('cancel-promotion').onclick = () => dialog.close();
    dialog.addEventListener('close', () => resolve(choice), { once:true });
    dialog.showModal();
  });
}
async function selectSquare(sq, piece, target, myTurn) {
  if (busy) return;
  const chess = position();
  if(!myTurn) {
    if(!canQueuePremove()) return;
    if(selected===sq) {selected=null;render();return;}
    if(piece?.color===ownColor()) {selected=sq;render();return;}
    if(selected) {
      const duplicate=premoves.findIndex(p=>p.from===selected&&p.to===sq);
      if(duplicate>=0) {
        premoves.splice(duplicate,1);
        if(!premoves.length)premovePreview=-1;
        else if(premovePreview===duplicate)premovePreview=Math.min(duplicate,premoves.length-1);
        else if(premovePreview>duplicate)premovePreview--;
        selected=null;showPremove();render();return;
      }
      if(premoves.length>=8) {selected=null;notice('Можно добавить до 8 вариантов.');render();return;}
      premoves=[...premoves,{id:game.id,from:selected,to:sq,baseCount:game.moves.length}];
      premovePreview=premoves.length-1;selected=null;showPremove();render();return;
    }
    selected=piece?.color===ownColor()?sq:null;
    render();return;
  }
  if (selected && target) {
    const from = selected;
    let promotion;
    if (target.promotion) {
      promotion = await choosePromotion(chess.turn());
      if (!promotion) return;
    }
    const move = { from, to:sq, ...(promotion ? { promotion } : {}) };
    selected = null;
    if (game) {
      const optimistic=new Chess(game.fen),played=optimistic.move(move);
      const pending={id:game.id,baseCount:game.moves.length,move:{from:played.from,to:played.to,promotion:played.promotion||''},san:played.san};
      pendingMove=pending;
      render();
      busy = true;
      try {
        await client.request('move', { id:gameId, move });
        if(pendingMove===pending) {
          game=await client.request('get',{id:gameId});pendingMove=null;render();
        }
        notice();
      } catch(e) {
        if(pendingMove===pending) {pendingMove=null;render();}
        throw e;
      } finally { busy = false; }
    } else { const played=local.move(move); if(localBot)botSpeech=botLine(localBot.rating,{move:played,position:local,actor:'player',personaId:localBot.personaId}); render(); refreshHint(); if(localBot && local.turn()===localBot.color) runBotTurn(); }
    
  } else {
    selected = piece?.color === chess.turn() ? sq : null;
    render();
  }
}
function renderMoves() {
  const moves=game ? [...game.san,...(pendingMove?.id===game.id?[pendingMove.san]:[])] : local.history();
  $('move-count').textContent=moves.length;
  const ply=currentPly(),list=$('move-list');list.replaceChildren();
  $('ply-label').textContent=ply+' / '+moves.length;
  $('prev-ply').disabled=ply===0;
  $('next-ply').disabled=ply>=moves.length;
  $('live-ply').disabled=historyPly===null;
  $('classify-move').disabled=ply===0;
  if(!moves.length) {const p=document.createElement('p');p.className='muted';p.textContent='Ходы появятся после первого хода.';list.append(p);}
  for(let i=0;i<moves.length;i+=2) {
    const row=document.createElement('div');row.className='move-row';
    const number=document.createElement('span');number.textContent=(i/2+1)+'.';row.append(number);
    for(let j=i;j<Math.min(i+2,moves.length);j++) {
      const b=document.createElement('button');b.className='move-choice'+(ply===j+1?' current':'');
      const automatic=reviewLabels()?.[j];
      const mark=CLASSIFICATIONS.find(c=>c.id===marks.get(markKey()+':'+(j+1)))||CLASSIFICATIONS.find(c=>c.id===automatic?.id);
      b.append(document.createTextNode(moves[j]));
      if(mark) {
        const badge=document.createElement('span');badge.className='move-classification'+(automatic&&mark.id===automatic.id?' engine-classification':'');badge.title=automatic&&mark.id===automatic.id?mark.label+' · потеря оценки '+(automatic.loss/100).toFixed(2)+' п.'+(automatic.bestMove?' · лучший ход '+automatic.bestMove:''):mark.label;
        if(mark.image) {const image=document.createElement('img');image.src=mark.image;image.alt=mark.label;badge.append(image);}
        else badge.textContent=mark.symbol;
        b.append(badge);
      }
      b.onclick=()=>goPly(j+1);row.append(b);
    }
    list.append(row);
  }
}
$('review-engine-start').onclick=async()=>{
  if(reviewAbort){reviewAbort.abort();return;}
  if(!canAnalyzeReview())return;
  const moves=allMoves(),chess=new Chess(),fens=[chess.fen()],played=[];
  try {
    for(const move of moves){const result=chess.move({from:move.from,to:move.to,...(move.promotion?{promotion:move.promotion}:{})});if(!result)throw Error('Не удалось восстановить ходы партии.');played.push(result);fens.push(chess.fen());}
  } catch(e){$('review-engine-status').textContent=e.message;return;}
  const controller=new AbortController();reviewAbort=controller;
  $('review-engine-status').textContent='Выполняется личный разбор: 0 / '+fens.length;
  renderMoves();
  try {
    const evaluations=await analyzePositions(fens,8,(done,total)=>{$('review-engine-status').textContent='Выполняется личный разбор: '+done+' / '+total;},controller.signal);
    const labels=played.map((move,index)=>{
      const pos=new Chess(fens[index]);
      const result=classifyEngineMove(evaluations[index],evaluations[index+1],move,pos.moves().length===1,new Chess(fens[index+1]));
      if(chess.isCheckmate()&&index===played.length-1)result.id='checkmate';
      else if(chess.isDraw()&&index===played.length-1)result.id='draw';
      return result;
    });
    reviewAnalyses.set(reviewKey(),labels);
    try{localStorage.setItem('tl-chess-engine-review:v2:'+reviewKey(),JSON.stringify(labels));}catch{}
    $('review-engine-status').textContent='Готово: оценено ходов '+labels.length+'. Значки добавлены в историю.';
    renderMoves();
  } catch(e) {
    $('review-engine-status').textContent=e.message||'Не удалось завершить анализ.';
  } finally {reviewAbort=null;renderMoves();$('review-engine-start').disabled=!canAnalyzeReview();$('review-engine-start').textContent=game?.status==='active'?'✦ Оценить ходы сейчас':'✦ Анализировать партию';}
};
function goPly(n) {
  const max=allMoves().length;
  n=Math.max(0,Math.min(max,n));historyPly=n===max?null:n;
  selected=null;hintMove='';render();if(hintOn) refreshHint();
}
$('prev-ply').onclick=()=>goPly(currentPly()-1);
$('next-ply').onclick=()=>goPly(currentPly()+1);
$('live-ply').onclick=()=>goPly(allMoves().length);
$('classify-move').onclick=()=>{
  if(!currentPly()) return;
  const box=$('classification-options');box.replaceChildren();
  const add=(label,mark)=>{
    const b=document.createElement('button');b.className='classification-option';
    const badge=document.createElement('span');badge.className='classification-badge';
    if(mark?.image) {const img=document.createElement('img');img.src=mark.image;img.alt='';badge.append(img);}
    else badge.textContent=mark?.symbol||'×';
    badge.style.background=mark?.color||'#55536b';
    const name=document.createElement('span');name.textContent=label;b.append(badge,name);
    b.onclick=()=>{const key=markKey()+':'+currentPly();if(mark) marks.set(key,mark.id);else marks.delete(key);
      $('classify-dialog').close();render();};box.append(b);
  };
  CLASSIFICATIONS.forEach(c=>add(c.label,c));add('Без отметки',null);
  $('classify-dialog').showModal();
};
$('close-classify').onclick=()=>$('classify-dialog').close();
$('classify-live-move').onclick=()=>$('classify-move').click();
$('draw-toggle').onclick=()=>tools.toggle();
$('cancel-premove').onclick=()=>{clearPremove();render();};
document.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{
  tools.color(b.dataset.color);
  for(const x of $('move-tool-marks').children) x.setAttribute('aria-pressed','false');
  document.querySelectorAll('[data-color]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});
});
$('clear-arrows').onclick=()=>tools.clear();
$('online-open').onclick=()=>$('online-dialog').showModal();
$('close-online').onclick=()=>$('online-dialog').close();

function updateClocks() {
  if (!game) return;
  const remaining = { ...game.remaining };
  const turn = game.turn === 'w' ? 'white' : 'black';
  if (game.status === 'active') remaining[turn] = Math.max(0, remaining[turn] - Math.max(0, Date.now() - game.lastMoveAt));
  const fmt = ms => { const s = Math.ceil(ms / 1000); if(s>=86400) return Math.floor(s/86400)+'д '+Math.floor(s%86400/3600)+'ч'; return Math.floor(s / 60) + ':' + String(s % 60).padStart(2,'0'); };
  for (const [slot, side] of [['top',flipped ? 'white' : 'black'],['bottom',flipped ? 'black' : 'white']]) {
    $(slot + '-time').textContent = fmt(remaining[side]);
    $(slot + '-time').classList.toggle('running', game.status === 'active' && side === turn);
  }
}
setInterval(updateClocks, 500);
setInterval(() => {
  if(game?.status==='ready') {
    const left=Math.max(0,Math.ceil((game.readyAtMs+10000-Date.now())/1000));
    $('ready-count').textContent='Осталось '+left+' с';
    if(!left && reviewing?.id!==game.id) client.request('start_timeout',{id:gameId}).catch(()=>{});
  }
  if (game?.status === 'active' && !game.result && reviewing?.id!==game.id) {
    const side = game.turn === 'w' ? 'white' : 'black';
    if (Date.now() - game.lastMoveAt >= game.remaining[side]) client.request('timeout', { id:gameId }).catch(() => {});
  }
}, 5000);
function randomBotLine(rating){
  const lines=rating<500?[
    'Я только разминаюсь. Поехали!','Ой, кажется, я поторопился.','Давай без спешки, я учусь.','Хороший ход, я его заметил!','Кажется, я нашёл свою фигуру.','Хм, этот ход неожиданнее, чем я думал.','Сыграем ещё партию после этой?','Я стараюсь не зевать.','Ничего, план у меня ещё есть.','Вот это уже интересная позиция.','Я пока присматриваюсь к доске.','Не отвлекайся, я почти придумал ход.','Похоже, я оставил фигуру без защиты.','Каждый ход — новый шанс!','Так, где тут мой конь?','Ты хорошо держишься.','Я запомню этот приём.','Сейчас попробую сыграть поаккуратнее.','Мне нравится этот дебют.','Осторожно, я тоже могу удивить!'
  ]:rating<1200?[
    'Неплохо пошло!','Я нашёл ответный ход.','Хорошая тренировка.','Ты развиваешься очень уверенно.','Проверю, что будет после размена.','Кажется, у меня появился план.','Этот ход заставил меня подумать.','Не забывай про безопасность короля.','Позиция становится интереснее.','Я попробую занять центр.','Хорошая идея, но у меня есть ответ.','Посмотрим, кто лучше подготовился.','Кажется, пора подключить ладью.','Фигуры начинают играть вместе.','Я вижу пару вариантов.','Давай проверим этот эндшпиль.','Надеюсь, ты заметил мою угрозу.','Хороший темп партии.','Пока всё идёт довольно ровно.','Надо внимательнее следить за пешками.'
  ]:rating<2000?[
    'Интересная позиция.','Проверим этот вариант.','Кажется, тут есть план.','Я просчитал несколько продолжений.','Этот размен может многое изменить.','Центр сейчас важнее материала.','Посмотрим, насколько точен твой расчёт.','Нужно улучшить расположение фигур.','Угроза выглядит серьёзно.','Попробую найти активную защиту.','Слабое поле может стать ключом.','Дальше понадобится точность.','Я не хочу торопиться с решением.','План понятен, но есть нюанс.','Пешечная структура запоминается.','Попробую создать давление на короля.','Вариантов несколько, выберу практичный.','Сейчас важен каждый темп.','Позиция требует аккуратной игры.','Проверю тактические ресурсы.'
  ]:[
    'Точный расчёт важен.','Посмотрим, что будет дальше.','Позиция становится острее.','Здесь важно не потерять темп.','Проверю форсированные варианты.','Баланс держится на деталях.','Нужно оценить окончание линии.','Вижу несколько кандидатных ходов.','Позиционная компенсация выглядит достаточной.','Сначала проверю тактические удары.','План есть, но оценка тонкая.','Эта структура требует точности.','Поищу лучший порядок ходов.','Материальный баланс не всё решает.','Поле d5 может стать решающим.','Нужно учитывать контригру соперника.','Выберу продолжение с инициативой.','Тут нельзя играть автоматически.','Кажется, достигли критической позиции.','Сравню активность фигур перед ходом.'
  ];
  return lines[Math.floor(Math.random()*lines.length)];
}
const BOT_PERSONAS={
 luna:{name:'Луна',avatar:'./image/bots/luna.svg',trait:'спокойная и внимательная',style:'defensive',hello:['Привет! Сыграем спокойно и посмотрим, куда приведёт партия.','Я Луна. Не спеши: хороший план важнее суеты.'],general:['Хороший темп. Я спокойно оцениваю позицию.','Не торопись, у нас ещё много вариантов.','Позиция меняется постепенно.','Сохраняй спокойствие: один ход ещё ничего не решает.','Я выбираю осторожное продолжение.'],opening:['Первые два хода позади. Уже намечается план.','Разминка закончена. Посмотрим, как изменится центр.'],capture:['Я забрала {piece}, но проверю, не была ли это ловушка.','Ты забрал мою {piece}. Хорошо заметил возможность.','Взятие сделано. Теперь важно не потерять темп.'],check:['Шах. Сначала проверю безопасные ответы.','Ты поставил шах. Я спокойно ищу защиту.'],castle:['Рокировка завершена: король в безопасности.','Увела короля в укрытие. Теперь подключу ладьи.'],promotion:['Превращение меняет расчёт. Проверю новые угрозы.','Пешка выросла в силе. Позиция стала интереснее.'],mate:['Мат. Эта партия получилась напряжённой до конца.','Хорошо сыграно. Спасибо за партию!'],draw:['Ничья. Похоже, сегодня силы равны.','Хорошая борьба, партия завершилась вничью.']},
 tactician:{name:'Тактик',avatar:'./image/bots/tactician.svg',trait:'любит комбинации и активную игру',style:'aggressive',hello:['Тактик на доске. Проверяй каждый шах и взятие.','Начинаем. Я буду искать активные ходы.'],general:['Есть идея. Теперь проверю, работает ли она.','Позиция просит конкретного решения.','Сейчас решают темпы.','Проверю тактические ресурсы.','Твой ход заставил меня пересчитать вариант.'],opening:['Два первых хода сыграны. Центр уже становится целью.','Разогрев закончен. Где откроется линия?'],capture:['Забираю {piece}. Теперь проверю ответное взятие.','Ты забрал мою {piece}. Чистая тактика.','Взятие замечено. Считаем продолжение.'],check:['Шах! Проверяй все легальные ответы.','Ты нашёл шах. Проверю, можно ли закрыть линию.'],castle:['Рокировка сделана. Король в безопасности, ладья входит в игру.','Увожу короля и подключаю ладью.'],promotion:['Превращение! Теперь надо пересчитать угрозы.','Новая ферзь меняет позицию. Проверю ответы.'],mate:['Мат! Комбинация доведена до конца.','Ты нашёл форсированное завершение. Отлично.'],draw:['Ничья. Никто не нашёл решающего прорыва.','Точный баланс. Партия вничью.']},
 pixel:{name:'Пиксель',avatar:'./image/bots/pixel.svg',trait:'лёгкий и шутливый',style:'creative',hello:['Пиксель загружен. Пешки готовы к приключению!','Привет! Мой внутренний конь уже разминается.'],general:['Мои пешки одобряют этот ход.','Доска пытается меня запутать. Пока не выходит.','Позиция стала интереснее. Пять звёзд!','Я не паникую. Это просто загрузка тактики.','Продолжаем. Доска пока не сломалась.'],opening:['Первые два хода прошли без потерь. Уже успех!','Разминка окончена. Пешки перестали зевать.'],capture:['Забираю {piece}. Она стояла без присмотра.','Ты забрал мою {piece}. Она вернётся в следующей партии.','Взятие выполнено. Фигуры почти не пострадали.'],check:['Шах! Король ищет запасной маршрут.','Ты поставил шах. Сейчас найду выход без паники.'],castle:['Рокировка! Король переехал, адрес не сообщаем.','Ладья наконец-то вышла из дома.'],promotion:['Пешка повысилась! Новая звезда доски.','Превращение готово. Карьера пошла вверх.'],mate:['Мат! Король нажал «завершить партию».','Отличный финал. Пиксель признаёт комбинацию.'],draw:['Ничья! Фигуры пожали руки.','Хорошая партия и повод на реванш.']},
 captain:{name:'Капитан',avatar:'./image/bots/captain.svg',trait:'объясняет планы и поддерживает',style:'positional',hello:['Я Капитан. Будем замечать идеи по ходу партии.','Начинаем тренировку. Оценивай угрозы после каждого хода.'],general:['Сначала оцени угрозы, потом выбирай план.','Проверь центр и безопасность короля.','Подумай, какая фигура осталась без защиты.','Хорошая тренировка: ищи не один ход, а идею.','Сравни активность фигур и их защиту.'],opening:['Первые два хода позади. Развивай фигуры и борись за центр.','После первых ходов оцени развитие и безопасность короля.'],capture:['Забираю {piece}. Проверь, что открылось на линии.','Ты забрал мою {piece}. Теперь оцени открывшиеся поля.','После взятия сравни материал и активность фигур.'],check:['Шах. Проверь уход, блок и возможность взять атакующую фигуру.','Ты поставил шах. Сначала найду безопасный ответ.'],castle:['Рокировка завершена. Король в безопасности, ладьи готовы.','Теперь подумай, какую ладью подключить первой.'],promotion:['Превращение изменило баланс. Проверь новые угрозы.','Новая фигура усилила атаку. Следи за королём.'],mate:['Мат. Отличная работа: ты довёл атаку до конца.','Запомни, как появилась решающая угроза.'],draw:['Ничья — полезная позиция для разбора.','Обе стороны нашли защиту. Хорошая партия.']},
 shadow:{name:'Тень',avatar:'./image/bots/shadow.svg',trait:'немногословный и загадочный',style:'counter',hello:['Я Тень. Начнём тихо, но внимательно.','Доска уже всё знает. Посмотрим на первый ход.'],general:['Ход сделан. Позиция запомнила его.','Тишина перед следующим решением.','Ничего не решено. Пока.','Иногда спокойный ход опаснее атаки.','Фигуры меняют равновесие.'],opening:['Два первых хода позади. Партия просыпается.','Первые ходы сделаны. Центр пока молчит.'],capture:['{piece} исчезла с доски. Баланс изменился.','Ты забрал мою {piece}. Я этого не забуду.','Фигура снята. У позиции другая форма.'],check:['Шах. Королю придётся раскрыть следующий шаг.','Ты поставил шах. План меняется.'],castle:['Рокировка. Король исчез из центра.','Увёл короля в тень.'],promotion:['Пешка стала сильнее. На доске новый голос.','Превращение меняет равновесие.'],mate:['Мат. Тишина.','Ты увидел то, что скрывала позиция.'],draw:['Ничья. Равновесие сохранилось.','Сегодня доска не выбрала сторону.']},
 berserk:{name:'Берсерк',avatar:'./image/bots/berserk.svg',trait:'становится рискованным, когда отстаёт',style:'berserk',hello:['Я Берсерк. Начинаем. Посмотрим, что принесёт партия.','Партия началась. Пока играю спокойно… пока.'],general:['План меняется. Пора искать активный шанс.','Я не собираюсь сдаваться, даже если позиция хуже.','Рискну, если это вернёт меня в партию.','Позиция непростая. Иду на обострение.','Позиция меняется. Поищу новый план.'],opening:['Первые ходы позади. Проверим, кто захватит инициативу.','Разминка закончилась. Пора искать слабые поля.'],capture:['Забираю {piece}. Теперь можно усилить давление.','Ты забрал мою {piece}? Я отвечу активной игрой.','Взятие принято. Пора поднимать темп.'],check:['Шах! Теперь нужно продолжать атаку.','Ты поставил шах. Отвечу и попробую перехватить инициативу.'],castle:['Увожу короля в безопасность. Потом снова атакую.','Рокировка сделана. Теперь ладья пойдёт вперёд.'],promotion:['Превращение! Теперь атаковать будет проще.','Новая фигура усиливает мой натиск.'],mate:['Мат. Эта атака решила партию.','Партия окончена. Сегодня риск окупился.'],draw:['Ничья. Даже атака не нашла прохода.','Равный итог. В следующий раз рискну раньше.']}
};
function renderBotRoster(){
 const host=$('bot-roster'),input=$('bot-persona');
 if(!host||!input)return;
 const selected=input.value||'luna';
 host.innerHTML=Object.entries(BOT_PERSONAS).map(([id,bot])=>`<button type="button" class="bot-roster-card${id===selected?' selected':''}" data-bot-id="${id}" aria-pressed="${id===selected}"><span class="bot-roster-avatar" aria-hidden="true"><img src="${bot.avatar}" alt="" loading="lazy"></span><span class="bot-roster-name">${bot.name}</span><span class="bot-roster-label">Свой характер</span></button>`).join('');
 host.querySelectorAll('[data-bot-id]').forEach(button=>button.addEventListener('click',()=>{
  input.value=button.dataset.botId;localStorage.setItem('tl-chess-bot-persona',input.value);renderBotRoster();
 }));
}
function botLine(rating,{move=null,position=null,actor='bot',event=null,personaId='luna'}={}){
 const persona=BOT_PERSONAS[personaId]||BOT_PERSONAS.luna,ply=position?.history().length||0;
 if(!event){
  if(position?.isCheckmate())event='mate';
  else if(position?.isDraw())event='draw';
  else if(position?.isCheck())event='check';
  else if(move?.captured)event='capture';
  else if(move?.promotion)event='promotion';
  else if(move?.flags?.includes('k')||move?.flags?.includes('q'))event='castle';
  else if(actor==='bot'&&(ply===2||ply===4))event='opening';
  else event='general';
 }
 let lines=event==='greeting'?persona.hello:persona[event]||persona.general;
 if(event==='general')lines=[...lines,randomBotLine(rating)];
 if(event==='capture'){
  const pieces={p:'пешку',n:'коня',b:'слона',r:'ладью',q:'ферзя'};
  const captured=pieces[move?.captured]||'фигуру';
  lines=lines.map(line=>line.replaceAll('{piece}',captured));
 }
 if(event==='check'&&actor==='bot')lines=lines.filter(line=>!line.startsWith('Ты '));
 if(event==='check'&&actor==='player')lines=lines.filter(line=>line.startsWith('Ты '));
 if(event==='capture'&&actor==='bot')lines=lines.filter(line=>!line.startsWith('Ты '));
 if(event==='capture'&&actor==='player')lines=lines.filter(line=>line.startsWith('Ты '));
 if(event==='mate'&&actor==='bot')lines=lines.filter(line=>!line.toLowerCase().includes('ты'));
 if(event==='mate'&&actor==='player')lines=lines.filter(line=>line.toLowerCase().includes('ты')||/отлич|хорошо|комбинац/i.test(line));
 return lines[Math.floor(Math.random()*lines.length)];
}
function chooseFallbackBotMove(chess,style='balanced'){
  const values={p:100,n:320,b:330,r:500,q:900,k:0},center=new Set(['d4','e4','d5','e5','c4','f4','c5','f5']);
  const side=chess.turn(),material=chess.board().flat().reduce((sum,p)=>sum+(p?(p.color===side?1:-1)*values[p.type]:0),0),behind=material < -120;
  const ranked=chess.moves({verbose:true}).map(move=>{
    const next=new Chess(chess.fen());next.move({from:move.from,to:move.to,...(move.promotion?{promotion:move.promotion}:{})});
    let score=Math.random()*16;
    if(move.captured)score+=Math.max(8,values[move.captured]-values[move.piece]*.45);
    if(next.isCheck())score+=style==='aggressive'||style==='berserk'||style==='counter'?34:14;
    if(style==='defensive'){if(move.piece==='k'&&!move.flags.includes('k')&&!move.flags.includes('q'))score-=24;if(move.flags.includes('k')||move.flags.includes('q'))score+=35;}
    if(style==='aggressive'||style==='counter'||style==='berserk'){if(move.san.includes('+'))score+=24;if(style==='berserk'&&behind)score+=25;}
    if(style==='positional'){if(center.has(move.to))score+=24;if(['n','b'].includes(move.piece)&&move.from[1]===(side==='w'?'1':'8'))score+=18;}
    if(style==='creative')score+=Math.random()*28;
    return {move,score};
  }).sort((a,b)=>b.score-a.score);
  if(!ranked.length)return null;
  const pool=ranked.filter(item=>ranked[0].score-item.score<18).slice(0,3);
  return pool[Math.floor(Math.random()*pool.length)].move;
}
async function runBotTurn(){
  if(!localBot||game||local.turn()!==localBot.color||local.isGameOver()||busy||historyPly!==null)return;
  const generation=botGeneration, controller=new AbortController(), fen=local.fen();botAbort=controller;busy=true;
  let engineTimedOut=false;
  const failSafe=setTimeout(()=>{engineTimedOut=true;controller.abort();},3500);
  notice('');render();
  try {
    const uci=await playBotMove(fen,localBot.rating,controller.signal,localBot.style);
    if(generation!==botGeneration||controller.signal.aborted||!localBot||local.fen()!==fen)return;
    if(!uci||uci.length<4)throw new Error('Бот не нашёл допустимый ход.');
    const move=local.move({from:uci.slice(0,2),to:uci.slice(2,4),...(uci.length>4?{promotion:uci[4]}:{})});
    if(!move)throw new Error('Ход бота не прошёл проверку правил.');
    botSpeech=botLine(localBot.rating,{move,position:local,actor:'bot',personaId:localBot.personaId});
  } catch(error){
    if(generation===botGeneration&&localBot&&local.fen()===fen&&local.turn()===localBot.color&&!local.isGameOver()){
      const fallback=chooseFallbackBotMove(local,localBot.style);
      if(fallback){
        const move=local.move({from:fallback.from,to:fallback.to,...(fallback.promotion?{promotion:fallback.promotion}:{})});
        botSpeech=botLine(localBot.rating,{move,position:local,actor:'bot',personaId:localBot.personaId});
        if(!engineTimedOut&&!controller.signal.aborted)notice('');
      } else if(!controller.signal.aborted)notice(error.message||'Не удалось получить ход бота.');
    } else if(!controller.signal.aborted&&generation===botGeneration)notice(error.message||'Не удалось получить ход бота.');
  } finally {clearTimeout(failSafe);if(generation===botGeneration){busy=false;botAbort=null;render();refreshHint();}}
}
function startBotGame(){
  const color=$('bot-side').value==='b'?'b':'w',rating=Math.max(100,Math.min(3000,Number($('bot-rating').value)||1200));
  botGeneration++;botAbort?.abort();botAbort=null;busy=false;game=null;gameId=null;reviewing=null;historyReviewing=false;historyPly=null;pendingMove=null;premoves=[];premovePreview=-1;
  const personaId=$('bot-persona').value||'luna',persona=BOT_PERSONAS[personaId]||BOT_PERSONAS.luna;
  localBot={color:color==='w'?'b':'w',rating,personaId,name:persona.name,style:persona.style};local=new Chess();flipped=color==='b';selected=null;botSpeech=botLine(rating,{event:'greeting',personaId});stopHint();
  for(const key of marks.keys())if(key.startsWith('local:'))marks.delete(key);
  $('bot-dialog').close();notice('Тренировка с '+persona.name+' · условная сила '+rating+'.');render();
  if(localBot.color==='w')runBotTurn();
}
$('bot-open').onclick=()=>{if(game)return;$('bot-dialog').showModal();};
$('bot-close').onclick=()=>$('bot-dialog').close();
$('bot-rating').replaceChildren(...Array.from({length:59},(_,i)=>{const value=100+i*50,option=document.createElement('option');option.value=String(value);option.textContent=value+' · условная сила';return option;}));
$('bot-rating').value=localStorage.getItem('tl-chess-bot-rating')||'1200';
$('bot-persona').value=localStorage.getItem('tl-chess-bot-persona')||'luna';renderBotRoster();
$('bot-rating').onchange=()=>localStorage.setItem('tl-chess-bot-rating',$('bot-rating').value);
$('bot-start').onclick=startBotGame;
$('local-mode').onclick = () => {
  if (unsubscribe) unsubscribe();
  reviewing=null;historyReviewing=false;$('analysis-return').hidden=true; historyPly=null; pendingMove=null;premoves=[];premovePreview=-1;matchIntroGame='';$('match-intro').hidden=true;stopHint();
  botGeneration++;botAbort?.abort();botAbort=null;busy=false;localBot=null;botSpeech='';
  unsubscribe = null; game = null; gameId = null; flipped = false; selected = null;
  $('invite').hidden=true; notice(); render();
};
$('profile-play').onclick=()=>setView('play');
$('profile-local').onclick=()=>{
  if(game?.status==='active'&&!confirm('Выйти из активной онлайн-партии и перейти к локальной игре?')) return;
  $('local-mode').click();localBot=null;local=new Chess();setView('play');render();
};
$('analysis-return').onclick=()=>{historyReviewing=false;$('analysis-return').hidden=true;setView('profile');};
$('resume').onclick = () => onlineAction(async () => {
  const id = localStorage.getItem('tl-chess-last-game');
  const g = await client.request('get', { id }); watch(id, g);
});
$('flip').onclick = () => { flipped = !flipped; selected = null; render(); };
$('reset').onclick = () => {
  if (local.history().length && !confirm('Начать тренировку заново?')) return;
  botGeneration++;botAbort?.abort();botAbort=null;busy=false;
  local = new Chess(); selected = null; historyPly=null; for(const k of marks.keys()) if(k.startsWith('local:')) marks.delete(k); stopHint(); notice(); render();
  if(localBot?.color==='w')runBotTurn();
};
async function ensureUser() {
  user = await client.signIn();
  $('connection').textContent = 'В сети';
  $('connection-dot').classList.add('online');
  return user;
}
async function onlineAction(fn) {
  notice();
  try { await ensureUser(); await fn(); }
  catch (e) { if(!user) {if($('online-dialog').open) $('online-dialog').close();setView('profile');} report(e); }
}
function watch(id, initialGame = null) {
  if (unsubscribe) unsubscribe();
  const newGame=gameId!==id;
  if(newGame) { $('invite').hidden=true;pendingMove=null;premoves=[];premovePreview=-1;matchIntroGame=''; }
  gameId = id; game = initialGame; selected = null; historyPly=null;
  if($('online-dialog').open) $('online-dialog').close();
  flipped = !!user && initialGame?.black === user.uid;
  localStorage.setItem('tl-chess-last-game', id);
  $('game-id').value = id;
  if (game) {loadPlayerProfiles(game);render();}
  unsubscribe = client.watchGame(id, g => {
    if (!g) { notice('Партия не найдена.'); return; }
    const previousStatus=game?.status;
    const queued=premoves.length&&premoves[0].id===g.id?premoves:null;
    if(pendingMove?.id===g.id&&g.moves.length>pendingMove.baseCount) pendingMove=null;
    const first = !game; game = g; selected = null; loadPlayerProfiles(g);
    if (first) flipped = !!user && g.black === user.uid;
    render();
    if(queued && g.status!=='active') {clearPremove('Варианты премува отменены: партия завершена.');render();}
    else if(queued && g.moves.length>queued[0].baseCount) {
      if(g.turn===ownColor(g)) run(()=>playPremove(g,queued));
      else {clearPremove('Премув отменён: позиция изменилась.');render();}
    }
    if(previousStatus==='ready'&&g.status==='active'&&!g.moves.length) showMatchIntro(g);
    if(g.status==='finished' && user && [g.white,g.black].includes(user.uid)) {
      client.signIn().then(u=>{if(user?.uid===u.uid){user=u;applyRewardPreferences();refreshRewards();profileDisplay();}}).catch(()=>{});
    }
    if(g.status==='active' && reviewing?.id!==g.id) {
      if(engineAllowed()&&!hintOn){hintOn=true;$('engine-toggle').textContent='Скрыть анализ';}
      inspectOpponent(g);
      if(g.result) run(()=>maybeClaim(g));
    }
    if(hintOn && engineAllowed()) refreshHint();
  }, report);
  setView('play');
}
async function createRoom(isPublic) {
  const { id } = await client.request('create', { public:isPublic, mode:$('mode').value,rated:$('rated').checked });
  const g = await client.request('get', { id });
  watch(id, g);
  const url = new URL(location.href); url.hash = ''; url.search = ''; url.searchParams.set('game', id);
  const link = document.createElement('a'); link.href = url.href; link.textContent = 'Ссылка на партию';
  $('invite').replaceChildren(link, document.createTextNode(' · ' + id));
  $('invite').hidden = false; $('actions-section').open=true; log('game_created');
}
$('create').onclick = () => onlineAction(() => createRoom(false));
$('public').onclick = () => onlineAction(() => createRoom(true));
async function join(id) {
  await client.request('join', { id });
  const g = await client.request('get', { id });
  watch(id, g); notice(); log('game_joined');
}
$('join-form').onsubmit = e => { e.preventDefault(); onlineAction(() => join($('game-id').value.trim())); };
$('lobby').onclick = () => onlineAction(async () => {
  $('online-dialog').close();
  const panel=$('rooms-dialog');panel.showModal();
  stopLobby?.();
  stopLobby=client.watchLobby(rooms=>{
    const list=$('live-rooms');list.replaceChildren();
    if(!rooms.length) {const empty=document.createElement('p');empty.className='muted room-empty';empty.textContent='Пока нет открытых комнат. Новые партии появятся здесь автоматически.';list.append(empty);return;}
    for(const room of rooms) {
      const card=document.createElement('article');card.className='room-card';card.setAttribute('role','listitem');
      const identity=document.createElement('div'),name=document.createElement('strong'),detail=document.createElement('small');
      name.textContent=room.whiteName||'Игрок';detail.textContent=(MODES[room.mode]?.label||room.mode)+' · '+(room.rated?'Рейтинг':'Без рейтинга')+' · '+(room.whiteRating||700)+' ELO';
      identity.append(name,detail);
      const button=document.createElement('button');button.className='primary room-join';button.textContent='Играть';
      button.onclick=()=>{panel.close();onlineAction(()=>join(room.id));};
      card.append(identity,button);list.append(card);
    }
  },report);
});
$('close-rooms').onclick=()=>$('rooms-dialog').close();
$('rooms-dialog').addEventListener('close',()=>{stopLobby?.();stopLobby=null;});
$('close-player-profile').onclick=()=>$('player-profile-dialog').close();
$('refresh-history').onclick=()=>refreshGameHistory();
$('cancel-room').onclick = () => run(async () => {
  if (gameId && confirm('Закрыть комнату?')) await client.request('cancel',{ id:gameId });
});
for (const [button, action] of [['offer-draw','offer_draw'],['accept-draw','accept_draw'],['decline-draw','decline_draw']]) {
  $(button).onclick = () => run(() => client.request(action,{ id:gameId }));
}
$('resign').onclick = () => run(async () => {
  if (gameId && confirm('Сдаться в этой партии?')) await client.request('resign', { id:gameId });
});
$('ready-btn').onclick=()=>run(()=>client.request('ready',{id:gameId}));
async function maybeClaim(g) {
  if(settling || !user || !g.result || ![g.white,g.black].includes(user.uid)) return;
  if(g.claimBy===user.uid || (g.claimBy && g.claimOutcome!==g.result.outcome)) return;
  settling=true;
  try {
    await client.request(g.claimBy ? 'accept_claim' : 'claim',{id:g.id});
  } finally {
    settling=false;
    if(game?.id===g.id && game.status==='active' && game.claimBy && game.claimBy!==user?.uid &&
      game.claimOutcome===game.result?.outcome && !g.claimBy) queueMicrotask(()=>run(()=>maybeClaim(game)));
  }
}
function showBoardEvent(text,key,finished=false) {
  const el=$('board-event');
  const stage=el.parentElement;
  if(!text || historyPly!==null) {
    el.hidden=true;lastEventKey='';stage.classList.remove('check-stage','mate-stage');return;
  }
  if(key===lastEventKey) return;
  lastEventKey=key; clearTimeout(eventTimer);
  const isMate=finished&&/мат/i.test(text),isCheck=!finished&&text==='Шах';
  stage.classList.toggle('check-stage',isCheck);stage.classList.toggle('mate-stage',isMate);
  el.textContent=text; el.hidden=false; el.classList.toggle('result-event',finished);el.classList.toggle('check-event',text==='Шах');
  el.classList.toggle('win-event',finished&&/^Победа/.test(text));el.classList.toggle('loss-event',finished&&/^Поражение/.test(text));
  el.classList.remove('play-event'); void el.offsetWidth; el.classList.add('play-event');
  eventTimer=setTimeout(()=>{el.hidden=true;},finished?3600:2100);
}
$('accept-claim').onclick=()=>run(()=>client.request('accept_claim',{id:gameId}));
function profileDisplay() {
  updateNameAnimationGate();
  $('admin-nav').hidden=user?.uid!==ADMIN_UID;
  if(user?.uid!==ADMIN_UID) stopHint();
  if(user) {
    const state=$('auth-state'),name=document.createElement('span');
    name.textContent=user.profile.name;setNameAnimation(name,canUseNameAnimation(user.profile,user.uid));
    state.replaceChildren(document.createTextNode('Выполнен вход · '),name);
  } else $('auth-state').textContent=authMode==='register'?'Создай аккаунт, чтобы сохранить рейтинг и прогресс.':'Войди, чтобы играть онлайн и сохранять рейтинг.';
  $('auth-title').hidden=!!user; $('auth-state').hidden=!!user; const authModePanel=document.querySelector('.auth-mode');if(authModePanel)authModePanel.hidden=!!user;
  $('auth-form').hidden=!!user; $('google-login').hidden=!!user; $('logout').hidden=!user;
  $('identity-surface').hidden=!user;
  $('profile-display-name').textContent=user ? user.profile.name : 'Гость';
  setNameAnimation($('profile-display-name'),canUseNameAnimation());
  $('profile-handle').textContent=user?.profile.username ? '@'+user.profile.username : '';
  setNameAnimation($('profile-handle'),canUseNameAnimation());
  setAvatar($('profile-avatar'),user?.profile.avatarUrl);
  $('profile-progress').hidden=!user;
  if(user) {
    const p=levelFor(xp());
    $('level-name').textContent='Уровень '+p.level;
    $('xp-total').textContent=p.xp+' XP';
    $('xp-fill').style.width=(100*p.within/p.needed)+'%';
    $('xp-next').textContent=p.within+' / '+p.needed+' XP до следующего уровня';
  }
  $('stats').textContent=user ? 'Рейтинг '+user.profile.rating+' · партий '+user.profile.games+' · побед '+user.profile.wins+(user.profile.ratedAllowed?'':' · рейтинг ограничен') : 'Войди в аккаунт для просмотра статистики.';
  if(user) {
    $('name').value=user.profile.name;
    $('username').value=user.profile.username || 'player_'+user.uid.slice(0,8).toLowerCase();
    $('avatar-url').value=user.profile.avatarUrl || '';
  }
  if(game) renderPlayerIdentity();
  $('connection').textContent=user?'В сети':'Гость';
  $('guest-lock-note').hidden=!!user;
  $('connection-dot').classList.toggle('online',!!user);
}
function refreshLeaders() {
  let rankedRating=null,rankedPlace=null,rankRequest=0;
  return client.watchLeaderboard(rows=>{
    $('leader-empty').hidden=rows.length>0;
    $('leaders').replaceChildren(...rows.map(p=>{
      const li=document.createElement('li'), n=document.createElement('button'), r=document.createElement('b');
      const avatar=document.createElement('span');avatar.className='leader-avatar';
      setAvatar(avatar,p.avatarUrl);
      n.type='button';n.className='leader-profile-link';n.onclick=()=>openPlayerProfile(p.uid);
      const displayName=document.createElement('strong');displayName.textContent=p.name;
      setNameAnimation(displayName,user?.uid===ADMIN_UID||(user?.uid===p.uid&&Number(p?.rating||0)>=1200));
      n.append(displayName);
      if(p.username) {const handle=document.createElement('small');handle.textContent='@'+p.username;n.append(handle);}
      r.textContent=p.rating; li.append(avatar,n,r); return li;
    }));
    const self=$('leader-self');
    if(user) {
      self.hidden=false;self.replaceChildren();
      const label=document.createElement('span'),rank=document.createElement('strong'),name=document.createElement('b'),rating=document.createElement('span');
      label.className='leader-self-label';label.textContent='ТВОЁ МЕСТО';
      rank.textContent=rankedPlace?'#'+rankedPlace:'…';name.textContent=user.profile.name;setNameAnimation(name,user.uid===ADMIN_UID);
      rating.textContent=user.profile.rating+' ELO';self.append(label,rank,name,rating);
      if(rankedRating!==user.profile.rating) {
        rankedRating=user.profile.rating;const request=++rankRequest;
        client.rankFor(user.profile.rating).then(n=>{if(request===rankRequest&&user){rankedPlace=n;rank.textContent='#'+n;}}).catch(()=>{if(request===rankRequest)rank.textContent='—';});
      }
    } else self.hidden=true;
  },()=>{ $('leader-empty').textContent='Войди в аккаунт, чтобы увидеть рейтинг.'; });
}
let stopLeaders;
client.onUser((u,e)=>{
  user=u;
  if(!u) {premoves=[];premovePreview=-1;selected=null;}
  $('game-history-panel').hidden=!u;
  applyRewardPreferences();refreshRewards();profileDisplay();render();stopLeaders?.();
  if(u) stopLeaders=refreshLeaders();
  if(u&&currentView==='profile') refreshGameHistory();
  else { $('leaders').replaceChildren(); $('leader-empty').hidden=false; $('leader-empty').textContent='Войди в аккаунт, чтобы увидеть рейтинг.'; }
  if(e) report(e);
});
function setAuthMode(mode) {
  authMode=mode==='register'?'register':'login';
  const registering=authMode==='register';
  $('auth-title').textContent=registering?'Создание аккаунта':'Вход в аккаунт';
  $('auth-submit').textContent=registering?'Создать аккаунт':'Войти';
  $('password').autocomplete=registering?'new-password':'current-password';
  $('password-confirm-wrap').hidden=!registering;
  $('password-confirm').required=registering;
  $('auth-login-tab').classList.toggle('active',!registering);
  $('auth-register-tab').classList.toggle('active',registering);
  $('auth-login-tab').setAttribute('aria-selected',String(!registering));
  $('auth-register-tab').setAttribute('aria-selected',String(registering));
  $('auth-state').textContent=registering?'Создай аккаунт, чтобы сохранить рейтинг и прогресс.':'Войди, чтобы играть онлайн и сохранять рейтинг.';
}
$('auth-login-tab').onclick=()=>setAuthMode('login');
$('auth-register-tab').onclick=()=>setAuthMode('register');
async function login(method=authMode) {
  if(method==='register' && $('password').value!==$('password-confirm').value) {
    notice('Пароли не совпадают.'); return;
  }
  const selectedMethod=method==='login'?'email':method;
  const signedIn=await client.login(selectedMethod,$('email').value.trim(),$('password').value);
  if(!signedIn) return;
  user=signedIn;
  $('password').value='';$('password-confirm').value='';notice();
  applyRewardPreferences();refreshRewards();profileDisplay();render();setView('play');
  notice((method==='register'?'Аккаунт создан':'Вход выполнен')+' · '+signedIn.profile.name);
}
$('google-login').onclick=()=>run(()=>login('google'));
$('auth-form').onsubmit=e=>{e.preventDefault();run(()=>login());};
$('logout').onclick=()=>run(async()=>{
  if(game) $('local-mode').click();
  await client.login('logout'); setAuthMode('login');setView('play');
});
function profileMessage(text,error=false) {
  const el=$('profile-message');el.textContent=text;el.hidden=!text;el.classList.toggle('error-text',error);
}
$('avatar-url').oninput=()=>profileMessage('');
$('profile-form').onsubmit=async e=>{
  e.preventDefault();
  const button=$('save-profile');button.disabled=true;profileMessage('Проверяем данные…');
  try {
    const name=$('name').value.trim(),username=normalizeUsername($('username').value),avatarUrl=imageUrl($('avatar-url').value);
    if(name.length<3 || name.length>20) throw new Error('Ник должен содержать 3–20 символов.');
    await verifyImage(avatarUrl);
    profileMessage('Сохраняем…');
    const p=await client.request('profile',{name,username,avatarUrl});
    user.profile=p;profileDisplay();profileMessage('Профиль сохранён.');
  } catch(err) {profileMessage(err.code ? 'Не удалось сохранить профиль. Проверь подключение и попробуй снова.' : err.message || 'Не удалось сохранить профиль.',true);}
  finally {button.disabled=false;}
};
$('avatar-url').onblur=async()=>{
  const raw=$('avatar-url').value.trim();
  if(!raw) {setAvatar($('profile-avatar'),'');return;}
  try {const url=imageUrl(raw);await verifyImage(url);if($('avatar-url').value.trim()===raw) setAvatar($('profile-avatar'),url);}
  catch {profileMessage('По ссылке должно открываться изображение по HTTPS.',true);}
};
$('analytics').checked=metricsEnabled;
client.analyticsConsent(metricsEnabled).catch(()=>{});
$('analytics').onchange=()=>{
  metricsEnabled=$('analytics').checked;
  localStorage.setItem('tl-server-metrics',metricsEnabled?'yes':'no');
  client.analyticsConsent(metricsEnabled).then(()=>{if(metricsEnabled) log('interface_open');}).catch(report);
};
function stopHint() {
  hintOn=false; hintAbort?.abort(); hintMove='';engineVariations=[];engineFen='';selectedVariation='';
  $('engine-result').hidden=true;$('engine-candidates').hidden=true;$('engine-toggle').textContent='Личные подсказки · анализ';
}
function variationScore(v) {
  if(v.mate!==null)return v.mate>0?100000-Math.abs(v.mate)*1000:-100000+Math.abs(v.mate)*1000;
  return v.scoreCp||0;
}
const OPENING_LINES=[
  ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7'],
  ['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d3','d6'],
  ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3'],
  ['e4','e6','d4','d5','Nc3','Nf6'],
  ['e4','c6','d4','d5','Nc3','dxe4','Nxe4','Bf5'],
  ['d4','d5','c4','e6','Nc3','Nf6','Bg5','Be7'],
  ['d4','Nf6','c4','g6','Nc3','Bg7','e4','d6'],
  ['c4','e5','Nc3','Nf6','g3','d5'],
  ['Nf3','d5','g3','Nf6','Bg2','e6','O-O','Be7']
];
function isTheoreticalMove(fen,uci) {
  try {
    const chess=new Chess(fen),move=chess.move({from:uci.slice(0,2),to:uci.slice(2,4),...(uci.length>4?{promotion:uci[4]}:{})});
    if(!move)return false;
    const history=(game?game.san:local.history()).slice(0,currentPly());
    return OPENING_LINES.some(line=>history.length<line.length&&history.every((san,i)=>line[i]===san)&&line[history.length]===move.san);
  } catch {return false;}
}
function variationMark(v,index,bestScore,fen='') {
  const loss=Math.max(0,Math.round(bestScore-variationScore(v)));
  if(fen&&loss<=50&&isTheoreticalMove(fen,v.bestMove))return CLASSIFICATIONS.find(x=>x.id==='book');
  if(loss<=10&&fen&&v.pv?.[1])try {
    const chess=new Chess(fen),uci=v.bestMove;
    const move=chess.move({from:uci.slice(0,2),to:uci.slice(2,4),...(uci.length>4?{promotion:uci[4]}:{})});
    if(move) {
      const replyUci=v.pv[1],reply=chess.move({from:replyUci.slice(0,2),to:replyUci.slice(2,4),...(replyUci.length>4?{promotion:replyUci[4]}:{})});
      const value={p:100,n:320,b:330,r:500,q:900,k:20000};
      const offered=value[move.piece]-(move.captured?value[move.captured]:0);
      if(move.piece!=='p'&&offered>=250&&reply?.to===move.to&&reply.captured===move.piece)
        return CLASSIFICATIONS.find(x=>x.id==='brilliant');
    }
  } catch {}
  if(index===0)return CLASSIFICATIONS.find(x=>x.id==='best');
  const id=loss<=10?'great':loss<=25?'excellent':loss<=50?'good':loss<=100?'inaccuracy':loss<=200?'mistake':'blunder';
  return CLASSIFICATIONS.find(x=>x.id===id);
}
function renderEngineCandidates(fen) {
  const box=$('engine-candidates');if(!box)return;
  box.replaceChildren();box.hidden=!hintOn||!engineVariations.length;
  if(box.hidden)return;
  const bestScore=Math.max(...engineVariations.map(variationScore));
  engineVariations.forEach((v,index)=>{
    const move=new Chess(fen).move({from:v.bestMove.slice(0,2),to:v.bestMove.slice(2,4),...(v.bestMove.length>4?{promotion:v.bestMove[4]}:{})});
    if(!move)return;
    const mark=variationMark(v,index,bestScore),row=document.createElement('button');
    row.type='button';row.className='engine-candidate'+(selectedVariation===v.bestMove?' selected':'');
    const rank=document.createElement('span');rank.className='engine-candidate-rank';rank.textContent=String(index+1);
    const san=document.createElement('strong');san.textContent=move.san;
    const badge=document.createElement('span');badge.className='engine-candidate-grade';badge.style.setProperty('--grade',mark?.color||'#888');
    if(mark?.image){const img=document.createElement('img');img.src=mark.image;img.alt='';badge.append(img);}else badge.textContent=(mark?.symbol||'•')+' '+(mark?.label||'Вариант');
    const score=document.createElement('small');score.textContent=v.mate!==null?'мат в '+Math.abs(v.mate):((v.scoreCp>=0?'+':'')+(v.scoreCp/100).toFixed(2));
    row.append(rank,san,badge,score);
    row.setAttribute('aria-pressed',String(selectedVariation===v.bestMove));
    row.onclick=()=>{selectedVariation=v.bestMove;hintMove=v.bestMove;$('engine-result').textContent=mark?.label+' ход · '+move.san;renderEngineCandidates(fen);render();};
    box.append(row);
  });
  const selected=engineVariations.find(v=>v.bestMove===selectedVariation);
  if(selected){
    const note=document.createElement('small');note.className='muted engine-candidate-note';note.textContent='Выбери вариант, чтобы увидеть его на доске.';box.append(note);
    const play=document.createElement('button');play.type='button';play.className='primary engine-candidate-play';play.textContent='Сделать выбранный ход';
    const chessNow=position(),turn=game?game.status==='active'&&game[ chessNow.turn()==='w'?'white':'black']===user?.uid&&!pendingMove:!chessNow.isGameOver();
    play.disabled=historyPly!==null||!turn||busy;
    play.onclick=()=>playEngineCandidate(selected.bestMove,fen);
    box.append(play);
  }
}
async function playEngineCandidate(uci,fen) {
  if(!engineAllowed()||!hintOn||historyPly!==null)return;
  const chess=position(),move=chess.moves({verbose:true}).find(m=>m.from===uci.slice(0,2)&&m.to===uci.slice(2,4)&&(!m.promotion||m.promotion===uci[4]));
  if(!move)return;
  selected=move.from;
  await selectSquare(move.to,chess.get(move.to),move,true);
}
async function refreshHint() {
  if(!hintOn||!engineAllowed())return;
  hintAbort?.abort();hintAbort=new AbortController();
  const signal=hintAbort.signal,fen=position().fen();engineFen='';
  $('engine-result').hidden=false;$('engine-result').textContent='Ищу продолжения…';
  $('engine-candidates').hidden=true;
  try {
    const variations=await analyzeVariations(fen,7,3,signal);
    if(signal.aborted||position().fen()!==fen)return;
    engineVariations=variations;engineFen=fen;
    if(!selectedVariation||!variations.some(v=>v.bestMove===selectedVariation))selectedVariation=variations[0]?.bestMove||'';
    hintMove=selectedVariation||variations[0]?.bestMove||'';
    const best=new Chess(fen).move({from:variations[0].bestMove.slice(0,2),to:variations[0].bestMove.slice(2,4),...(variations[0].bestMove.length>4?{promotion:variations[0].bestMove[4]}:{})});
    $('engine-result').textContent=variations.length+' варианта · лучший: '+(best?.san||variations[0].bestMove);
    renderEngineCandidates(fen);render();
  } catch(e) {if(!signal.aborted){stopHint();report(e);render();}}
}
$('engine-toggle').onclick=()=>{
  if(!engineAllowed()) return;
  if(hintOn) {stopHint();render();return;}
  hintOn=true; $('engine-toggle').textContent='Скрыть анализ'; refreshHint();
};
// Background fair-play checks never expose engine suggestions to players.
async function inspectOpponent(g) {
  if(!user || checking.has(g.id) || checked.has(g.id) || g.moves.length<20) return;
  if(g.white!==user.uid && g.black!==user.uid) return;
  const color=g.white===user.uid?'b':'w';
  const opponentTurns=g.moves.filter((_,i)=>(i%2===0?'w':'b')===color).length;
  const lastChecked=inspectedOpponentTurns.get(g.id)||0;
  if(opponentTurns<10 || (lastChecked && opponentTurns-lastChecked<5)) return;
  inspectedOpponentTurns.set(g.id,opponentTurns);
  checking.add(g.id);
  try {
    const evidence=await checkMoves(g.moves,color,10);
    if(evidence.length===10 && evidence.every(x=>x.played===x.best) && gameId===g.id && game?.status==='active') {
      await client.request('report',{id:g.id,suspect:color==='w'?g.white:g.black,evidence});
      checked.add(g.id);
      notice('Партия отправлена на проверку.');
    }
  } catch(e) {
    if(gameId===g.id&&game?.status==='active') notice(user.uid===ADMIN_UID?'Автопроверка не отправилась: '+friendlyError(e):'Автопроверка временно недоступна. Партия продолжается.');
  } finally {
    checking.delete(g.id);
    const latest=game;
    if(!checked.has(g.id)&&gameId===g.id&&latest?.status==='active') {
      const latestTurns=latest.moves.filter((_,i)=>(i%2===0?'w':'b')===color).length;
      if(latestTurns-(inspectedOpponentTurns.get(g.id)||0)>=5) queueMicrotask(()=>inspectOpponent(latest));
    }
  }
}

function stopSearch() {
  searching=false; clearTimeout(searchTimer); $('stop-search').hidden=true; $('search').hidden=false; $('search-shortcut').hidden=true;
}
$('stop-search').onclick=()=>run(async()=>{
  stopSearch(); if(ownRoom) {try {await client.request('cancel',{id:ownRoom});} finally {ownRoom=null;}}
  $('local-mode').click(); notice('Поиск остановлен.');
});
$('search').onclick=()=>onlineAction(async()=>{
  if(searching) return;
  searching=true; $('actions-section').open=true; $('search').hidden=true; $('stop-search').hidden=false;
  const mode=$('mode').value,rated=$('rated').checked, started=Date.now();
  async function poll() {
    if(!searching) return;
    try {
      const rooms=await client.request('lobby');
      const range=Math.min(600,150+Math.floor((Date.now()-started)/10000)*100);
      const match=rooms.filter(r=>r.mode===mode && r.rated===rated && Math.abs(r.whiteRating-user.profile.rating)<=range)
        .sort((a,b)=>Math.abs(a.whiteRating-user.profile.rating)-Math.abs(b.whiteRating-user.profile.rating))[0];
      if(match) {
        try {
          await client.request('join',{id:match.id});
          if(ownRoom) await client.request('cancel',{id:ownRoom}).catch(()=>{});
          ownRoom=null; stopSearch(); watch(match.id,await client.request('get',{id:match.id})); notice(); return;
        } catch(e) { if(!ownRoom) throw e; }
      }
      if(!ownRoom) {
        const r=await client.request('create',{public:true,mode,rated}); ownRoom=r.id;
        watch(r.id,await client.request('get',{id:r.id})); notice('Ищем соперника по рейтингу…');
      } else {
        const g=await client.request('get',{id:ownRoom});
        if(g.status!=='waiting') {ownRoom=null;stopSearch();return;}
      }
      searchTimer=setTimeout(poll,5000);
    } catch(e) {stopSearch();report(e);}
  }
  await poll();
});
async function loadReports() {
  const rows=await client.reports(), list=$('report-list'); list.replaceChildren();
  if(!rows.length) { const p=document.createElement('p');p.className='muted';p.textContent='Нет ожидающих проверок.';list.append(p); }
  for(const r of rows) {
    const b=document.createElement('button');b.className='secondary';b.textContent='Проверить '+r.id.slice(0,8)+' · '+r.matchCount+'/'+r.sampleCount;
    b.onclick=()=>run(async()=>{
      const g=await client.request('get',{id:r.gameId});
      reviewing=r; stopHint(); watch(g.id,g);
      $('review-controls').hidden=false;
      $('verify-result').textContent='';
      $('review-info').textContent='Партия '+g.id+' · UID '+r.suspect;
      notice('Открыта проверка. Можно включить личные подсказки.');
    }); list.append(b);
  }
}
$('refresh-reports').onclick=()=>run(loadReports);
$('refresh-live').onclick=()=>run(async()=>{
  const rows=await client.liveGames(), list=$('live-list'); list.replaceChildren();
  if(!rows.length) {const p=document.createElement('p');p.className='muted';p.textContent='Нет активных партий.';list.append(p);}
  for(const r of rows) {
    const b=document.createElement('button');b.className='secondary';b.textContent=r.whiteName+' · '+r.blackName+' · Смотреть';
    b.onclick=()=>run(async()=>{
      const g=await client.request('get',{id:r.id});reviewing={id:r.id,live:true};stopHint();
      $('review-controls').hidden=true;watch(r.id,g);notice('Режим наблюдения.');
    });list.append(b);
  }
});
$('verify-report').onclick=()=>run(async()=>{
  if(!reviewing || reviewing.live || !game) return;
  const r=reviewing,g=game;
  $('verify-result').textContent='Выполняется проверка…';
  const evidence=await checkMoves(g.moves,g.white===r.suspect?'w':'b',r.sampleCount);
  const matches=evidence.filter(x=>x.played===x.best).length;
  $('verify-result').textContent='Повторный анализ · '+matches+'/'+evidence.length+' совпадений';
});
$('restrict-form').onsubmit=e=>{e.preventDefault();run(async()=>{
  if(confirm('Отключить рейтинговые партии для этого UID?')) {
    await client.request('admin_restrict',{uid:$('restrict-uid').value.trim(),allowed:false});notice('Рейтинг ограничен.');
  }
});};
$('rating-form').onsubmit=e=>{e.preventDefault();run(async()=>{
  const uid=$('restrict-uid').value.trim();if(!uid) return notice('Укажи UID.');
  if(!confirm('Изменить рейтинг этого игрока?')) return;
  await client.request('admin_rating',{uid,rating:Number($('admin-rating').value)});notice('Рейтинг изменён.');
});};
$('restore-rated').onclick=()=>run(async()=>{
  const uid=$('restrict-uid').value.trim();if(!uid) return notice('Укажи UID.');
  await client.request('admin_restrict',{uid,allowed:true});notice('Доступ восстановлен.');
});
for(const [id,isVoid] of [['void-game',true],['resume-game',false]]) $(id).onclick=()=>run(async()=>{
  if(!reviewing || !confirm(isVoid?'Отменить партию?':'Продолжить партию?')) return;
  await client.request('admin_resolve',{id:reviewing.id,void:isVoid}); reviewing=null;
  $('review-controls').hidden=true; setView('admin'); await loadReports();
});
$('restrict-suspect').onclick=()=>run(async()=>{
  if(reviewing && confirm('Ограничить рейтинговые партии игрока?')) {
    await client.request('admin_restrict',{uid:reviewing.suspect,allowed:false});notice('Доступ к рейтингу ограничен.');
  }
});
const inviteId=new URL(location.href).searchParams.get('game');
if(inviteId && /^[a-f0-9]{24}$/.test(inviteId)) {
  $('game-id').value=inviteId; notice('Код приглашения заполнен. Войди в аккаунт и подключись.');
}
setAuthMode('login');setupAppearance();applyRewardPreferences();refreshRewards();setupMarkTools();setupBoardPreferences(); setView(location.hash.slice(1)||'play',false); render();
