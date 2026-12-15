export const MODES = {
  bullet: { label:'Пуля · 1+0', base:60000, increment:0 },
  blitz: { label:'Блиц · 3+2', base:180000, increment:2000 },
  rapid: { label:'Рапид · 10+0', base:600000, increment:0 },
  correspondence: { label:'Заочные · 1 день', base:86400000, increment:0 }
};
export function ratingAfter(old, opponent, score) {
  const d = old - opponent;
  const table = [500,640,760,849,909,949,969,983,990];
  const pos = table[Math.min(8, Math.floor((Math.abs(d)+50)/100))];
  const expected = d >= 0 ? pos : 1000-pos;
  // Match Firestore math.round (ties away from zero).
  const delta = (old < 700 ? 60 : 30) * (score - expected) / 1000;
  const rounded = Math.sign(delta) * Math.floor(Math.abs(delta)+0.5);
  return Math.max(0, Math.min(4000, old + rounded));
}
