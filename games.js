'use strict';
const {randomInt}=require('node:crypto');
const content=require('./content');
const GAMES={ttt:{max:2},connect:{max:2},rps:{max:2},reaction:{max:6},trivia:{max:6},words:{max:6},math:{max:6},number:{max:6},code:{max:6},typing:{max:6},memory:{max:6},riddles:{max:6},creative:{max:6},truth:{max:6}};
const QUESTIONS=[['Which planet has the Great Red Spot?',['Mars','Jupiter','Venus','Saturn'],1],['What is the largest ocean?',['Atlantic','Indian','Pacific','Arctic'],2],['What does CPU stand for?',['Central Processing Unit','Computer Power Utility','Core Program Unit','Central Pixel Unit'],0],['How many sides does a hexagon have?',['Five','Seven','Eight','Six'],3],['Which element has the symbol Au?',['Silver','Gold','Argon','Aluminum'],1],['Which animal is a mammal?',['Shark','Octopus','Dolphin','Crocodile'],2],['What is the capital of Japan?',['Tokyo','Seoul','Kyoto','Osaka'],0],['Which number is prime?',['21','27','29','33'],2],['Who painted the Mona Lisa?',['Monet','Picasso','Van Gogh','Leonardo da Vinci'],3],['Which gas do plants absorb for photosynthesis?',['Oxygen','Carbon dioxide','Helium','Hydrogen'],1],['How many bits make a byte?',['4','16','8','32'],2],['What is the fastest land animal?',['Cheetah','Lion','Horse','Ostrich'],0],['Which instrument has black and white keys?',['Violin','Trumpet','Drum','Piano'],3],['Which planet is closest to the Sun?',['Venus','Mercury','Earth','Mars'],1],['What is the square root of 144?',['10','14','12','16'],2],['Which continent is Egypt mainly in?',['Africa','Europe','Asia','Australia'],0]];
const WORDS=[['orbit','Path around a planet'],['galaxy','A vast collection of stars'],['portal','A gateway to another place'],['rocket','A vehicle for space travel'],['signal','A message sent over a distance'],['planet','A world orbiting a star'],['meteor','A streak of light in the sky'],['cosmic','Related to the universe'],['puzzle','A challenge to solve'],['matrix','A rectangular array'],['oxygen','A gas we breathe'],['nebula','A cloud of gas and dust in space'],['saturn','A planet known for its rings'],['shadow','A dark shape cast by light'],['comet','An icy object with a tail'],['energy','The ability to do work']];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const bad=m=>{throw new Error('Game: '+m);};
function finish(m,winners=[]){m.phase='finished';m.winners=winners;m.nextAt=null;}
function leaders(m){const best=Math.max(...Object.values(m.scores));return m.ids.filter(id=>m.scores[id]===best);}
function createMatch(game,ids,now,rounds){const m={game,ids,phase:'playing',winners:[],scores:Object.fromEntries(ids.map(id=>[id,0])),round:1,nextAt:null};if(game==='ttt'||game==='connect'){m.board=Array(game==='ttt'?9:42).fill(null);m.turn=ids[randomInt(ids.length)];m.line=[];}else{m.total=[0,3,5,10,20].includes(rounds)?rounds:game==='rps'?3:5;m.decks={};newRound(m,now);}return m;}
const normalize=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const equal=(a,b)=>normalize(a)===normalize(b);
const stripArticle=s=>normalize(s).replace(/^(a|an|the) /,'');
const matches=(guess,answers)=>answers.some(a=>equal(guess,a)||stripArticle(guess)===stripArticle(a));
function deck(m,key,items){if(!m.decks[key]?.length)m.decks[key]=shuffle(items);return m.decks[key].pop();}
const openGames=['creative','truth'];
const guessGames=['trivia','words','math','number','code','typing','memory','riddles'];
function newRound(m,now){m.sub='play';m.choices={};m.results={};m.answer=null;m.openAt=null;m.nextAt=null;m.question=null;m.scramble=null;m.feedback={};m.votes={};m.responses={};m.dare=null;
 if(m.game==='rps'){m.nextAt=now+30000;}
 if(m.game==='reaction'){m.sub='wait';m.nextAt=now+1800+randomInt(3500);}
 if(m.game==='trivia'){m.question=deck(m,'trivia',[...QUESTIONS.map(([q,options,correct])=>[q,options[correct]]),...content.trivia]);m.nextAt=now+30000;}
 if(m.game==='words'){m.question=deck(m,'words',[...WORDS,...content.words]);let w;do{w=shuffle([...m.question[0]]).join('');}while(w===m.question[0]);m.scramble=w;m.nextAt=now+40000;}
 if(m.game==='math'){m.question=content.math();m.nextAt=now+30000;}
 if(m.game==='number'){m.question=['Guess the secret number from 1 to 100',String(randomInt(1,101))];m.nextAt=now+45000;}
 if(m.game==='code'){m.question=['Crack the 4-digit code (0–9, digits may repeat)',Array.from({length:4},()=>randomInt(10)).join('')];m.nextAt=now+75000;}
 if(m.game==='typing'){const text=content.sentence();m.question=[text,text];m.nextAt=now+45000;}
 if(m.game==='memory'){const pattern=Array.from({length:Math.min(12,4+Math.floor((m.round-1)/2))},()=>randomInt(10)).join('');m.question=['Memorize this sequence',pattern];m.sub='preview';m.nextAt=now+5000;}
 if(m.game==='riddles'){m.question=deck(m,'riddles',content.riddles);m.nextAt=now+45000;}
 if(m.game==='creative'){m.question=[deck(m,'creative',content.creative)];m.nextAt=now+60000;}
 if(m.game==='truth'){m.question=[deck(m,'truth',content.truth)];m.dare=deck(m,'dare',content.dare);m.nextAt=now+60000;}}
