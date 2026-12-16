export const REWARDS={
  'board:lavender':1,'board:wood':2,'board:forest':3,'board:ocean':4,'board:sand':5,'board:slate':6,
  'board:rose':7,'board:mint':8,'board:cherry':9,'board:ice':10,'board:olive':11,'board:coffee':12,
  'board:indigo':13,'board:pearl':14,'board:plum':15,'board:copper':16,
  'skin:classic':1,'skin:outline':2,'skin:pixel':4,'skin:graphite':5,'skin:ornament':6,
  'skin:amethyst':7,'skin:sapphire':8,'skin:nebula':9,'skin:glitch':10,'skin:toxic':11,
  'skin:hologram':12,'skin:obsidian':14,'skin:gold':16,'skin:ruby':20,
  'trail:classic':1,'trail:soft':1,'trail:comet':4,'trail:spark':6,'trail:neon':8,'trail:ink':10,'trail:ribbon':12,'trail:portal':15,
  'capture:burst':1,'capture:shards':4,'capture:vortex':7,'capture:glitch':10,'capture:pulse':13,
  'win:glow':1,'win:stars':3,'win:royal':6,'win:prism':9,'win:burst':12,'win:aurora':16,'win:nebula':21,'win:fireworks':24,
  'loss:fade':1,'loss:rain':4,'loss:violet':7,'loss:frost':10,'loss:ash':13,'loss:void':16,'loss:glitch':22,'loss:shatter':25
};
export const RESULT_EFFECTS={
  win:[{id:'glow',name:'Сияние'},{id:'stars',name:'Звёздный дождь'},{id:'royal',name:'Корона'},
    {id:'prism',name:'Призма'},{id:'burst',name:'Салют'},{id:'aurora',name:'Полярное сияние'},
    {id:'nebula',name:'Звёздная туманность',description:'Вращающиеся звёзды и мягкий космический свет'},
    {id:'fireworks',name:'Фейерверк',description:'Несколько золотых вспышек над доской'}],
  loss:[{id:'fade',name:'Затухание'},{id:'rain',name:'Капли'},{id:'violet',name:'Фиолетовый свет'},
    {id:'frost',name:'Ледяные осколки'},{id:'ash',name:'Пепел'},{id:'void',name:'Пустота'},
    {id:'glitch',name:'Сбой',description:'Короткие цифровые разрывы и цветные вспышки'},
    {id:'shatter',name:'Осколки',description:'Фиолетовые фрагменты рассыпаются от центра'}]
};
export const PASS_TIERS=[
  {level:1,key:'skin:classic',name:'Классика'},
  {level:2,key:'board:wood',name:'Орех'},
  {level:4,key:'trail:comet',name:'Комета'},
  {level:6,key:'trail:spark',name:'Звёзды'},
  {level:7,key:'win:royal',name:'Корона'},
  {level:8,key:'skin:sapphire',name:'Сапфир'},
  {level:9,key:'win:prism',name:'Призма'},
  {level:10,key:'skin:glitch',name:'Глитч'},
  {level:11,key:'skin:toxic',name:'Токсин'},
  {level:12,key:'trail:ribbon',name:'Лента'},
  {level:13,key:'loss:ash',name:'Пепел'},
  {level:14,key:'skin:obsidian',name:'Обсидиан'},
  {level:15,key:'trail:portal',name:'Портал'},
  {level:16,key:'skin:gold',name:'Золото'},
  {level:20,key:'skin:ruby',name:'Рубин'},
  {level:21,key:'win:nebula',name:'Туманность'},
  {level:22,key:'loss:glitch',name:'Сбой'},
  {level:24,key:'win:fireworks',name:'Фейерверк'},
  {level:25,key:'loss:shatter',name:'Осколки'}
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
