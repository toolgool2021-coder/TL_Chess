const {test,before,after}=require('node:test');
const {readFileSync}=require('node:fs');
const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');
const {doc,setDoc,updateDoc,serverTimestamp,getDoc,writeBatch}=require('firebase/firestore');
let env;
const admin='mCzn10QCDWcelEHGlqoIY5YnTcE2';
const profile=(name,rating=700)=>({name,rating,games:0,wins:0,draws:0,losses:0,ratedAllowed:true,lastRatedGame:''});
const db=uid=>env.authenticatedContext(uid).firestore();
const stamp=()=>serverTimestamp();
const id='0123456789abcdef01234567';
before(async()=>{env=await initializeTestEnvironment({projectId:'demo-tl-chess',firestore:{rules:readFileSync('firestore.rules','utf8')}});});
after(async()=>{await env?.cleanup();});
test('profiles enforce initial rating and admin privileges',async()=>{
  await assertSucceeds(setDoc(doc(db('alice'),'profiles/alice'),profile('Alice')));
  await assertSucceeds(setDoc(doc(db('bob'),'profiles/bob'),profile('Bob')));
  await assertFails(setDoc(doc(db('mallory'),'profiles/mallory'),profile('Mallory',1500)));
  await assertSucceeds(setDoc(doc(db(admin),'profiles/'+admin),profile('Admin',1500)));
  await assertFails(updateDoc(doc(db('alice'),'profiles/alice'),{rating:9999}));
  await assertFails(updateDoc(doc(db('alice'),'profiles/bob'),{ratedAllowed:false}));
  await assertSucceeds(updateDoc(doc(db(admin),'profiles/bob'),{ratedAllowed:false}));
  await assertSucceeds(updateDoc(doc(db(admin),'profiles/bob'),{ratedAllowed:true}));
});
test('room, join, readiness and move access',async()=>{
  const a=db('alice'),b=db('bob'),r=doc(a,'games/'+id);
  await assertSucceeds(setDoc(r,{white:'alice',black:null,whiteName:'Alice',blackName:'',whiteRating:700,blackRating:0,
    status:'waiting',visibility:'public',mode:'blitz',rated:true,moves:[],turn:'w',whiteMs:180000,blackMs:180000,
    turnAt:stamp(),prevTurnAt:stamp(),createdAt:stamp(),updatedAt:stamp(),readyAt:stamp(),readyWhite:false,readyBlack:false,
    drawOffer:'',claimBy:'',claimOutcome:'',outcome:'',reason:'',settled:false}));
  await assertSucceeds(updateDoc(doc(b,'games/'+id),{black:'bob',blackName:'Bob',blackRating:700,status:'ready',readyAt:stamp(),updatedAt:stamp()}));
  await assertSucceeds(updateDoc(r,{readyWhite:true,updatedAt:stamp()}));
  await assertSucceeds(updateDoc(doc(b,'games/'+id),{readyBlack:true,status:'active',turnAt:stamp(),prevTurnAt:stamp(),updatedAt:stamp()}));
  await assertFails(updateDoc(doc(b,'games/'+id),{moves:[{from:'e2',to:'e4',promotion:''}],turn:'b'}));
  const g=(await getDoc(r)).data();
  await assertSucceeds(updateDoc(r,{moves:[{from:'e2',to:'e4',promotion:''}],turn:'b',turnAt:stamp(),prevTurnAt:g.turnAt,updatedAt:stamp(),
    blackMs:g.blackMs,drawOffer:''}));
  await assertFails(updateDoc(r,{status:'finished',outcome:'white',reason:'resignation',updatedAt:stamp(),settled:true}));
});
test('rating settlement requires a matching finished game and both profile updates',async()=>{
  const a=db('alice'), b=db('bob');
  const bad=writeBatch(a);
  bad.update(doc(a,'games/'+id),{status:'finished',outcome:'black',reason:'resignation',updatedAt:stamp(),settled:true});
  bad.update(doc(a,'profiles/alice'),{rating:685,xp:100,games:1,losses:1,lastRatedGame:id});
  bad.update(doc(a,'profiles/bob'),{rating:715,xp:15,games:1,wins:1,lastRatedGame:id});
  await assertFails(bad.commit());
  const batch=writeBatch(a);
  batch.update(doc(a,'games/'+id),{status:'finished',outcome:'black',reason:'resignation',updatedAt:stamp(),settled:true});
  batch.update(doc(a,'profiles/alice'),{rating:685,games:1,losses:1,lastRatedGame:id});
  batch.update(doc(a,'profiles/bob'),{rating:715,xp:15,games:1,wins:1,lastRatedGame:id});
  await assertSucceeds(batch.commit());
  await assertFails(updateDoc(doc(b,'profiles/bob'),{rating:730,games:2,wins:2,lastRatedGame:id}));
});
test('handles are unique and profile identity changes are atomic',async()=>{
  const a=db('alice'),b=db('bob');
  const batch=writeBatch(a);
  batch.set(doc(a,'handles/alice_1'),{uid:'alice'});
  batch.update(doc(a,'profiles/alice'),{username:'alice_1',avatarUrl:'https://example.com/avatar.png'});
  await assertSucceeds(batch.commit());
  await assertFails(setDoc(doc(b,'handles/alice_1'),{uid:'bob'}));
  await assertFails(updateDoc(doc(b,'profiles/bob'),{username:'alice_1',avatarUrl:''}));
  await assertFails(updateDoc(doc(a,'profiles/alice'),{avatarUrl:'javascript:alert(1)'}));
  const rename=writeBatch(a);
  rename.set(doc(a,'handles/alice_2'),{uid:'alice'});
  rename.update(doc(a,'profiles/alice'),{username:'alice_2'});
  rename.delete(doc(a,'handles/alice_1'));
  await assertSucceeds(rename.commit());
});