function reveal(m,now){m.sub='reveal';m.nextAt=now+3000;}
function resolveRps(m,now){const [a,b]=m.ids, x=m.choices[a],y=m.choices[b];const beats={rock:'scissors',paper:'rock',scissors:'paper'};if(x&&(!y||beats[x]===y)){m.scores[a]++;m.results[a]='Win';m.results[b]=y?'Loss':'No move';}else if(y&&(!x||beats[y]===x)){m.scores[b]++;m.results[b]='Win';m.results[a]=x?'Loss':'No move';}else{m.results[a]=x?'Draw':'No move';m.results[b]=y?'Draw':'No move';}reveal(m,now);}
function resolveReaction(m,now){const eligible=m.ids.filter(id=>typeof m.choices[id]==='number').sort((a,b)=>m.choices[a]-m.choices[b]);if(eligible.length)m.scores[eligible[0]]++;for(const id of m.ids)m.results[id]=typeof m.choices[id]==='number'?`${m.choices[id]} ms${id===eligible[0]?' · +1':''}`:m.choices[id]==='early'?'False start':'No click';reveal(m,now);}
function expected(m){return m.game==='words'?m.question[0]:m.question[1];}
function resolveGuess(m,now){m.answer=expected(m);for(const id of m.ids)m.results[id]=m.choices[id]==='correct'?'Solved · +1':'Not solved';reveal(m,now);}
function resolveOpen(m,now){for(const id of m.ids){const count=Object.values(m.votes).filter(x=>x===id).length;const points=m.game==='truth'||m.ids.length===2?Number(!!m.responses[id]&&m.responses[id]!=='[Skipped]'):count;m.scores[id]+=points;m.results[id]=points?`+${points} point${points===1?'':'s'}`:'No points';}reveal(m,now);}
function openVote(m,now){if(m.game==='truth'||m.ids.length===2||Object.keys(m.responses).length<2)return resolveOpen(m,now);m.sub='vote';m.nextAt=now+25000;}
function advance(m,now){if(m.phase!=='playing'||!m.nextAt||now<m.nextAt)return;if(m.sub==='reveal'){if(m.total!==0&&m.round>=m.total)return finish(m,leaders(m));m.round++;return newRound(m,now);}if(m.game==='reaction'&&m.sub==='wait'){m.sub='go';m.openAt=now;m.nextAt=now+4500;if(m.ids.every(id=>Object.hasOwn(m.choices,id)))resolveReaction(m,now);return;}if(m.game==='memory'&&m.sub==='preview'){m.sub='play';m.nextAt=now+20000;return;}if(m.game==='rps')resolveRps(m,now);else if(m.game==='reaction')resolveReaction(m,now);else if(guessGames.includes(m.game))resolveGuess(m,now);else if(openGames.includes(m.game)){if(m.sub==='vote')resolveOpen(m,now);else openVote(m,now);}}
function stopMatch(m){if(m.phase==='playing')finish(m,leaders(m));m.stopped=true;}
function lineAt(board,index,cols,rows,need,id){const x=index%cols,y=Math.floor(index/cols);for(const [dx,dy] of [[1,0],[0,1],[1,1],[1,-1]]){let line=[index];for(const dir of [-1,1])for(let n=1;n<need;n++){const xx=x+dx*n*dir, yy=y+dy*n*dir;if(xx<0||xx>=cols||yy<0||yy>=rows||board[yy*cols+xx]!==id)break;line.push(yy*cols+xx);}if(line.length>=need)return line;}return [];}
function applyMove(m,id,move,now){if(!m.ids.includes(id)||m.phase!=='playing')bad('Match is not active.');if(m.nextAt&&now>=m.nextAt)bad('Round is changing. Try again.');if(m.game==='ttt'||m.game==='connect'){if(m.turn!==id)bad('Wait for your turn.');const n=move?.index;if(!Number.isInteger(n))bad('Invalid move.');let idx=n;if(m.game==='connect'){if(n<0||n>6)bad('Invalid column.');idx=-1;for(let y=5;y>=0;y--)if(!m.board[y*7+n]){idx=y*7+n;break;}}if(idx<0||idx>=m.board.length||m.board[idx])bad('That space is not available.');m.board[idx]=id;m.line=lineAt(m.board,idx,m.game==='ttt'?3:7,m.game==='ttt'?3:6,m.game==='ttt'?3:4,id);if(m.line.length){m.scores[id]++;return finish(m,[id]);}if(m.board.every(Boolean))return finish(m);m.turn=m.ids.find(x=>x!==id);return;}
 if(m.sub==='reveal')bad('Wait for the next round.');
 if(openGames.includes(m.game)){
   if(m.sub==='vote'){if(Object.hasOwn(m.votes,id))bad('Already voted.');if(move?.vote===id||!Object.hasOwn(m.responses,move?.vote))bad('Vote for another player.');m.votes[id]=move.vote;if(m.ids.every(i=>Object.hasOwn(m.votes,i)))resolveOpen(m,now);return;}
   if(Object.hasOwn(m.responses,id))bad('Already submitted.');const text=typeof move?.text==='string'?move.text.trim().slice(0,500):'';
   if(m.game==='truth'&&move?.skip===true)m.responses[id]='[Skipped]';else {if(!text)bad('Type a response.');if(m.game==='truth'&&!['truth','dare'].includes(move?.kind))bad('Choose Truth or Dare.');m.responses[id]=m.game==='truth'?`${move.kind==='truth'?'Truth':'Dare'}: ${text}`:text;}
   m.choices[id]='submitted';if(m.ids.every(i=>Object.hasOwn(m.responses,i)))openVote(m,now);return;
 }
 if(m.sub==='preview')bad('Memorize first.');if(Object.hasOwn(m.choices,id))bad('You already played this round.');
 if(m.game==='rps'){if(!['rock','paper','scissors'].includes(move?.choice))bad('Invalid choice.');m.choices[id]=move.choice;if(m.ids.every(i=>Object.hasOwn(m.choices,i)))resolveRps(m,now);}
 if(m.game==='reaction'){if(move?.click!==true)bad('Invalid action.');m.choices[id]=m.sub==='wait'?'early':Math.max(0,now-m.openAt);if(m.sub==='go'&&m.ids.every(i=>Object.hasOwn(m.choices,i)))resolveReaction(m,now);}
 if(guessGames.includes(m.game)){
   const guess=typeof move?.guess==='string'?move.guess.trim().slice(0,500):'';if(!guess)bad('Enter an answer.');const target=expected(m);let correct;
   if(m.game==='math'){correct=/^-?\d+$/.test(guess)&&Number(guess)===Number(target);}
   else if(m.game==='number'){if(!/^\d+$/.test(guess)||Number(guess)<1||Number(guess)>100)bad('Enter an integer from 1 to 100.');correct=Number(guess)===Number(target);if(!correct){m.feedback[id]=`${guess}: try ${Number(guess)<Number(target)?'higher':'lower'}.`;return;}}
   else if(m.game==='code'){if(!/^\d{4}$/.test(guess))bad('Enter exactly 4 digits.');correct=guess===target;if(!correct){let exact=0;const a=[],b=[];for(let i=0;i<4;i++){if(guess[i]===target[i])exact++;else{a.push(guess[i]);b.push(target[i]);}}let misplaced=0;for(const ch of a){const k=b.indexOf(ch);if(k!==-1){misplaced++;b.splice(k,1);}}m.feedback[id]=`${guess}: ${exact} exact, ${misplaced} misplaced.`;return;}}
   else if(m.game==='typing')correct=guess===target;
   else if(m.game==='memory')correct=guess.replace(/\s/g,'')===target;
   else correct=matches(guess,m.game==='words'?[target]:m.question.slice(1));
   if(!correct){if(m.game==='memory'){m.choices[id]='incorrect';if(m.ids.every(i=>Object.hasOwn(m.choices,i)))resolveGuess(m,now);return;}bad('Not quite. Try another answer!');}
   m.choices[id]='correct';m.scores[id]++;
   if(['trivia','memory'].includes(m.game)){if(m.ids.every(i=>Object.hasOwn(m.choices,i)))resolveGuess(m,now);}else resolveGuess(m,now);
 }}
function publicGame(m,id){const reveal=m.sub==='reveal'||m.phase==='finished',visible=reveal||m.sub==='vote';return {phase:m.phase,winners:m.winners,ids:m.ids,scores:m.scores,round:m.round,total:m.total,board:m.board,turn:m.turn,line:m.line,sub:m.sub,nextAt:m.sub==='wait'?null:m.nextAt,played:Object.keys(m.choices||{}),mine:m.choices?.[id]??null,choices:reveal?m.choices:undefined,results:reveal?m.results:undefined,answer:reveal?m.answer:undefined,question:m.question&&m.game!=='words'?m.question[0]:undefined,scramble:m.scramble,hint:m.game==='words'?m.question[1]:undefined,pattern:m.game==='memory'&&m.sub==='preview'&&m.phase==='playing'?m.question[1]:undefined,feedback:m.feedback?.[id],responses:visible&&!m.stopped?m.responses:undefined,voted:Object.keys(m.votes||{}),dare:m.dare,stopped:m.stopped};}
module.exports={GAMES,createMatch,applyMove,advance,publicGame,stopMatch};
