export const REWARDS={
  'skin:classic':1,'skin:sapphire':3,'skin:ruby':5,'skin:pixel':3,'skin:ornament':5,'skin:outline':2,'skin:graphite':4,'skin:amethyst':7,
  'trail:classic':1,'trail:soft':1,'trail:comet':4,'trail:spark':6,'trail:neon':8,'trail:ink':10,
  'win:glow':1,'win:stars':3,'win:royal':8,'loss:fade':1,'loss:rain':5,'loss:violet':9
};
export const RESULT_EFFECTS={
  win:[{id:'glow',name:'Сияние'},{id:'stars',name:'Звёздный дождь'},{id:'royal',name:'Корона'}],
  loss:[{id:'fade',name:'Затухание'},{id:'rain',name:'Капли'},{id:'violet',name:'Фиолетовый свет'}]
};
export const PASS_TIERS=[
  {level:1,key:'skin:classic',name:'Классика'},
  {level:3,key:'skin:sapphire',name:'Сапфир'},
  {level:5,key:'skin:ruby',name:'Рубин'},
  {level:7,key:'skin:amethyst',name:'Аметист'},
  {level:10,key:'trail:ink',name:'Чернильный след'}
];
export function levelFor(xp=0) {
  xp=Number.isSafeInteger(xp) && xp>0 ? xp : 0;
  const total=n=>12.5*n*(n+7);
  let n=Math.max(0,Math.floor((-7+Math.sqrt(49+4*xp/12.5))/2));
  while(total(n+1)<=xp) n++;
  while(total(n)>xp) n--;
  return {level:n+1,within:xp-total(n),needed:100+25*n,xp};
}
export function requiredLevel(key) {return REWARDS[key] || 1;}
export function unlocked(key,xp) {return levelFor(xp).level>=requiredLevel(key);}
export function earnedXp(oldRating,newRating,score) {
  return score===1000?Math.max(0,newRating-oldRating):0;
}
