'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { randomBytes, randomInt } = require('node:crypto');
const { GAMES, createMatch, applyMove, advance, publicGame, stopMatch } = require('./games');
const rooms = new Map(), sessions = new Map();
const ROOT = path.join(__dirname, 'docs');
const fail = (message, status=400) => Object.assign(new Error(message), { status });
const clean = (v, max) => typeof v === 'string' ? v.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0,max) : '';
const colors = ['#a99bff','#65e5f8','#f5a0ce','#fcd38b','#83e0af','#ffa58a'];
function code() { let c; do { c=Array.from({length:6},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[randomInt(32)]).join(''); } while(rooms.has(c)); return c; }
function newPlayer(name, room) {
  const token=randomBytes(32).toString('hex'), id=randomBytes(8).toString('hex');
  const p={id,name,token,connected:false,seen:Date.now(),wins:0,color:colors.find(c=>!room.players.some(p=>p.color===c))||colors[0], streams:new Set()};
  room.players.push(p); sessions.set(token,{room,p}); return p;
}
function state(room,p) {return {serverNow:Date.now(),code:room.code,game:room.game,private:room.private,rounds:room.rounds,host:room.host,you:p.id,phase:room.match?.phase||'lobby',players:room.players.map(({id,name,connected,wins,color})=>({id,name,connected,wins,color})),chat:room.chat,match:room.match?publicGame(room.match,p.id):null};}
function send(res,event,data){res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);}
function broadcast(room){room.updated=Date.now(); for(const p of room.players) for(const res of p.streams) send(res,'state',state(room,p));}
function system(room,text){room.chat.push({id:randomBytes(6).toString('hex'),name:'AREA 51',text,system:true});room.chat=room.chat.slice(-60);}
function settle(room){if(room.match?.phase==='finished'&&!room.match.counted){room.match.counted=true; for(const p of room.players) if(room.match.winners.length===1&&room.match.winners.includes(p.id))p.wins++;}}
function arm(room){clearTimeout(room.timer);if(!room.match)return;const due=room.match.nextAt;if(due){const match=room.match;room.timer=setTimeout(()=>{if(room.match!==match)return;advance(match,Date.now());settle(room);broadcast(room);arm(room);},Math.max(5,due-Date.now()+5));room.timer.unref();}}
function resetRoom(room){clearTimeout(room.timer);room.match=null;}
function remove(room,p){for(const r of p.streams)r.end();p.streams.clear();sessions.delete(p.token);room.players=room.players.filter(x=>x!==p);if(!room.players.length){clearTimeout(room.timer);rooms.delete(room.code);return;}if(room.host===p.id)room.host=room.players[0].id;if(room.match){resetRoom(room);system(room,'Match ended because a player left. Start a new match when ready.');}system(room,`${p.name} left the room.`);broadcast(room);}
function lookup(token){const s=sessions.get(token);if(!s)throw fail('Session expired. Please join again.',401);s.p.seen=Date.now();return s;}
function json(res,data,status=200){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(data));}
async function read(req){let b='';for await(const chunk of req){b+=chunk;if(b.length>12000)throw fail('Request too large.',413);}try{const v=JSON.parse(b||'{}');if(!v||typeof v!=='object'||Array.isArray(v))throw Error();return v;}catch{throw fail('Invalid JSON.');}}
const rates=new Map();
function rate(req){const key=req.socket.remoteAddress||'unknown', now=Date.now();let v=rates.get(key);if(!v||now-v.start>10000){v={start:now,n:0};rates.set(key,v);}if(++v.n>250)throw fail('Too many requests. Try again shortly.',429);}
function summaries(){return [...rooms.values()].filter(r=>!r.private&&!r.match&&r.players.length<GAMES[r.game].max).map(r=>({code:r.code,game:r.game,host:r.players.find(p=>p.id===r.host)?.name,players:r.players.length,max:GAMES[r.game].max})).slice(0,60);}
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon'};
const server=http.createServer(async(req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');
  try{
    if(req.method==='OPTIONS'){res.writeHead(204);return res.end();}
    const u=new URL(req.url,'http://localhost');const route=u.pathname;
    if(route==='/api/health'&&req.method==='GET')return json(res,{ok:true});
    if(route==='/api/lobby'&&req.method==='GET'){rate(req);return json(res,{rooms:summaries(),online:[...sessions.values()].filter(s=>s.p.connected).length,active:rooms.size});}
    if(route==='/api/session'&&req.method==='GET'){rate(req);const {room,p}=lookup(u.searchParams.get('token'));return json(res,{state:state(room,p)});}
    if(route==='/api/events'&&req.method==='GET'){
      const {room,p}=lookup(u.searchParams.get('token'));if(p.streams.size>=3)throw fail('Too many open connections.',429);
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform','Connection':'keep-alive','X-Accel-Buffering':'no'});res.flushHeaders();res.write('retry: 1500\n\n');p.streams.add(res);p.connected=true;broadcast(room);
      const beat=setInterval(()=>{res.write(': heartbeat\n\n');p.seen=Date.now();},15000);beat.unref();
      res.on('close',()=>{clearInterval(beat);p.streams.delete(res);if(!p.streams.size){p.connected=false;p.seen=Date.now();if(rooms.has(room.code))broadcast(room);}});return;
    }
    if(route.startsWith('/api/')&&req.method==='POST'){
      rate(req);const b=await read(req);
      if(route==='/api/create'||route==='/api/join'){
        const name=clean(b.name,22);if(!name)throw fail('Enter a player name.');let room;
        if(route==='/api/create'){if(typeof b.game!=='string'||!Object.hasOwn(GAMES,b.game))throw fail('Unknown game.');if(rooms.size>=300)throw fail('Server is full.',503);room={code:code(),game:b.game,private:b.private===true,rounds:[0,3,5,10,20].includes(b.rounds)?b.rounds:b.game==='rps'?3:5,players:[],chat:[],host:null,match:null,updated:Date.now()};rooms.set(room.code,room);}
        else {room=rooms.get(clean(b.code,6).toUpperCase());if(!room)throw fail('Room not found.',404);if(room.match)throw fail('This match has already started.');if(room.players.length>=GAMES[room.game].max)throw fail('Room is full.');}
        const p=newPlayer(name,room);if(!room.host)room.host=p.id;system(room,`${p.name} joined the room.`);broadcast(room);return json(res,{token:p.token,state:state(room,p)});
      }
      const {room,p}=lookup(b.token);
      if(route==='/api/leave'){remove(room,p);return json(res,{ok:true});}
      if(route==='/api/chat'){const message=clean(b.text,240);if(!message)throw fail('Message is empty.');if(Date.now()-(p.lastChat||0)<500)throw fail('Please slow down.');p.lastChat=Date.now();room.chat.push({id:randomBytes(6).toString('hex'),name:p.name,text:message,player:p.id});room.chat=room.chat.slice(-60);}
      else if(route==='/api/start'){if(room.host!==p.id)throw fail('Only the host can start.');if(room.match&&room.match.phase!=='finished')throw fail('Match is already running.');if(room.players.length<2||room.players.some(x=>!x.connected))throw fail('At least two connected players are required; all room members must be online.');room.match=createMatch(room.game,room.players.map(x=>x.id),Date.now(),room.rounds);system(room,'Match started. Good luck!');}
      else if(route==='/api/stop'){if(room.host!==p.id)throw fail('Only the host can end the match.');if(!room.match||room.match.phase!=='playing')throw fail('No active match.');stopMatch(room.match);system(room,'Host ended the match.');}
      else if(route==='/api/lobby-reset'){if(room.host!==p.id)throw fail('Only the host can return to the lobby.');if(room.match?.phase==='playing')throw fail('Finish the match first.');resetRoom(room);}
      else if(route==='/api/move'){if(!room.match)throw fail('No active match.');applyMove(room.match,p.id,b.move,Date.now());}
      else throw fail('Not found.',404);
      settle(room);broadcast(room);arm(room);return json(res,{ok:true,state:state(room,p)});
    }
    if(req.method!=='GET'&&req.method!=='HEAD')throw fail('Not found.',404);
    if(route.startsWith('/api/'))throw fail('Not found.',404);
    const file=path.resolve(ROOT,'.'+(route==='/'?'/index.html':decodeURIComponent(route)));if(!file.startsWith(ROOT+path.sep))throw fail('Not found.',404);
    if(!fs.existsSync(file)||!fs.statSync(file).isFile())throw fail('Not found.',404);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);
  }catch(e){if(!res.headersSent)json(res,{error:e.status||e.message?.startsWith('Game:')?e.message.replace(/^Game: /,''):'Something went wrong.'},e.status|| (e.message?.startsWith('Game:')?400:500));else res.end();if(!e.status&&!e.message?.startsWith('Game:'))console.error(e);}
});
const cleanup=setInterval(()=>{const now=Date.now();for(const room of rooms.values())for(const p of [...room.players])if(!p.connected&&now-p.seen>120000)remove(room,p);for(const [k,v] of rates)if(now-v.start>60000)rates.delete(k);},15000);cleanup.unref();
if(require.main===module)server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('AREA 51 GAMES running on port '+server.address().port));
module.exports={server};
