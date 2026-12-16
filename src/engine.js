import { Chess } from 'chess.js';
export function analyze(fen,depth=10,signal) {
  return new Promise((resolve,reject)=>{
    if(signal?.aborted) { reject(new Error('Анализ остановлен.')); return; }
    const worker=new Worker(new URL('./engine/stockfish-19-lite-single.js',document.baseURI));
    let done=false, stage=0;
    const finish=(err,value)=>{
      if(done) return; done=true; clearTimeout(timer); worker.terminate();
      signal?.removeEventListener('abort',abort); err?reject(err):resolve(value);
    };
    const abort=()=>finish(new Error('Анализ остановлен.'));
    const timer=setTimeout(()=>finish(new Error('Stockfish не ответил вовремя.')),45000);
    signal?.addEventListener('abort',abort,{once:true});
    worker.onerror=()=>finish(new Error('Не удалось загрузить Stockfish.'));
    worker.onmessage=e=>{
      for(const line of String(e.data).split('\n')) {
        if(stage===0 && line==='uciok') { stage=1; worker.postMessage('isready'); }
        else if(stage===1 && line==='readyok') {
          stage=2; worker.postMessage('position fen '+fen); worker.postMessage('go depth '+depth);
        } else if(stage===2 && line.startsWith('bestmove ')) finish(null,line.split(' ')[1]);
      }
    };
    worker.postMessage('uci');
  });
}
export async function checkMoves(moves,suspectColor,count=10,signal) {
  const chess=new Chess(), positions=[];
  for(let i=0;i<moves.length;i++) {
    const m=moves[i], color=chess.turn();
    if(color===suspectColor) positions.push({fen:chess.fen(),move:m,ply:i+1});
    chess.move({from:m.from,to:m.to,...(m.promotion?{promotion:m.promotion}:{})});
  }
  const evidence=[];
  for(const {fen,move,ply} of positions.slice(-count)) {
    const best=await analyze(fen,8,signal);
    const played=move.from+move.to+(move.promotion||'');
    evidence.push({ply,played,best});
  }
  return evidence;
}
