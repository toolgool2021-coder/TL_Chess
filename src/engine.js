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
export function analyzePositions(fens,depth=7,onProgress=()=>{},signal) {
  return new Promise((resolve,reject)=>{
    if(!fens.length) {resolve([]);return;}
    if(signal?.aborted) {reject(new Error('Анализ остановлен.'));return;}
    const worker=new Worker(new URL('./engine/stockfish-19-lite-single.js',document.baseURI));
    let done=false,stage=0,index=0,info={depth:0,scoreCp:0,mate:null,pv:[]};
    const results=[];
    const finish=(err,value)=>{
      if(done)return;done=true;clearTimeout(timer);worker.terminate();
      signal?.removeEventListener('abort',abort);err?reject(err):resolve(value);
    };
    const abort=()=>finish(new Error('Анализ остановлен.'));
    const timer=setTimeout(()=>finish(new Error('Stockfish не ответил вовремя.')),8*60*1000);
    signal?.addEventListener('abort',abort,{once:true});
    worker.onerror=()=>finish(new Error('Не удалось загрузить Stockfish.'));
    const search=()=>{
      if(index>=fens.length) {finish(null,results);return;}
      info={depth:0,scoreCp:0,mate:null,pv:[]};
      worker.postMessage('position fen '+fens[index]);
      worker.postMessage('go depth '+depth);
    };
    worker.onmessage=e=>{
      for(const line of String(e.data).split('\n')) {
        if(stage===0&&line==='uciok') {stage=1;worker.postMessage('isready');}
        else if(stage===1&&line==='readyok') {stage=2;search();}
        else if(stage===2&&line.startsWith('info ')) {
          const d=Number(line.match(/\bdepth (\d+)/)?.[1]||0);
          if(d>=info.depth) {
            const cp=line.match(/\bscore cp (-?\d+)/),mate=line.match(/\bscore mate (-?\d+)/);
            info.depth=d;
            if(cp) {info.scoreCp=Number(cp[1]);info.mate=null;}
            if(mate) info.mate=Number(mate[1]);
            const pv=line.match(/\bpv (.+)$/);if(pv) info.pv=pv[1].trim().split(/\s+/);
          }
        } else if(stage===2&&line.startsWith('bestmove ')) {
          results.push({...info,bestMove:line.split(/\s+/)[1]||''});
          index++;
          try {onProgress(index,fens.length);} catch {}
          search();
        }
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

export function analyzeVariations(fen,depth=10,count=4,signal) {
  return new Promise((resolve,reject)=>{
    if(signal?.aborted){reject(new Error('Анализ остановлен.'));return;}
    const worker=new Worker(new URL('./engine/stockfish-19-lite-single.js',document.baseURI));
    let stage=0,done=false;
    const lines=new Map();
    const finish=(err,value)=>{if(done)return;done=true;clearTimeout(timer);worker.terminate();signal?.removeEventListener('abort',abort);err?reject(err):resolve(value);};
    const abort=()=>finish(new Error('Анализ остановлен.'));
    const timer=setTimeout(()=>finish(new Error('Stockfish не ответил вовремя.')),45000);
    signal?.addEventListener('abort',abort,{once:true});
    worker.onerror=()=>finish(new Error('Не удалось загрузить Stockfish.'));
    worker.onmessage=e=>{
      for(const line of String(e.data).split('\n')) {
        if(stage===0&&line==='uciok') {
          stage=1;worker.postMessage('setoption name MultiPV value '+Math.max(1,Math.min(6,count)));worker.postMessage('isready');
        } else if(stage===1&&line==='readyok') {
          stage=2;worker.postMessage('position fen '+fen);worker.postMessage('go depth '+depth);
        } else if(stage===2&&line.startsWith('info ')) {
          const d=Number(line.match(/\bdepth (\d+)/)?.[1]||0);
          const multipv=Number(line.match(/\bmultipv (\d+)/)?.[1]||1);
          const pv=line.match(/\bpv (.+)$/)?.[1]?.trim().split(/\s+/)||[];
          if(!pv.length)return;
          const prior=lines.get(multipv);
          if(!prior||d>=prior.depth) {
            const cp=line.match(/\bscore cp (-?\d+)/),mate=line.match(/\bscore mate (-?\d+)/);
            lines.set(multipv,{index:multipv,depth:d,scoreCp:cp?Number(cp[1]):0,mate:mate?Number(mate[1]):null,bestMove:pv[0],pv});
          }
        } else if(stage===2&&line.startsWith('bestmove ')) {
          const result=[...lines.values()].sort((a,b)=>a.index-b.index);
          finish(null,result);
        }
      }
    };
    worker.postMessage('uci');
  });
}

export function playBotMove(fen,rating=1200,signal) {
  return new Promise((resolve,reject)=>{
    if(signal?.aborted){reject(new Error('Ход бота отменён.'));return;}
    const elo=Math.max(100,Math.min(3000,Number(rating)||1200));
    const skill=Math.max(0,Math.min(20,Math.round((elo-100)/145)));
    const worker=new Worker(new URL('./engine/stockfish-19-lite-single.js',document.baseURI));
    let stage=0,done=false;
    const finish=(error,value)=>{
      if(done)return;done=true;clearTimeout(timer);worker.terminate();
      signal?.removeEventListener('abort',abort);error?reject(error):resolve(value);
    };
    const abort=()=>finish(new Error('Ход бота отменён.'));
    const timer=setTimeout(()=>finish(new Error('Бот не ответил вовремя.')),12000);
    signal?.addEventListener('abort',abort,{once:true});
    worker.onerror=()=>finish(new Error('Не удалось загрузить движок бота.'));
    worker.onmessage=event=>{
      for(const line of String(event.data).split('\\n')){
        if(stage===0&&line==='uciok'){
          stage=1;
          worker.postMessage('setoption name Skill Level value '+skill);
          worker.postMessage('setoption name Threads value 1');
          worker.postMessage('setoption name Hash value 16');
          if(elo>=1320){
            worker.postMessage('setoption name UCI_LimitStrength value true');
            worker.postMessage('setoption name UCI_Elo value '+Math.min(2850,elo));
          } else worker.postMessage('setoption name UCI_LimitStrength value false');
          worker.postMessage('isready');
        } else if(stage===1&&line==='readyok'){
          stage=2;worker.postMessage('position fen '+fen);
          worker.postMessage('go movetime '+Math.round(220+elo/4));
        } else if(stage===2&&line.startsWith('bestmove ')){
          const move=line.split(/\\s+/)[1];
          finish(null,move&&move!=='(none)'?move:'');
        }
      }
    };
    worker.postMessage('uci');
  });
}
