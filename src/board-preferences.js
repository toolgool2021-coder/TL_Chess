export function playBoardSound(kind,enabled=true) {
  if(!enabled) return;
  const Audio=window.AudioContext || window.webkitAudioContext;
  if(!Audio) return;
  try {
    const ctx=playBoardSound.context ||= new Audio();
    if(ctx.state==='suspended') ctx.resume().catch(()=>{});
    const osc=ctx.createOscillator(),gain=ctx.createGain(),now=ctx.currentTime;
    const notes={move:[440,300],capture:[230,130],check:[650,420],end:[520,780]};
    const [a,b]=notes[kind] || notes.move;
    osc.type='sine';osc.frequency.setValueAtTime(a,now);osc.frequency.exponentialRampToValueAtTime(b,now+.075);
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.045,now+.008);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.1);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+.11);
  } catch {}
}
export function exportGame(moves,white='Белые',black='Чёрные',outcome=null) {
  const result=outcome==='white'?'1-0':outcome==='black'?'0-1':outcome==='draw'?'1/2-1/2':'*';
  return {white,black,result,moves};
}
