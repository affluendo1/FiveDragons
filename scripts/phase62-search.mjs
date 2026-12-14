// Fixed-depth, single-thread UCI search. No time cap or cross-root hash reuse.
import {spawn} from 'node:child_process';
import {createInterface} from 'node:readline';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve,sep} from 'node:path';
import {Chess} from 'chess.js';
import {River} from '../pavilion/hand.js';
import {coherentJadeRound, readJade} from '../pavilion/jade.js';
const releaseSet = process.argv.includes('--rc-holdout');
const finalSet = process.argv.includes('--closure-holdout');
const holdout=process.argv.indexOf(finalSet ? '--closure-holdout' : releaseSet ? '--rc-holdout' : '--language-holdout');
const extra=process.argv.includes('--extra'),corpus=process.argv.includes('--corpus')||extra||holdout>=0,depth=extra?15:corpus?14:18;
const file=holdout>=0?process.argv[holdout+1]:'tests/fixtures/phase62/'+(extra?'extended':corpus?'corpus':'stockfish')+'.json';
if(!file || holdout>=0 && (file.startsWith('-') || resolve(file).startsWith(resolve('tests/fixtures/phase62')+sep)))
  throw Error('Provide a separate language holdout output path');
const games=JSON.parse(readFileSync('tests/fixtures/phase5/live-scores.json')).map(g=>['phase5/games/'+g.name]);
games.push(['phase62/qe6'],['phase62/complete']);
if(extra)games.splice(0,games.length,['analysis-cases/opera'],['analysis-benchmark']);
if(finalSet)games.splice(0,games.length,['release21/capablanca-tartakower'],['release21/rotlewi-rubinstein']);
else if(releaseSet)games.splice(0,games.length,['connected-coach/comparative'],['analysis-cases/fools-mate']);
else if(holdout>=0)games.splice(0,games.length,...[
  'analysis-stress', 'analysis-cases/claimed-repetition', 'analysis-cases/converted-mate',
  'analysis-cases/missed-short-mate',
].map(name=>[name]));
const worker=spawn(process.execPath,['node_modules/stockfish/src/stockfish-18-lite-single.js'],{stdio:['pipe','pipe','inherit']});
const it=createInterface({input:worker.stdout})[Symbol.asyncIterator]();
async function run(commands,end){
  worker.stdin.write(commands+'\n');
  const lines=[];
  while(true){
    const {done,value}=await it.next();
    if(done)throw Error('Engine stopped');
    if(value.startsWith(end))return lines;
    lines.push(value);
  }
}
const rows=[];
try {
  const id=(await run('uci','uciok')).find(x=>x.startsWith('id name'));
  for(const [name,plies] of corpus?games:[['phase62/qe6',[18,19,20,21]],['intelligence/nd3',[22]],['phase62/complete',[30,31,33,39,40,41,44]]]){
    const game=River.fromPGN(readFileSync('tests/fixtures/'+name+'.pgn','utf8'));
    for(const ply of plies??game.tiles.map((_,i)=>i+1)){
      const move=game.tiles[ply-1],prefix=game.tiles.slice(0,ply-1).map(m=>m.lan);
      const legal=new Chess(move.before).moves();
      async function search(n,roots){
        await run('ucinewgame\nsetoption name Clear Hash\nsetoption name MultiPV value '+n+'\nsetoption name UCI_ShowWDL value true\nisready','readyok');
        const lines=await run('position fen '+game.tiles[0].before+' moves '+prefix.join(' ')+'\ngo depth '+depth+(roots?' searchmoves '+roots.join(' '):''),'bestmove');
        const options=lines.map(readJade).filter(l=>l?.depth===depth).slice(-n);
        if(!coherentJadeRound(options,n,roots))throw Error('incomplete '+move.san);
        return options;
      }
      const field=await search(Math.min(3,legal.length));
      const compared=field.some(l=>l.pv[0]===move.lan)?null:await search(2,[field[0].pv[0],move.lan]);
      console.log(name,ply,move.san,legal.length,[...field,...compared??[]].map(l=>[l.pv[0],l.score.type,l.score.value]));
      rows.push({name,ply,...(!corpus&&{prefix,legal}),...((releaseSet || finalSet) && { root: game.root, prefix, fen: move.before }),field,compared});
      writeFileSync(file,JSON.stringify({id,depth,rows},null,corpus?0:2)+'\n');
    }
  }
}finally{worker.kill()}
