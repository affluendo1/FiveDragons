import {Chess} from 'chess.js';
import {readFileSync,readdirSync} from 'node:fs';
import {River,handStatus} from '../pavilion/hand.js';
import {handPhase} from '../pavilion/ledger.js';
import {rateLedger} from '../pavilion/ledger-pass.js';
import {FlowerBook} from '../pavilion/flower-book.js';
import {finalReview} from '../pavilion/review-results.js';
import cohort from '../tests/fixtures/phase62/corpus.json' with {type:'json'};
import extended from '../tests/fixtures/phase62/extended.json' with {type:'json'};
const pool=[...cohort.rows,...extended.rows];
import specific from '../tests/fixtures/phase62/stockfish.json' with {type:'json'};
const book=new FlowerBook(readdirSync('pavilion/flowers').filter(f=>f.endsWith('.json')).sort().flatMap(f=>JSON.parse(readFileSync('pavilion/flowers/'+f))));
export function review(name,focused=true,rate=rateLedger,final=finalReview,scoreRows=pool){
  const game=River.fromPGN(readFileSync('tests/fixtures/'+name+'.pgn','utf8'));
  const {tiles,headers}=game;
  const hand=new Chess(game.root);
  let inBook=true;
  const inputs=[];
  const entries=tiles.map((move,i)=>{
    const row=(focused?specific.rows.find(r=>r.name===name&&r.ply===i+1):undefined)??scoreRows.find(r=>r.name===name&&r.ply===i+1);
    const legalMoves=hand.moves().length,phase=handPhase(hand);
    inBook=inBook && book.find(hand,move.lan);
    const material=hand.board().flat().filter(Boolean);
    const sparse=material.length<=4&&['w','b'].some(side=>material.filter(p=>p.color===side).length===1);
    hand.move(move.lan);
    if(!row)return {index:i+1,move:move.san,color:move.color,label:'Unrated',phase};
    if (row.fen !== undefined && (row.fen !== move.before || row.root !== game.root || !Array.isArray(row.prefix) ||
        row.prefix.length !== i || row.prefix.some((code, index) => code !== tiles[index].lan)))
      throw Error('Rooted score mismatch at ' + name + ' ply ' + (i + 1));
    const outcome=handStatus(hand);
    const terminal=outcome.ended?hand.isCheckmate()?'mate':outcome.title.toLowerCase():null;
    const meta={move,previous:tiles[i-1],index:i+1,legalMoves,terminal,phase,book:inBook,sparse,rating:Number(headers[move.color==='w'?'WhiteElo':'BlackElo'])};
    const options=row.compared??row.field;
    if(!options.some(l=>l.pv[0]===move.lan)||options.some(l=>l.depth!==options[0].depth||l.bound||l.score.bound))throw Error('Unmatched '+name+' '+move.san);
    inputs[i]=[meta,options,undefined,true,!row.compared];
    return rate(...inputs[i]);
  });
  return {game,inputs,...final(entries,headers,tiles)};
}
export const names=[...new Set(pool.map(r=>r.name))];
