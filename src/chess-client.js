import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, doc, collection, getDoc, getDocs, setDoc, updateDoc, runTransaction,
  query, where, orderBy, limit, onSnapshot, serverTimestamp, writeBatch, getCountFromServer } from 'firebase/firestore';
import { getAnalytics, isSupported, setAnalyticsCollectionEnabled, logEvent } from 'firebase/analytics';
import { Chess } from 'chess.js';
import { firebaseConfig } from './firebase-config.js';
import { MODES, ratingAfter } from './rating.js';
import { earnedXp } from './progression.js';
import { normalizeUsername, imageUrl } from './identity.js';
import { resultFromMoves, resultForPosition } from './game-result.js';

export const ADMIN_UID = 'mCzn10QCDWcelEHGlqoIY5YnTcE2';
const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
const ref = (path,id) => doc(db,path,id);
const stamp = () => serverTimestamp();
const ms = t => Math.floor(t?.toMillis?.() || 0);
const fail = message => { throw Object.assign(new Error(message), { code:'app/error' }); };
function id24() {
  return [...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');
}
function decoded(id,g) {
  const chess = new Chess(), san = [];
  for (const m of g.moves) {
    const move = chess.move({from:m.from,to:m.to,...(m.promotion ? {promotion:m.promotion} : {})});
    san.push(move.san);
  }
  const elapsed = Math.max(0,ms(g.turnAt)-ms(g.prevTurnAt));
  const inc = g.moves.length ? MODES[g.mode].increment : 0;
  const remaining = {white:g.whiteMs, black:g.blackMs};
  if (g.status === 'active' && g.moves.length) {
    const previous = g.turn === 'w' ? 'black' : 'white';
    remaining[previous] = Math.max(0,remaining[previous]-elapsed+inc);
  }
  return {...g,id,fen:chess.fen(),san,result:resultForPosition(chess),remaining,lastMoveAt:ms(g.turnAt),readyAtMs:ms(g.readyAt)};
}
function initialProfile(uid) {
  return {name:'Игрок '+uid.slice(0,6),rating:uid===ADMIN_UID?1500:700,games:0,wins:0,draws:0,losses:0,ratedAllowed:true,lastRatedGame:'',xp:0,boardTheme:'lavender',pieceSkin:'classic'};
}
export function createChessClient() {
  let analytics, analyticsEnabled = false;
  const ready = new Promise(resolve => {
    const stop = onAuthStateChanged(auth, u => { stop(); resolve(u); });
  });
  async function ensureProfile(u) {
    if (!u) return null;
    const r=ref('profiles',u.uid);
    await runTransaction(db,async tx=>{ if (!(await tx.get(r)).exists()) tx.set(r,initialProfile(u.uid)); });
    return {uid:u.uid,profile:(await getDoc(r)).data()};
  }
  async function signIn() {
    await ready;
    if (!auth.currentUser) fail('Войди в профиль через Google или почту.');
    return ensureProfile(auth.currentUser);
  }
  async function login(method,email,password) {
    if (method==='logout') { await signOut(auth); return null; }
    let result;
    if (method==='google') {
      try { result=await signInWithPopup(auth,new GoogleAuthProvider()); }
      catch(e) {
        if (['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].includes(e.code)) {
          await signInWithRedirect(auth,new GoogleAuthProvider()); return null;
        }
        throw e;
      }
    } else if (method==='register') result=await createUserWithEmailAndPassword(auth,email,password);
    else result=await signInWithEmailAndPassword(auth,email,password);
    return ensureProfile(result.user);
  }
  async function request(action,d={}) {
    const me=await signIn(), uid=me.uid;
    if (action==='profile') {
      const username=normalizeUsername(d.username), avatarUrl=imageUrl(d.avatarUrl);
      if(typeof d.name!=='string' || d.name.length<3 || d.name.length>20) throw new Error('Ник должен содержать 3–20 символов.');
      const profileRef=ref('profiles',uid), handleRef=ref('handles',username);
      await runTransaction(db,async tx=>{
        const current=await tx.get(profileRef);
        if(!current.exists()) fail('Профиль не найден.');
        const old=current.data().username||'';
        const handle=await tx.get(handleRef);
        const oldRef=old && old!==username ? ref('handles',old) : null;
        const oldHandle=oldRef ? await tx.get(oldRef) : null;
        if(handle.exists() && handle.data().uid!==uid) throw new Error('Этот юзернейм уже занят.');
        if(!handle.exists()) tx.set(handleRef,{uid});
        if(oldRef && oldHandle?.exists() && oldHandle.data().uid===uid) tx.delete(oldRef);
        tx.update(profileRef,{name:d.name,username,avatarUrl});
      });
      return (await getDoc(profileRef)).data();
    }
    if(action==='appearance') {
      const themes=['lavender','wood','forest','ocean','sand','slate','rose','mint','cherry','ice','olive','coffee','indigo','pearl','plum','copper'];
      const changes={};
      if(d.boardTheme!==undefined) { if(!themes.includes(d.boardTheme)) fail('Неизвестная тема доски.'); changes.boardTheme=d.boardTheme; }
      if(d.pieceSkin!==undefined) { if(typeof d.pieceSkin!=='string'||! /^[a-z0-9_-]{1,48}$/.test(d.pieceSkin)) fail('Неизвестный набор фигур.'); changes.pieceSkin=d.pieceSkin; }
      if(!Object.keys(changes).length) fail('Нет параметров оформления.');
      await updateDoc(ref('profiles',uid),changes);
      return changes;
    }
    if(action==='friend_status') {
      if(!d.uid||d.uid===uid) return {state:'self'};
      const pair=[uid,d.uid].sort().join('_');
      const [friend,outgoing,incoming]=await Promise.all([
        getDoc(ref('friendships',pair)),getDoc(ref('friendRequests',uid+'_'+d.uid)),getDoc(ref('friendRequests',d.uid+'_'+uid))
      ]);
      if(friend.exists()) return {state:'friends'};
      if(incoming.exists()&&incoming.data().status==='pending') return {state:'incoming'};
      if(outgoing.exists()&&outgoing.data().status==='pending') return {state:'outgoing'};
      return {state:'none'};
    }
    if(action==='friend_request') {
      if(!d.uid||d.uid===uid) fail('Нельзя добавить этот аккаунт в друзья.');
      const pair=[uid,d.uid].sort().join('_'),requestRef=ref('friendRequests',uid+'_'+d.uid);
      await runTransaction(db,async tx=>{
        const [friend,target,oldRequest]=await Promise.all([tx.get(ref('friendships',pair)),tx.get(ref('profiles',d.uid)),tx.get(requestRef)]);
        if(!target.exists()) fail('Игрок не найден.');
        if(friend.exists()) fail('Вы уже в друзьях.');
        const record={from:uid,to:d.uid,status:'pending',createdAt:stamp()};
        if(oldRequest.exists()&&oldRequest.data().status==='pending') fail('Запрос уже отправлен.');
        if(oldRequest.exists()) tx.update(requestRef,record); else tx.set(requestRef,record);
      }); return;
    }
    if(action==='friend_accept'||action==='friend_reject') {
      const requestRef=ref('friendRequests',d.id);
      await runTransaction(db,async tx=>{
        const snap=await tx.get(requestRef);if(!snap.exists()) fail('Запрос уже недоступен.');
        const request=snap.data();if(request.to!==uid||request.status!=='pending') fail('Запрос уже обработан.');
        if(action==='friend_accept') {
          const pair=[request.from,request.to].sort().join('_'),friendRef=ref('friendships',pair);
          tx.update(requestRef,{status:'accepted'});
          tx.set(friendRef,{users:[request.from,request.to].sort(),createdAt:stamp()});
        } else tx.update(requestRef,{status:'rejected'});
      }); return;
    }
    if(action==='friend_remove') {
      const pair=[uid,d.uid].sort().join('_');
      const snap=await getDoc(ref('friendships',pair));
      if(snap.exists()) await runTransaction(db,async tx=>{const fresh=await tx.get(ref('friendships',pair));if(fresh.exists()&&fresh.data().users.includes(uid))tx.delete(ref('friendships',pair));});
      return;
    }
    if(action==='friend_list') {
      const [friends,incoming]=await Promise.all([
        getDocs(query(collection(db,'friendships'),where('users','array-contains',uid),limit(100))),
        getDocs(query(collection(db,'friendRequests'),where('to','==',uid),where('status','==','pending'),limit(50)))
      ]);
      const friendIds=friends.docs.map(s=>s.data().users.find(x=>x!==uid)).filter(Boolean);
      const profiles=await Promise.all(friendIds.map(async id=>({uid:id,profile:await publicProfile(id)})));
      return {friends:profiles.filter(x=>x.profile),incoming:incoming.docs.map(s=>({...s.data(),id:s.id}))};
    }
    if(action==='game_invite') {
      if(!d.gameId||!d.uid||d.uid===uid) fail('Выбери друга для приглашения.');
      const gameRef=ref('games',d.gameId),inviteRef=ref('gameInvites',id24());
      await runTransaction(db,async tx=>{
        const [g,friend]=await Promise.all([tx.get(gameRef),tx.get(ref('friendships',[uid,d.uid].sort().join('_')))]);
        if(!friend.exists()) fail('Приглашать можно только друзей.');
        if(!g.exists()||g.data().white!==uid||g.data().status!=='waiting') fail('Создай комнату перед приглашением.');
        tx.set(inviteRef,{gameId:d.gameId,from:uid,to:d.uid,status:'pending',createdAt:stamp()});
      }); return;
    }
    if(action==='game_invite_accept'||action==='game_invite_reject') {
      const inviteRef=ref('gameInvites',d.id);
      await runTransaction(db,async tx=>{
        const snap=await tx.get(inviteRef);if(!snap.exists()) fail('Приглашение уже недоступно.');
        const invite=snap.data();if(invite.to!==uid||invite.status!=='pending') fail('Приглашение уже обработано.');
        tx.update(inviteRef,{status:action==='game_invite_accept'?'accepted':'rejected'});
      });
      return action==='game_invite_accept'?{gameId:(await getDoc(inviteRef)).data().gameId}:null;
    }
    if (action==='lobby') {
      const s=await getDocs(query(collection(db,'games'),where('status','==','waiting'),where('visibility','==','public'),limit(50)));
      return s.docs.map(x=>({...x.data(),id:x.id})).filter(x=>x.white!==uid);
    }
    if (action==='create') {
      const id=id24(), mode=d.mode||'blitz', rated=d.rated!==false;
      if (!MODES[mode]) fail('Неизвестный режим.');
      if (rated && !me.profile.ratedAllowed) fail('Рейтинговые партии временно недоступны.');
      await setDoc(ref('games',id),{
        white:uid,black:null,whiteName:me.profile.name,blackName:'',whiteRating:me.profile.rating,blackRating:0,
        status:'waiting',visibility:d.public?'public':'invite',mode,rated,moves:[],turn:'w',
        whiteMs:MODES[mode].base,blackMs:MODES[mode].base,turnAt:stamp(),prevTurnAt:stamp(),
        createdAt:stamp(),updatedAt:stamp(),readyAt:stamp(),readyWhite:false,readyBlack:false,
        drawOffer:'',claimBy:'',claimOutcome:'',outcome:'',reason:'',settled:false
      }); return {id};
    }
    const r=ref('games',d.id);
    if (action==='get') {
      const s=await getDoc(r); if(!s.exists()) fail('Партия не найдена.');
      return decoded(s.id,s.data());
    }
    if (action==='report') {
      const batch=writeBatch(db);
      batch.update(r,{status:'review',updatedAt:stamp()});
      batch.set(ref('reports',d.id),{gameId:d.id,reporter:uid,suspect:d.suspect,sampleCount:d.evidence.length,
        matchCount:d.evidence.length,evidence:d.evidence,createdAt:stamp(),status:'pending',kind:'engine-match'});
      await batch.commit(); return;
    }
    if (action.startsWith('admin_')) {
      if(uid!==ADMIN_UID) fail('Нет доступа.');
      if(action==='admin_rating') {
        if(!Number.isInteger(d.rating) || d.rating<0 || d.rating>4000) fail('Рейтинг должен быть от 0 до 4000.');
        return updateDoc(ref('profiles',d.uid),{rating:d.rating});
      }
      if(action==='admin_restrict') return updateDoc(ref('profiles',d.uid),{ratedAllowed:d.allowed});
      if(action==='admin_resolve') {
        const batch=writeBatch(db);
        batch.update(r,d.void ? {status:'cancelled',reason:'review-void',updatedAt:stamp()} :
          {status:'active',turnAt:stamp(),prevTurnAt:stamp(),updatedAt:stamp()});
        batch.update(ref('reports',d.id),{status:d.void?'void':'dismissed'}); return batch.commit();
      }
    }
    return runTransaction(db,async tx=>{
      const snap=await tx.get(r); if(!snap.exists()) fail('Партия не найдена.');
      const g=snap.data(), white=g.white===uid;
      const update=x=>tx.update(r,{...x,updatedAt:stamp()});
      if(action==='join') {
        if(g.status!=='waiting'||white) fail('Комната уже занята.');
        update({black:uid,blackName:me.profile.name,blackRating:me.profile.rating,status:'ready',readyAt:stamp()}); return;
      }
      if(action==='ready') {
        if(g.status!=='ready') return;
        const w=g.readyWhite||white,b=g.readyBlack||!white;
        update({readyWhite:w,readyBlack:b,status:w&&b?'active':'ready',
          ...(w&&b?{turnAt:stamp(),prevTurnAt:stamp()}: {})}); return;
      }
      if(action==='cancel' || action==='start_timeout') {
        update({status:'cancelled',reason:action==='cancel'?'cancelled':'start-timeout'}); return;
      }
      if(action==='move') {
        const chess=new Chess();
        for(const m of g.moves) chess.move({from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})});
        const played=chess.move(d.move); if(!played) fail('Недопустимый ход.');
        const spent=ms(g.turnAt)-ms(g.prevTurnAt), inc=g.moves.length?MODES[g.mode].increment:0;
        update({moves:[...g.moves,{from:played.from,to:played.to,promotion:played.promotion||''}],
          turn:g.turn==='w'?'b':'w',turnAt:stamp(),prevTurnAt:g.turnAt,drawOffer:'',
          ...(g.turn==='w'?{blackMs:g.blackMs-spent+inc}:{whiteMs:g.whiteMs-spent+inc})});
        return;
      }
      if(action==='offer_draw' || action==='decline_draw') {
        update({drawOffer:action==='offer_draw'?uid:''}); return;
      }
      if(action==='claim') {
        const result=resultFromMoves(g.moves);
        if(g.status!=='active' || (g.white!==uid && g.black!==uid) || !result || g.claimBy) return;
        update({claimBy:uid,claimOutcome:result.outcome}); return;
      }
      let outcome,reason;
      if(action==='resign') { outcome=white?'black':'white'; reason='resignation'; }
      else if(action==='timeout') { outcome=g.turn==='w'?'black':'white'; reason='timeout'; }
      else if(action==='accept_draw') { outcome='draw'; reason='agreement'; }
      else if(action==='accept_claim') {
        const result=resultFromMoves(g.moves);
        if(!result || !g.claimBy || g.claimBy===uid || result.outcome!==g.claimOutcome) fail('Результат партии не подтверждён.');
        outcome=result.outcome; reason='claim';
      }
      else fail('Неизвестное действие.');
      if(g.rated) {
        const wr=ref('profiles',g.white),br=ref('profiles',g.black);
        const [ws,bs]=await Promise.all([tx.get(wr),tx.get(br)]);
        const w=ws.data(),b=bs.data(),score=outcome==='draw'?500:outcome==='white'?1000:0;
        for(const [pr,p,s,opp] of [[wr,w,score,b.rating],[br,b,1000-score,w.rating]]) {
          const rating=ratingAfter(p.rating,opp,s);
          tx.update(pr,{rating,xp:(p.xp||0)+earnedXp(p.rating,rating,s),games:p.games+1,wins:p.wins+(s===1000?1:0),
            draws:p.draws+(s===500?1:0),losses:p.losses+(s===0?1:0),lastRatedGame:d.id});
        }
      }
      update({status:'finished',outcome,reason,settled:g.rated});
    });
  }
  async function publicProfile(uid) {
    if(!uid) return null;
    const s=await getDoc(ref('profiles',uid)); return s.exists()?s.data():null;
  }
  function watchGame(id,callback,error) {
    return onSnapshot(ref('games',id),{includeMetadataChanges:true},s=>{
      if(s.metadata.hasPendingWrites) return;
      try { if(s.exists()) callback(decoded(id,s.data())); } catch(e) { error?.(e); }
    },error);
  }
  function watchLobby(callback,error) {
    let stop=()=>{},cancelled=false;
    ready.then(async()=>{
      if(!auth.currentUser) { error?.(); return; }
      if(cancelled) return;
      const uid=auth.currentUser.uid;
      let waiting=[],active=[];
      const emit=()=>callback([...waiting,...active].filter(x=>x.white!==uid&&x.black!==uid));
      const a=onSnapshot(query(collection(db,'games'),where('status','==','waiting'),where('visibility','==','public'),limit(50)),s=>{waiting=s.docs.map(x=>({...x.data(),id:x.id}));emit();},error);
      const b=onSnapshot(query(collection(db,'games'),where('status','==','active'),where('visibility','==','public'),limit(50)),s=>{active=s.docs.map(x=>({...x.data(),id:x.id}));emit();},error);
      stop=()=>{a();b();};
    }).catch(error);
    return ()=>{cancelled=true;stop();};
  }
  async function rankFor(rating) {
    await signIn();
    const count=await getCountFromServer(query(collection(db,'profiles'),where('rating','>',rating)));
    return count.data().count+1;
  }
  async function gameHistory() {
    const {uid}=await signIn();
    const [white,black]=await Promise.all([
      getDocs(query(collection(db,'games'),where('white','==',uid),limit(50))),
      getDocs(query(collection(db,'games'),where('black','==',uid),limit(50)))
    ]);
    const unique=new Map([...white.docs,...black.docs].map(s=>[s.id,{...s.data(),id:s.id}]));
    return [...unique.values()].filter(g=>g.status==='finished').sort((a,b)=>(b.updatedAt?.toMillis?.()||0)-(a.updatedAt?.toMillis?.()||0)).slice(0,50);
  }
  function watchLeaderboard(callback,error) {
    let stop=()=>{},cancelled=false;
    ready.then(async ()=>{
      if(!auth.currentUser) { error?.(); return; }
      if(cancelled) return;
      stop=onSnapshot(query(collection(db,'profiles'),orderBy('rating','desc'),limit(50)),s=>
        callback(s.docs.map(x=>({...x.data(),uid:x.id}))),error);
    }).catch(error);
    return ()=>{cancelled=true;stop();};
  }
  async function liveGames() {
    await signIn();
    const s=await getDocs(query(collection(db,'games'),where('status','==','active'),limit(50)));
    return s.docs.map(x=>({...x.data(),id:x.id})).filter(g=>g.white!==auth.currentUser.uid && g.black!==auth.currentUser.uid);
  }
  async function reports() {
    await signIn();
    const s=await getDocs(query(collection(db,'reports'),where('status','==','pending'),limit(50)));
    return s.docs.map(x=>({...x.data(),id:x.id}));
  }
  function onUser(cb) { return onAuthStateChanged(auth,async u=>{
    try { cb(u?await ensureProfile(u):null); } catch(e) { cb(null,e); }
  }); }
  async function analyticsConsent(enabled) {
    analyticsEnabled=enabled;
    if(!enabled && analytics) setAnalyticsCollectionEnabled(analytics,false);
    if(enabled && await isSupported()) {
      analytics ||= getAnalytics(app);
      setAnalyticsCollectionEnabled(analytics,analyticsEnabled);
    }
  }
  async function metric(event) { if(analyticsEnabled && analytics) logEvent(analytics,event); }
  function watchInvites(callback,error) {
    let stop=()=>{},cancelled=false;
    ready.then(()=>{
      if(!auth.currentUser){error?.();return;} if(cancelled)return;
      stop=onSnapshot(query(collection(db,'gameInvites'),where('to','==',auth.currentUser.uid),where('status','==','pending'),limit(20)),s=>callback(s.docs.map(x=>({...x.data(),id:x.id}))),error);
    }).catch(error);
    return ()=>{cancelled=true;stop();};
  }
  return {signIn,login,onUser,request,publicProfile,watchGame,watchLobby,watchInvites,rankFor,gameHistory,watchLeaderboard,reports,liveGames,analyticsConsent,metric};
}
