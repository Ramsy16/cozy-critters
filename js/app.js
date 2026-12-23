/* Cozy Critters app: profiles, game flow, rewards, grown-up settings */
{
/* ---------- saved data ---------- */
const KEY='cozycritters.v1';
const newKid=(name,grade,guide)=>({id:'k'+Date.now().toString(36)+(Math.random()*1e4|0),name,grade,guide,stars:0,plush:[],tickets:0,skills:{}});
const fresh=()=>({kids:[newKid('Big Sister','K','luma'),newKid('Little Sister','PK','neve')],storyLimit:2});
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!Array.isArray(S.kids)||!S.kids.length)S=fresh();
S.kids.forEach(k=>{k.skills=k.skills||{};if(!k.grade){k.grade=k.age>=4?'K':'PK';k.guide=k.age>=4?'luma':'neve'}});
const GRADES={PK:'Pre-K',K:'Kindergarten','1':'1st grade','2':'2nd grade','3':'3rd grade','4':'4th grade','5':'5th grade','6':'6th grade'};
/* advanced start: each grade begins a step or two ahead */
const START={PK:{diff:1,let:2,cnt:2,shp:2,rhy:1,sci:1,maze:1},K:{diff:1,word:2,phon:2,sight:2,say:2,math:3,pat:2,spell:2,sci:2,rhy:3,ten:2,coin:2,clock:1,fact:1,story:1},
 '1':{diff:2,word:3,phon:4,sight:3,read:2,say:3,math:5,pat:4,spell:4,sci:3,rhy:3,ten:4,coin:3,clock:2,fact:3,story:1},'2':{diff:3,word:4,phon:5,sight:4,read:3,say:4,math:7,pat:5,spell:5,sci:4,rhy:3,ten:5,coin:5,clock:4,fact:4,story:2,type:1}};
const GR=['PK','K','1','2','3','4','5','6'];
const gamesFor=k=>(reader(k)?BIG_GAMES:LITTLE_GAMES).filter(g=>!MIN_GRADE[g]||GR.indexOf(k.grade)>=GR.indexOf(MIN_GRADE[g]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COLORS=['#FF6F61','#2BB3A3','#7B6CF6','#FF9F43','#3D8BFD','#E8569B'];
/* voice: prefer a bright female voice, raised pitch; grown-ups can change it */
let VOICES=[];
function loadVoices(){try{VOICES=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang))}catch(e){}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
const PREF=[/google us english/i,/samantha/i,/jenny/i,/aria/i,/ava/i,/zira/i,/female/i,/google uk english female/i,/chrome ?os us english/i];
function pickVoice(){
 if(S.voice){const v=VOICES.find(v=>v.name===S.voice);if(v)return v}
 for(const p of PREF){const v=VOICES.find(x=>p.test(x.name));if(v)return v}
 return VOICES.find(v=>v.lang==='en-US')||VOICES[0]||null;
}
let utter=null;/* kept so the browser can't discard a line before its end event */
function tts(t,done){let over=false,started=false;const fin=()=>{if(!over){over=true;done&&done()}};
 try{const u=utter=new SpeechSynthesisUtterance(t);const v=pickVoice();if(v)u.voice=v;u.lang=v?v.lang:'en-US';u.pitch=S.pitch||1.45;u.rate=S.rate||.95;u.onstart=()=>{started=true};u.onend=u.onerror=fin;speechSynthesis.speak(u);setTimeout(()=>{if(!started)fin()},6000)}catch(e){fin()}}
/* recorded voice (Teacher, made with VoiceStudio): whole-sentence clip, else the longest recorded phrases joined together, else device voice.
   index.json maps a line to its own file, or to [pack, start, length] inside audio/packN.mp3 */
let CLIPS=null,vtok=0,vaud=null,vbusy=false;
/* go on after at least ms, and only once the voice has been quiet for GAP ms (gives up waiting after 20 s);
   do nothing if the child left the game */
const GAP=1000;
function nextAfter(ms,then=next){const g=game,i=g.i,t0=Date.now();let quiet=0;
 const go=()=>{if(game!==g||g.i!==i||view!=='play')return;const now=Date.now();
  if(vbusy)quiet=0;else if(!quiet)quiet=now;
  if(now-t0>=ms+20000||(now-t0>=ms&&quiet&&now-quiet>=GAP)){then();return}
  setTimeout(go,50)};go()}
/* true only while the child is still on the question that was showing when this was called */
const still=()=>{const g=game,i=g.i;return ()=>game===g&&g.i===i&&view==='play'};
function sayQ(){const ok=still();setTimeout(()=>{if(ok())say(game.q.say)},250)}
let actx=null,vsrc=null;const PACKS={};
const ac=()=>actx||(actx=new (window.AudioContext||window.webkitAudioContext)());
const getPack=n=>PACKS[n]||(PACKS[n]=fetch('audio/'+n+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).catch(e=>{delete PACKS[n];throw e}));
fetch('audio/index.json').then(r=>r.json()).then(async j=>{CLIPS=j;for(const n of new Set(Object.values(j).filter(Array.isArray).map(f=>f[0])))await getPack(n).catch(()=>{})}).catch(()=>{});
document.addEventListener('pointerdown',()=>{try{if(ac().state==='suspended')actx.resume()}catch(e){}});
function playPack(f,tok,done,fail){
 const late=new Promise((_,no)=>setTimeout(()=>no(Error('slow')),4000));
 Promise.race([getPack(f[0]).then(b=>ac().decodeAudioData(b.slice(f[1],f[1]+f[2]))).then(async a=>{if(actx.state==='suspended')await actx.resume();return a}),late])
  .then(a=>{if(tok!==vtok)return;const s=vsrc=actx.createBufferSource();s.buffer=a;s.connect(actx.destination);s.onended=()=>{if(tok===vtok)done()};s.start()})
  .catch(()=>{if(tok===vtok)fail()});
}
const vclock=t=>t.replace(/(\d+):(\d\d)/g,(_,h,m)=>h+(m==='00'?" o'clock":m[0]==='0'?' oh '+m[1]:' '+m));
const vnorm=t=>vclock(t).toLowerCase().replace(/¢/g,' cents').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const vsplit=t=>t.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean);
const vcover=k=>{const w=k.split(' '),out=[];for(let i=0;i<w.length;){let j=w.length;while(j>i&&!Object.hasOwn(CLIPS,w.slice(i,j).join(' ')))j--;if(j===i)return null;const p=w.slice(i,j).join(' ');out.push({f:CLIPS[p],t:p});i=j}return out};
function hush(){vtok++;vbusy=false;if(vsrc){try{vsrc.stop()}catch(e){}vsrc=null}if(vaud){try{vaud.pause()}catch(e){}vaud=null}try{speechSynthesis.cancel()}catch(e){}}
function say(t){
 hush();t=String(t||'').trim();if(!t)return;
 if(S.voiceMode==='device'||!CLIPS){const tok=vtok;vbusy=true;tts(t,()=>{if(tok===vtok)vbusy=false});return}
 const parts=[];
 for(const s of vsplit(t)){const k=vnorm(s);if(!k)continue;
  const c=vcover(k);if(c)parts.push(...c);else parts.push({t:s});
 }
 const tok=vtok;let i=0;vbusy=parts.length>0;
 const step=()=>{if(tok!==vtok)return;if(i>=parts.length){vbusy=false;return}const p=parts[i++];
  if(!p.f){tts(p.t,step);return}
  if(Array.isArray(p.f)){playPack(p.f,tok,step,()=>tts(p.t,step));return}
  const a=new Audio('audio/'+p.f);vaud=a;let gone=false;
  const fail=()=>{if(gone||tok!==vtok)return;gone=true;tts(p.t,step)};
  a.onended=()=>{if(!gone){gone=true;step()}};a.onerror=fail;a.play().catch(fail);
 };
 step();
}
let hiSay='',kid=null,game=null,view='pick',gateAns=0,drag=null;
const K=()=>S.kids.find(k=>k.id===kid);
const reader=k=>k.grade!=='PK';
const gname=id=>id==='sci'&&kid&&!reader(K())?'Little Explorers':GAMES[id].name;
const skill=(k,g)=>k.skills[g]||(k.skills[g]={lvl:Math.min(GAMES[g].max,(START[k.grade]||{})[g]||(START[k.grade]||GAMES[g].jigsaw?1:GAMES[g].max)),run:0});
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2200)}

/* rolling scenery behind every screen, one for each guide */
const LAND=(()=>{
 const hill=(d,f)=>`<path d="${d}" fill="${f}"/>`;
 const back='M0 150C160 60 330 70 520 130C700 186 860 60 1060 84C1230 104 1330 150 1440 110V320H0Z',mid='M0 210C220 130 420 170 640 206C880 246 1080 150 1440 200V320H0Z',front='M0 268C260 220 520 250 760 268C1020 288 1220 236 1440 262V320H0Z';
 const tree=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0Q-2-20-3-34H3Q2-20 4 0Z" fill="#9C6B45"/><path d="M0-92C18-92 26-78 24-68C36-60 32-40 18-38C8-30-8-30-18-38C-32-40-36-60-24-68C-26-78-18-92 0-92Z" fill="${a}"/><path d="M-12-78C-4-86 6-84 8-76C2-72-8-70-12-78Z" fill="${b}"/></g>`;
 const pine=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 4H4V-10H-4Z" fill="#8C86C9"/><path d="M0-96C10-76 18-66 26-58Q22-54 16-54C24-40 32-32 38-26Q0-8-38-26C-32-32-24-40-16-54Q-22-54-26-58C-18-66-10-76 0-96Z" fill="#A9C6F5"/><path d="M0-96C10-76 18-66 26-58Q10-60 0-70Q-10-60-26-58C-18-66-10-76 0-96Z" fill="#fff"/></g>`;
 const bloom=(x,y,c)=>`<g transform="translate(${x} ${y})" fill="${c}">${[0,72,144,216,288].map(a=>`<circle cy="-5" r="4.5" transform="rotate(${a})"/>`).join('')}<circle r="3.5" fill="#FFF3B0"/></g>`;
 const cloud=(x,y,s,o)=>`<svg class="cloud" style="left:${x}%;top:${y}%;width:${s}px;opacity:${o}" viewBox="0 0 200 90" aria-hidden="true"><path d="M36 84C10 84 4 52 32 48C32 22 66 14 80 32C94 2 142 8 144 42C172 34 192 50 188 68C186 80 176 84 164 84Z" fill="var(--cloud)"/></svg>`;
 const land=body=>`<svg class="land" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;
 const meadow=hill(back,'var(--h1)')+tree(180,120,.8,'var(--t1)','var(--t2)')+tree(1290,136,1,'var(--t1)','var(--t2)')+tree(1210,128,.7,'var(--t1)','var(--t2)')+hill(mid,'var(--h2)')+hill(front,'var(--h3)')+[[90,286,'#fff'],[330,276,'#FFD1E3'],[560,290,'#fff'],[930,300,'#FFD1E3'],[1130,280,'#fff'],[1360,286,'#FFD1E3']].map(f=>bloom(...f)).join('');
 const clouds=x=>cloud(x,17,170,.9)+cloud(80,11,220,.85)+cloud(30,2,120,.6);
 return {'':clouds(3)+land(meadow),biscuit:clouds(56)+land(meadow),
  neve:cloud(56,17,170,.45)+cloud(80,12,220,.45)+land(hill(back,'#C9D3FB')+pine(150,120,.9)+pine(230,122,.65)+pine(1250,130,1)+pine(1340,140,.7)+hill(mid,'#E2E8FF')+hill(front,'#F7F9FF')),
  luma:land(hill('M0 200C90 196 90 120 170 120S250 196 330 190C400 186 400 90 480 90S560 190 640 186C720 184 730 130 800 130S880 190 960 186C1040 182 1040 84 1120 84S1200 186 1280 184C1350 180 1360 140 1440 140V320H0Z','#4A2C86')
   +[[170,150],[190,172],[150,176],[480,124],[462,150],[498,156],[800,160],[1120,118],[1100,146],[1138,150],[1400,170]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#FFE08A" opacity=".85"/>`).join('')+hill(mid,'#5A3699')+hill(front,'#3A2470'))};
})();
function world(g){const d=$('#deco');if(document.body.dataset.world===(g||'')&&d.firstChild)return;document.body.dataset.world=g||'';
 const n=g==='neve'?'flake':g==='luma'?'spark':'';
 d.innerHTML=(LAND[g||'']||LAND[''])+(n?Array.from({length:14},(_,i)=>`<i class="${n}" style="left:${(i*37+11)%100}%;top:${(i*53+7)%78}%;transform:scale(${.6+(i%4)*.25})"></i>`).join(''):'');}
function buddy(text,show=true){const b=$('#buddy');if(!kid||!show){b.classList.add('hide');return}
 b.classList.remove('hide');const gd=K().guide;if(b.dataset.g!==gd){b.dataset.g=gd;b.querySelector('.art').innerHTML=GUIDE[gd].svg}const t=b.querySelector('.bub');t.textContent=text||'';t.classList.toggle('hide',!text);
 b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop')}
function chrome(title,back,stars){
 world(kid?K().guide:'');if(view!=='play')buddy('',false);
 $('#ttl').textContent=title;
 $('#back').classList.toggle('hide',!back);
 const st=$('#stars');st.classList.toggle('hide',!stars);
 if(stars)st.innerHTML=STAR+`<span>${K().stars}</span>`;
}

/* ---------- screens ---------- */
function pickScreen(){
 view='pick';kid=null;chrome('Cozy Critters',false,false);
 app.innerHTML=`<p class="who">Who's learning today?</p>
 <div class="kids">${S.kids.map(k=>`<button class="kid" data-act="kid" data-id="${k.id}"><span class="kart w-${k.guide}">${GUIDE[k.guide].svg}</span><b>${esc(k.name)}</b><small>${GRADES[k.grade]} · ${k.plush.length} friends</small></button>`).join('')}</div>
 <button class="grown" data-act="gate">Grown-ups</button>`;
}

const TILE={
 word:{g:'cat',s:'Read it, find it',col:'#FF6F61'},
 phon:{g:'sh',s:'Phonics',col:'#2BB3A3'},
 sight:{g:'the',s:'Words to know',col:'#E8569B'},
 read:{g:'Hi!',s:'Read and answer',col:'#3D8BFD'},
 say:{g:MIC,s:'Read out loud',col:'#00A884'},
 math:{g:'1+2',s:'Math',col:'#FF9F43'},
 pat:{g:PATS,s:'What comes next?',col:'#7B6CF6'},
 let:{g:'Aa',s:'ABCs',col:'#FF6F61'},
 puz:{g:PUZ,s:'Drag and fit',col:'#2BB3A3'},
 cnt:{g:'123',s:'Count with me',col:'#3D8BFD'},
 shp:{g:SHAPES,s:'Find it',col:'#E8569B'},
 spell:{g:'a_c',s:'Hear it, spell it',col:'#E8569B'},
 sci:{g:'<svg viewBox="0 0 64 64"><path d="M24 8h16M28 8v18L12 52q-2 6 4 6h32q6 0 4-6L36 26V8" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M17 44h30l5 9q1 3-3 3H15q-4 0-3-3z" fill="#7DF9FF"/></svg>',s:'Explore and discover',col:'#00A884'},
 rhy:{g:'<span style="font-size:.62em;line-height:.95;display:block">cat<br>hat</span>',s:'Words that sound alike',col:'#FF9F43'},
 ten:{g:'<svg viewBox="0 0 64 40"><rect x="2" y="2" width="60" height="36" rx="4" fill="none" stroke="#fff" stroke-width="3"/><g fill="#fff">'+[0,1,2,3,4,5,6].map(i=>`<circle cx="${8+(i%5)*12}" cy="${i<5?12:28}" r="4.5"/>`).join('')+'</g></svg>',s:'Fill the frame',col:'#3D8BFD'},
 coin:{g:'¢',s:'Count the money',col:'#2BB3A3'},
 clock:{g:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="#fff"/><path d="M32 32V16M32 32l10 6" stroke="#1d2440" stroke-width="5" stroke-linecap="round"/></svg>',s:'Tell time',col:'#7B6CF6'},
 fact:{g:'<svg viewBox="0 0 64 64"><path d="M36 4L12 36h16l-4 24 26-34H34z" fill="#FFE66D"/></svg>',s:'Fast facts',col:'#FF6F61'},
 story:{g:BOOK,s:'Read and think',col:'#3D8BFD'},
 diff:{g:'<svg viewBox="0 0 64 64"><rect x="4" y="12" width="26" height="30" rx="5" fill="#fff"/><rect x="34" y="12" width="26" height="30" rx="5" fill="#FFE6A8"/><circle cx="40" cy="40" r="11" fill="none" stroke="#fff" stroke-width="5"/><path d="M48 48l10 10" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>',s:'Look closely',col:'#E8569B'},
 jig:{g:PUZ,s:'Build a big picture',col:'#7B6CF6'},
 maze:{g:'<svg viewBox="0 0 64 64"><path d="M8 8h48v48H8zM8 24h32M24 24v16M40 40h16M24 56V40" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>',s:'Find the way',col:'#7B6CF6'},
 type:{g:'<svg viewBox="0 0 64 40"><rect x="2" y="4" width="60" height="32" rx="5" fill="#fff"/><g fill="#9C6ADE">'+[0,1,2,3,4,5].map(i=>`<rect x="${7+i*9}" y="10" width="7" height="7" rx="1.5"/>`).join('')+'<rect x="16" y="23" width="32" height="7" rx="1.5"/></g></svg>',s:'Learn to type',col:'#00A884'}
};
function homeScreen(){
 view='home';const k=K();chrome(k.name,true,true);
 const left=k.tickets;
 const games=gamesFor(k).map(id=>`<button class="tile" style="background:${TILE[id].col}" data-act="play" data-g="${id}" data-say="${GAMES[id].name}">
   <span class="tag">Level ${skill(k,id).lvl}</span><span class="g">${TILE[id].g}</span><span><b>${gname(id)}</b><br><small>${TILE[id].s}</small></span></button>`).join('');
 const hiN=rnd(0,2),hi=[`Hi ${k.name}! What should we learn today?`,`Welcome back, ${k.name}! Pick a game.`,`Ready, ${k.name}? Let's earn a new friend!`][hiN];hiSay=['Hi! What should we learn today?','Welcome back! Pick a game.',"Ready? Let's earn a new friend!"][hiN];
 app.innerHTML=`<div class="hello"><span class="gart">${GUIDE[k.guide].svg}</span><p class="bubble">${esc(hi)}</p></div><div class="tiles">${games}
  <button class="tile" style="background:#7B6CF6" data-act="story"><span class="g">${BOOK}</span><span><b>Story Time</b><br><small>${left} ${left===1?'story':'stories'} ready</small></span></button>
  <button class="tile" style="background:#FF9F43" data-act="shelf"><span class="g">${SHELF}</span><span><b>My Shelf</b><br><small>${k.plush.length} of ${PLUSH.length} friends</small></span></button></div>`;
}

/* ---------- playing a game ---------- */
function startGame(id){
 game={id,i:0,n:GAMES[id].jigsaw?1:GAMES[id].puzzle||GAMES[id].maze||GAMES[id].diff?3:id==='fact'?10:id==='type'?8:6,seen:new Set()};
 next(true);
}
function next(first){
 if(!first)game.i++;
 if(game.i>=game.n)return winScreen();
 game.wrong=0;game.lock=false;game.count=0;game.typed=[];game.pos=0;game.ts=0;game.stat='';
 if(GAMES[game.id].puzzle)return puzzleScreen();
 if(GAMES[game.id].jigsaw)return jigScreen();
 if(GAMES[game.id].maze)return mazeScreen();
 if(GAMES[game.id].diff){game.df=null;return diffScreen()}
 const lvl=skill(K(),game.id).lvl;let q;
 for(let t=0;t<12;t++){q=GAMES[game.id].gen(lvl);if(!game.seen.has(q.key))break}
 game.seen.add(q.key);game.q=q;
 q.kind==='say'?sayScreen():q.kind==='spell'?spellScreen():q.kind==='type'?typeScreen():qScreen();
 if(q.kind==='spell'||q.kind==='type')sayQ();
}
function topRow(){
 const lvl=skill(K(),game.id).lvl;
 return `<div class="top"><div class="prog">${Array.from({length:game.n},(_,j)=>`<i class="${j<game.i?'on':''}"></i>`).join('')}</div><span class="lvl">Level ${lvl}</span></div>`;
}
function qScreen(){
 view='play';chrome(gname(game.id),true,true);buddy('');
 const q=game.q,cols=shuffle(COLORS),n=q.cols||q.opts.length;
 app.innerHTML=`<div class="stage">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear it again">${SPK}</button><span>${q.head}</span></div>
  ${q.vis||''}
  <div class="opts ${n===4?'c4':n===2?'c2':''}">${q.opts.map((o,j)=>`<button class="opt ${q.ocls||''}" style="background:${cols[j%cols.length]}" data-act="ans" data-v="${esc(o.v)}">${o.h}</button>`).join('')}</div>
 </div>`;
 if(q.timed){game.t0=Date.now();app.querySelector('.stage').insertAdjacentHTML('afterbegin','<div class="timer"><i></i></div>')}
 sayQ();
}
const CHEERS=['Great job!','You got it!','Correct!','Amazing!','Nice!','Perfect!','Hooray!','Got it!','Yes!'];let lastCheer='';
function cheer(){let c;do{c=pick(CHEERS)}while(c===lastCheer);return lastCheer=c}
function right(){
 const k=K(),sk=skill(k,game.id);game.lock=true;
 let up=false,zip=false;
 if(game.q.timed&&game.wrong===0&&Date.now()-game.t0<4000){k.stars++;zip=true}
 if(game.wrong===0){k.stars++;sk.run++;if(sk.run>=3&&sk.lvl<GAMES[game.id].max){sk.lvl++;sk.run=0;up=true}}
 save();chrome($('#ttl').textContent,true,true);
 const ch=cheer(),good=game.q.good.replace(/^Yes!/,ch);say((zip?'Lightning fast! ':'')+good+(up?' Level up!':''));buddy(up?'Level up!':zip?'Lightning fast!':ch);
 if(up)toast(`Level ${sk.lvl}!`);
 nextAfter(up?2000:game.q.timed?700:1400);
}
function missed(){
 const sk=skill(K(),game.id);sk.run=0;
 if(sk.lvl>1)sk.lvl--;save();
}
function answer(btn){
 const q=game.q;if(game.lock)return;
 if(btn.dataset.v!==q.ans){
  game.wrong++;btn.classList.remove('no');void btn.offsetWidth;btn.classList.add('no');btn.disabled=true;
  if(game.wrong>=2){
   game.lock=true;missed();
   const c=app.querySelector(`.opt[data-v="${CSS.escape(q.ans)}"]`);c&&c.classList.add('yes');
   say(`Here it is. ${c?c.textContent.trim()||'':''}`.trim()+'. Let\'s keep going!');
   nextAfter(2600);
  }else {const m=pick(['Almost! Try again.','Oops, try another one.','So close! Try again.']);say(m);buddy(m)}
  return;
 }
 btn.classList.add('yes');right();
}

/* --- Say It: read a word into the mic --- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let rec=null;
function sayScreen(msg){
 view='play';chrome(gname(game.id),true,true);if(!msg)buddy('');
 const q=game.q,help=game.wrong>=2||!SR||game.noMic;
 app.innerHTML=`<div class="stage">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear the instructions">${SPK}</button><span>Read this word out loud</span></div>
  <div class="say">${esc(q.word)}</div>
  ${SR&&!game.noMic?`<button class="mic" data-act="mic" aria-label="Start listening">${MIC}</button>`:''}
  <div class="row" style="justify-content:center">${help?`<button class="go alt" data-act="hearword">Hear it</button><button class="go" data-act="saidit">I said it!</button>`:''}</div>
  <p class="hint" id="hint">${esc(msg||(SR&&!game.noMic?'Tap the red button, then say the word.':'Read it to a grown-up, then tap "I said it!"'))}</p>
 </div>`;
 if(!msg)sayQ();
}
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
const SOUNDS={to:['two','too'],the:['da','duh','thuh'],here:['hear'],there:['their',"they're"],red:['read'],one:['won'],ten:['10'],queen:['quinn']};
function heard(alts,w){
 const ok=[w,...(SOUNDS[w]||[])];
 return alts.some(a=>a.split(/\s+/).some(x=>ok.includes(x)||(w.length>=4&&lev(x,w)<=1)));
}
function listen(btn){
 if(game.lock||rec)return;
 hush()
 let r;try{r=rec=new SR()}catch(e){game.noMic=true;return sayScreen()}
 rec.lang='en-US';rec.maxAlternatives=5;rec.interimResults=false;
 btn.classList.add('live');$('#hint').textContent='Listening…';
 let got=false;
 rec.onresult=e=>{got=true;const alts=[...e.results[0]].map(a=>a.transcript.toLowerCase().replace(/[^a-z' ]/g,'').trim());
  if(heard(alts,game.q.word)){$('#hint').textContent='I heard you!';right()}
  else{game.wrong++;if(game.wrong===2)missed();sayScreen(game.wrong>=2?'Good try! Tap "Hear it" for help.':'Hmm, let\'s try that again.');say(game.wrong>=2?'Good try! You can hear it, then say it again.':'Let\'s try that again.')}};
 rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='network'){game.noMic=true;sayScreen(e.error==='network'?'The mic needs the internet. Read it to a grown-up instead.':'The mic is turned off. Read it to a grown-up instead.')}};
 rec.onend=()=>{if(rec===r)rec=null;btn.classList.remove('live');if(!got&&!game.lock&&!game.noMic){const h=$('#hint');if(h)h.textContent='I didn\'t hear anything. Tap the button and try again.'}};
 try{rec.start()}catch(e){rec=null;btn.classList.remove('live');$('#hint').textContent='Tap the button and try again.'}
}

/* --- Spell It: tap letter tiles --- */
function spellScreen(){
 view='play';chrome(gname(game.id),true,true);buddy('');
 const q=game.q;game.typed=game.typed||[];
 app.innerHTML=`<div class="stage">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear the word">${SPK}</button><span>Spell the word you hear</span></div>
  ${q.pic?`<div class="pic sm">${q.pic}</div>`:''}
  <div class="slots">${q.word.split('').map((_,i)=>`<i class="${game.typed[i]?'on':''}">${game.typed[i]?game.typed[i].c:''}</i>`).join('')}</div>
  <div class="tiles2">${q.tiles.map((c,i)=>`<button class="tile2" data-act="tile" data-i="${i}" ${game.typed.some(t=>t.i===i)||game.lock?'disabled':''}>${c}</button>`).join('')}
   <button class="tile2 undo" data-act="untile" aria-label="Take back a letter" ${!game.typed.length||game.lock?'disabled':''}>⌫</button></div>
 </div>`;
}
function tapTile(i){
 const q=game.q;if(game.lock)return;
 if(game.typed.length>=q.word.length)game.typed=[];
 game.typed.push({i,c:q.tiles[i]});say(q.tiles[i]);
 if(game.typed.length<q.word.length)return spellScreen();
 const w=game.typed.map(t=>t.c).join('');
 if(w===q.word){game.lock=true;spellScreen();game.q.good=`Yes! ${q.word.split('').join(', ')}. ${q.word}!`;game.typed=[];right();return}
 const ok=still(),tried=game.typed;
 game.wrong++;spellScreen();app.querySelector('.slots').classList.add('no');
 if(game.wrong>=2){game.lock=true;missed();say(`Let's spell it together. ${q.word.split('').join(', ')}. ${q.word}.`);buddy(q.word);
  setTimeout(()=>{if(!ok())return;game.typed=q.word.split('').map(c=>({i:-1,c}));spellScreen();nextAfter(1800,()=>{game.typed=[];next()})},400)}
 else{say('Almost! Try again.');buddy('Almost! Try again.');setTimeout(()=>{if(ok()&&game.typed===tried){game.typed=[];spellScreen()}},900)}
}

/* --- Maze: guide walks to the stuffed animal --- */
function makeMaze(n){
 const W=Array.from({length:n*n},()=>({n:1,s:1,e:1,w:1,v:0})),st=[0];W[0].v=1;
 while(st.length){const c=st[st.length-1],x=c%n,y=c/n|0,nb=[];
  if(y>0&&!W[c-n].v)nb.push(['n',c-n,'s']);if(y<n-1&&!W[c+n].v)nb.push(['s',c+n,'n']);if(x>0&&!W[c-1].v)nb.push(['w',c-1,'e']);if(x<n-1&&!W[c+1].v)nb.push(['e',c+1,'w']);
  if(!nb.length){st.pop();continue}const [d,o,b]=pick(nb);W[c][d]=0;W[o][b]=0;W[o].v=1;st.push(o)}
 return W;
}
function mazeScreen(){
 view='play';chrome('Maze',true,true);buddy('');
 const n=[4,5,6,7][skill(K(),'maze').lvl-1];
 if(!game.mz){const p=pick(PLUSH);game.mz={n,W:makeMaze(n),at:0,p};game.q={say:`Help me get to ${p.name}! Tap the arrows or the next square.`}}
 const {W,at,p}=game.mz,N=game.mz.n;
 app.innerHTML=`<div class="stage">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear it again">${SPK}</button><span>Find the way to ${esc(p.name)}</span></div>
  <div class="mz-wrap"><div class="maze" style="grid-template-columns:repeat(${N},1fr)">${W.map((c,i)=>`<button class="mc" data-act="mz" data-i="${i}" style="border-top-width:${c.n?4:0}px;border-bottom-width:${c.s?4:0}px;border-left-width:${c.w?4:0}px;border-right-width:${c.e?4:0}px">${i===at?`<span class="me">${GUIDE[K().guide].svg}</span>`:i===N*N-1?plushSVG(p):''}</button>`).join('')}</div>
  <div class="pad"><button data-act="mzd" data-d="n" aria-label="Up">▲</button><div><button data-act="mzd" data-d="w" aria-label="Left">◀</button><button data-act="mzd" data-d="e" aria-label="Right">▶</button></div><button data-act="mzd" data-d="s" aria-label="Down">▼</button></div></div>
 </div>`;
 if(at===0&&!game.mz.said){game.mz.said=1;sayQ()}
}
function mazeMove(d){
 const m=game.mz;if(!m||game.lock)return;const N=m.n,c=m.W[m.at];
 if(c[d]){say(pick(['Bump! Try another way.','Oops, a wall!']));return}
 m.at+=({n:-N,s:N,e:1,w:-1})[d];mazeScreen();
 if(m.at===N*N-1){game.lock=true;const k=K();k.stars++;save();chrome('Maze',true,true);say(`You found ${m.p.name}!`);buddy('Hooray!');nextAfter(1800,()=>{game.mz=null;next()})}
}
function mazeTap(i){const m=game.mz;if(!m)return;const N=m.n,d=i===m.at-N?'n':i===m.at+N?'s':i===m.at+1&&i%N?'e':i===m.at-1&&m.at%N?'w':null;if(d)mazeMove(d)}

/* --- Key Quest typing --- */
const KB=['qwertyuiop','asdfghjkl;','zxcvbnm'];
const FING={q:1,a:1,z:1,w:2,s:2,x:2,e:3,d:3,c:3,r:4,f:4,v:4,t:4,g:4,b:4,y:5,h:5,n:5,u:5,j:5,m:5,i:6,k:6,o:7,l:7,p:8,';':8};
function typeScreen(){
 view='play';chrome('Key Quest',true,true);buddy('');
 const q=game.q;game.pos=game.pos||0;const nx=q.text[game.pos]||'';
 app.innerHTML=`<div class="stage">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear it again">${SPK}</button><span>Type it on the keyboard</span></div>
  <div class="typer">${q.text.split('').map((c,i)=>`<i class="${i<game.pos?'ok':i===game.pos?'cur':''}">${c===' '?'&nbsp;':esc(c)}</i>`).join('')}</div>
  <div class="kb">${KB.map(r=>`<div>${r.split('').map(c=>`<i class="f${FING[c]} ${c===nx?'nx':''}">${esc(c)}</i>`).join('')}</div>`).join('')}<div><i class="sp ${nx===' '?'nx':''}">space</i></div></div>
  <p class="hint">${skill(K(),'type').lvl===1?'Keep your fingers on the home row: a s d f and j k l ;':''}${game.stat?esc(game.stat):''}</p>
 </div>`;
}
function typeKey(e){
 if(view==='play'&&game&&GAMES[game.id].maze){const d={ArrowUp:'n',ArrowDown:'s',ArrowLeft:'w',ArrowRight:'e'}[e.key];if(d){e.preventDefault();mazeMove(d)}return}
 if(view!=='play'||!game||!game.q||game.q.kind!=='type'||game.lock||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 const ch=e.key.length===1?e.key.toLowerCase():null;if(!ch)return;e.preventDefault();
 const q=game.q,want=q.text[game.pos];if(!game.ts)game.ts=Date.now();game.keys=(game.keys||0)+1;
 if(ch===want){game.pos++;game.hits=(game.hits||0)+1;
  if(game.pos>=q.text.length){const k=K();const mins=(Date.now()-game.ts)/60000,wpm=Math.round(q.text.length/5/Math.max(mins,.01)),acc=Math.round(100*game.hits/game.keys);
   game.stat=` ${wpm} words a minute, ${acc}% right.`;typeScreen();game.pos=0;game.ts=0;game.hits=0;game.keys=0;game.q.good=acc>=90?'Great typing!':'Nice! Keep practicing.';game.wrong=acc>=90?0:1;right();return}
  typeScreen()}
 else{const c=app.querySelector('.typer .cur');c&&(c.classList.remove('no'),void c.offsetWidth,c.classList.add('no'))}
}
document.addEventListener('keydown',typeKey);

/* --- Puzzles: drag pieces onto the picture --- */
const GRID=[[2,1],[2,2],[3,2],[3,3]];
function puzzleScreen(){
 view='play';chrome('Puzzles',true,true);buddy('');
 const k=K(),[c,r]=GRID[skill(k,'puz').lvl-1],p=pick(PLUSH.filter(x=>x.id!==game.last));game.last=p.id;game.p=p;game.left=c*r;
 const svg=plushSVG(p),W=100/c,H=114/r;
 const pieces=shuffle(Array.from({length:c*r},(_,i)=>i));
 app.innerHTML=`<div class="stage">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear it again">${SPK}</button><span>Build the picture</span></div>
  <div class="pz"><div class="board" id="board" style="grid-template-columns:repeat(${c},1fr);grid-template-rows:repeat(${r},1fr)"><div class="ghost">${svg.replace('viewBox="0 -4 100 114"','viewBox="0 -4 100 114" preserveAspectRatio="none"')}</div>
   ${Array.from({length:c*r},(_,i)=>`<div class="cell" data-i="${i}"></div>`).join('')}</div>
  <div class="tray" id="tray">${pieces.map(i=>{const x=(i%c)*W,y=-4+(i/c|0)*H;return `<div class="pc" data-i="${i}">${svg.replace('viewBox="0 -4 100 114"',`viewBox="${x} ${y} ${W} ${H}" preserveAspectRatio="none"`)}</div>`}).join('')}</div></div>
 </div>`;
 const b=$('#board').getBoundingClientRect(),cw=b.width/c,ch=b.height/r;
 app.querySelectorAll('.pc').forEach(e=>{e.style.width=cw+'px';e.style.height=ch+'px'});
 game.q={say:`Drag the pieces to build ${p.name}.`};
 sayQ();
}
app.addEventListener('pointerdown',e=>{
 const pc=e.target.closest('.pc:not(.done)');if(!pc)return;
 e.preventDefault();if(drag&&drag.pc.isConnected)return;const r=pc.getBoundingClientRect();
 /* hold the piece's place in the tray, so the board doesn't slide while it is being dragged */
 const gap=document.createElement('div');gap.style.width=r.width+'px';gap.style.height=r.height+'px';pc.before(gap);
 drag={pc,gap,id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top,w:r.width,h:r.height};
 pc.setPointerCapture(e.pointerId);
 Object.assign(pc.style,{position:'fixed',left:r.left+'px',top:r.top+'px',zIndex:50});pc.classList.add('lift');
});
app.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;drag.pc.style.left=(e.clientX-drag.dx)+'px';drag.pc.style.top=(e.clientY-drag.dy)+'px'});
const endDrag=e=>{
 if(!drag||e.pointerId!==drag.id)return;const {pc,gap,w,h}=drag;drag=null;
 const r=pc.getBoundingClientRect(),cx=r.left+w/2,cy=r.top+h/2;
 const cell=[...app.querySelectorAll('.cell')].find(c=>{const b=c.getBoundingClientRect();return cx>=b.left&&cx<=b.right&&cy>=b.top&&cy<=b.bottom});
 gap.remove();Object.assign(pc.style,{position:'',left:'',top:'',zIndex:''});pc.classList.remove('lift');
 if(cell&&cell.dataset.i===pc.dataset.i&&!cell.firstChild){
  pc.style.width='100%';pc.style.height='100%';cell.append(pc);pc.classList.add('done');game.left--;
  if(game.left===0){game.lock=true;const k=K();k.stars++;save();chrome('Puzzles',true,true);say(`You made ${game.p.name}!`);nextAfter(2200)}
  else say(pick(['Nice!','Yes!','Good fit!']));
 }else if(cell)say('Try another spot.');
};
app.addEventListener('pointerup',endDrag);app.addEventListener('pointercancel',endDrag);

/* --- Jigsaw Puzzles (big kids): 10 pieces at level 1, 5 more each level --- */
const JGRID=[[5,2],[5,3],[5,4],[5,5],[6,5],[7,5],[8,5],[9,5],[10,5]];/* [columns, rows] by level */
const JTRAY=10;/* most loose pieces shown at one time */
/* the Spot the Difference scenes (not the black and white one), plus two with the guides */
const JPICS=(()=>{
 const scene=(id,extra='')=>{const s=SCENES.find(s=>s.id===id);return `<svg viewBox="0 0 400 300">${s.bg}${s.busy||''}${extra?'':s.parts.map(p=>p.a).join('')}${extra}</svg>`};
 const put=(svg,x,y,w,h)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
 const out=['picnic','stage','castle','beach','bedroom','bakery','sea','space'].map(id=>({id,svg:()=>scene(id)}));
 out.push({id:'luma-show',svg:()=>scene('stage',put(plushSVG(P.unicorn),48,176,100,114)+put(plushSVG(P.cat),252,176,100,114)+put(GUIDE.luma.svg,102,28,196,262))},
  {id:'beach-friends',svg:()=>scene('beach',put(GUIDE.biscuit.svg,77,70,166,222)+put(plushSVG(P.bunny),206,162,106,121)+put(plushSVG(P.penguin),296,162,106,121))});
 return out;
})();
let jdrag=null,jsize=0;
function jigScreen(){
 view='play';chrome(GAMES.jig.name,true,true);buddy('',false);jdrag=null;
 const k=K(),lvl=skill(k,'jig').lvl;
 /* the puzzle is saved after each piece, so a child can leave and finish it later */
 let j=k.jig;
 if(!j||j.l!==lvl||!JPICS.some(p=>p.id===j.pic)){
  const seen=k.jigSeen||[],pics=JPICS.filter(p=>!seen.includes(p.id)),pic=pick(pics.length?pics:JPICS).id;
  k.jigSeen=[...seen,pic].slice(-(JPICS.length-2));
  j=k.jig={l:lvl,pic,seed:rnd(1,99999),done:[]};save();
 }
 const [c,r]=JGRID[lvl-1],n=c*r;
 if(game.jg!==j){game.jg=j;game.jq=shuffle(Array.from({length:n},(_,i)=>i).filter(i=>!j.done.includes(i)));game.jt=game.jq.splice(0,JTRAY);game.jm={}}
 game.q={say:'Make the picture. Look for the spot.'};
 app.innerHTML=`<div class="stage wide jstage"><div class="top"><button class="round jhear" data-act="hear" aria-label="Hear it again">${SPK}</button><span class="lvl">Level ${lvl}</span><b id="jcount"></b><button class="btn main" id="jmore" data-act="jmore">More pieces</button></div>
  <div class="jwrap"><div class="jboard" id="jboard"><canvas class="jghost"></canvas></div><div class="jtray" id="jtray"></div></div></div>`;
 const wrap=app.querySelector('.jwrap'),B=$('#jboard'),T=$('#jtray');
 const W=wrap.clientWidth,H=Math.max(260,innerHeight-(wrap.getBoundingClientRect().top+scrollY)-56),side=W>H;
 const bw=Math.floor(side?Math.min(W*.64,H*4/3):Math.min(W,H*.6*4/3)),bh=Math.floor(bw*3/4);
 const tw=side?W-bw-18:W,th=side?bh:Math.max(180,H-bh-18);
 wrap.style.flexDirection=side?'row':'column';
 Object.assign(B.style,{width:bw+'px',height:bh+'px'});Object.assign(T.style,{width:tw+'px',height:th+'px'});
 const w=bw/c,h=bh/r,t=Math.min(w,h)*.22,pw=w+2*t,ph=h+2*t;
 /* biggest tray size that still fits every loose piece */
 const slots=Math.min(JTRAY,n);let sc=0,cols=1;
 for(let q=1;q<=slots;q++){const s=Math.min(1,tw/q/pw,th/Math.ceil(slots/q)/ph);if(s>sc){sc=s;cols=q}}
 T.style.gridTemplateColumns=`repeat(${cols},1fr)`;T.style.gridTemplateRows=`repeat(${Math.ceil(slots/cols)},1fr)`;
 game.jv={c,r,w,h,t,pw,ph,sc,img:null};
 jigCount();
 if(!game.jsaid){game.jsaid=1;sayQ()}
 /* draw the picture once, then cut the pieces from it */
 const v=game.jv,g=game,box=document.createElement('div');box.innerHTML=JPICS.find(p=>p.id===j.pic).svg();
 const el=box.firstChild,dpr=Math.min(2,devicePixelRatio||1);el.setAttribute('width',bw*dpr);el.setAttribute('height',bh*dpr);
 const im=new Image();
 im.onload=()=>{
  if(game!==g||g.jv!==v||view!=='play')return;
  const m=document.createElement('canvas');m.width=bw*dpr;m.height=bh*dpr;m.getContext('2d').drawImage(im,0,0,m.width,m.height);v.img=m;v.dpr=dpr;
  const gh=B.querySelector('.jghost');gh.width=m.width;gh.height=m.height;const x=gh.getContext('2d');
  x.globalAlpha=.2;x.drawImage(m,0,0);x.globalAlpha=.35;x.scale(dpr,dpr);x.strokeStyle='#5b6585';x.lineWidth=1.5;
  for(let i=0;i<n;i++){x.save();x.translate(i%c*w,(i/c|0)*h);x.stroke(jigPath(i));x.restore()}
  j.done.forEach(jigPlace);jigTray();
  if(j.done.length===n)jigDone();
 };
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(el));
}
/* outline of piece i, from its own top-left corner; both sides of a cut get the same tab */
function jigPath(i){
 const {c,r,w,h,t}=game.jv,x=i%c,y=i/c|0,p=new Path2D(),j=game.jg;
 const tab=e=>((j.seed+e*7919)*2654435761>>>0)&65536?1:-1;/* e = number of the cut */
 const right=(x,y)=>tab(y*c+x),low=(x,y)=>tab(1000+y*c+x);
 p.moveTo(0,0);
 /* side from (ax,ay) in direction (dx,dy); s: 1 = tab out, -1 = tab in, 0 = flat; outward is (dy,-dx) */
 const edge=(ax,ay,dx,dy,L,s)=>{
  const at=(u,o)=>[ax+dx*u+dy*o*s,ay+dy*u-dx*o*s],m=L/2;
  if(s){p.lineTo(...at(m-.5*t,0));
   p.bezierCurveTo(...at(m-.2*t,0),...at(m-.3*t,.2*t),...at(m-.45*t,.4*t));
   p.bezierCurveTo(...at(m-.85*t,1.08*t),...at(m+.85*t,1.08*t),...at(m+.45*t,.4*t));
   p.bezierCurveTo(...at(m+.3*t,.2*t),...at(m+.2*t,0),...at(m+.5*t,0))}
  p.lineTo(...at(L,0))};
 edge(0,0,1,0,w,y?-low(x,y-1):0);
 edge(w,0,0,1,h,x<c-1?right(x,y):0);
 edge(w,h,-1,0,w,y<r-1?low(x,y):0);
 edge(0,h,0,-1,h,x?-right(x-1,y):0);
 p.closePath();return p;
}
function jigPiece(i){
 const {c,w,h,t,pw,ph,img,dpr}=game.jv,e=document.createElement('canvas');
 e.className='jp';e.dataset.i=i;e.width=Math.ceil(pw*dpr);e.height=Math.ceil(ph*dpr);
 const x=e.getContext('2d'),p=jigPath(i);x.scale(dpr,dpr);x.translate(t,t);
 x.save();x.clip(p);x.drawImage(img,-(i%c)*w,-(i/c|0)*h,img.width/dpr,img.height/dpr);x.restore();
 x.lineJoin='round';x.strokeStyle='#1d244088';x.lineWidth=1.5;x.stroke(p);
 return e;
}
/* two plain pieces (all sky, all sea) can look the same: then either one fits either place */
function jigSame(a,b){
 const px=i=>{const m=document.createElement('canvas');m.width=m.height=32;const x=m.getContext('2d',{willReadFrequently:true});x.drawImage(jigPiece(i),0,0,32,32);return x.getImageData(0,0,32,32).data};
 const p=px(a),q=px(b);return p.every((v,n)=>Math.abs(v-q[n])<40);
}
function jigPlace(i){
 const {c,w,h,t,pw,ph}=game.jv,e=jigPiece(i);e.classList.add('done');
 Object.assign(e.style,{width:pw+'px',height:ph+'px',left:i%c*w-t+'px',top:(i/c|0)*h-t+'px'});$('#jboard').append(e);
}
function jigTray(){
 const {pw,ph,sc}=game.jv,T=$('#jtray');T.innerHTML='';
 game.jt.forEach(i=>{const s=document.createElement('div');if(i>=0){const e=jigPiece(i);e.style.width=pw*sc+'px';e.style.height=ph*sc+'px';s.append(e)}T.append(s)});
}
function jigCount(){
 const n=game.jv.c*game.jv.r;$('#jcount').textContent=`${game.jg.done.length} of ${n} pieces`;$('#jmore').classList.toggle('hide',!game.jq.length);
}
function jigMore(){
 if(game.lock||jdrag||!game.jv.img)return;
 game.jq.push(...game.jt.filter(i=>i>=0));game.jt=game.jq.splice(0,JTRAY);jigTray();jigCount();
}
function jigDone(){game.lock=true;say('Hooray! You made the picture!');$('#jboard').classList.add('win');nextAfter(3000)}
app.addEventListener('pointerdown',e=>{
 const pc=e.target.closest('.jp:not(.done)');if(!pc||game.lock)return;
 e.preventDefault();if(jdrag&&jdrag.pc.isConnected)return;
 const b=pc.getBoundingClientRect(),{pw,ph}=game.jv;
 /* the piece grows to its real size under the finger */
 jdrag={pc,id:e.pointerId,dx:(e.clientX-b.left)/b.width*pw,dy:(e.clientY-b.top)/b.height*ph,small:[pc.style.width,pc.style.height]};
 pc.setPointerCapture(e.pointerId);pc.classList.add('lift');
 Object.assign(pc.style,{position:'fixed',zIndex:50,width:pw+'px',height:ph+'px',left:e.clientX-jdrag.dx+'px',top:e.clientY-jdrag.dy+'px'});
});
app.addEventListener('pointermove',e=>{if(!jdrag||e.pointerId!==jdrag.id)return;jdrag.pc.style.left=e.clientX-jdrag.dx+'px';jdrag.pc.style.top=e.clientY-jdrag.dy+'px'});
const jigDrop=e=>{
 if(!jdrag||e.pointerId!==jdrag.id)return;const {pc,small}=jdrag;jdrag=null;if(!pc.isConnected)return;
 const {c,r,w,h}=game.jv;let i=+pc.dataset.i;const a=pc.getBoundingClientRect(),b=$('#jboard').getBoundingClientRect();
 const x=a.left+a.width/2-b.left,y=a.top+a.height/2-b.top;
 if(e.type==='pointerup'&&x>0&&y>0&&x<b.width&&y<b.height){
  const o=(y/h|0)*c+(x/w|0);
  if(o!==i&&!game.jg.done.includes(o)&&jigSame(i,o)){/* trade names with the twin, wherever it is waiting */
   const twin=$(`#jtray [data-i="${o}"]`),swap=l=>l.map(v=>v===i?o:v===o?i:v);
   game.jt=swap(game.jt);game.jq=swap(game.jq);if(twin)twin.dataset.i=i;pc.dataset.i=o;i=o}
 }
 const tx=(i%c+.5)*w,ty=((i/c|0)+.5)*h;
 if(e.type==='pointerup'&&Math.abs(x-tx)<w*.6&&Math.abs(y-ty)<h*.6){
  const j=game.jg,slot=game.jt.indexOf(i),nx=game.jq.length?game.jq.shift():-1;
  j.done.push(i);save();jigPlace(i);
  /* the next loose piece takes the empty place, so the others do not move */
  game.jt[slot]=nx;const s=pc.parentNode;pc.remove();
  if(nx>=0){const q=jigPiece(nx);[q.style.width,q.style.height]=small;s.append(q)}
  $('#jboard').querySelectorAll('.jglow').forEach(g=>g.remove());jigCount();
  if(j.done.length===c*r)jigDone();else say(pick(['Nice!','Yes!','Good fit!']));
  return;
 }
 pc.classList.remove('lift');Object.assign(pc.style,{position:'',zIndex:'',left:'',top:'',width:small[0],height:small[1]});
 if(e.type==='pointerup'&&x>0&&y>0&&x<b.width&&y<b.height){
  game.jm[i]=(game.jm[i]||0)+1;
  if(game.jm[i]%2)say('Try another spot.');
  else{say('Look here.');const g=document.createElement('div');g.className='jglow';Object.assign(g.style,{left:i%c*w+'px',top:(i/c|0)*h+'px',width:w+'px',height:h+'px'});$('#jboard').append(g);setTimeout(()=>g.remove(),2600)}
 }
};
app.addEventListener('pointerup',jigDrop);app.addEventListener('pointercancel',jigDrop);
/* full screen and turning the Chromebook change the room we have: lay the puzzle out again */
addEventListener('resize',()=>{clearTimeout(jsize);jsize=setTimeout(()=>{if(view==='play'&&game&&game.id==='jig'&&!game.lock)jigScreen()},150)});

/* ---------- spot the difference ---------- */
/* levels: d = changes, tiny = how many tiny ones (r<=12), busy = extra clutter. Pre-K: 2-3 big changes only. */
const DF_LV=[{d:4,tiny:0},{d:5,tiny:0},{d:6,tiny:2,busy:1},{d:7,tiny:3,busy:1}];
function makeDiff(lvl){
 const opts=SCENES.filter(s=>s.id!==game.lastScene),sc=pick(opts.length?opts:SCENES);game.lastScene=sc.id;
 const idx=sc.parts.map((_,i)=>i),r=i=>sc.parts[i].hit[2];let diffs;
 if(K().grade==='PK')diffs=shuffle(idx.filter(i=>r(i)>=20)).slice(0,lvl<2?2:3);
 else{const L=DF_LV[lvl-1],tiny=shuffle(idx.filter(i=>r(i)<=12)).slice(0,L.tiny);
  diffs=shuffle([...tiny,...shuffle(idx.filter(i=>L.tiny?!tiny.includes(i):r(i)>12)).slice(0,L.d-tiny.length)]);
  if(L.busy)return {sc,diffs,found:new Set(),miss:0,hint:-1,busy:1}}
 return {sc,diffs,found:new Set(),miss:0,hint:-1};
}
function dfScene(m,right){
 const {sc,diffs,found}=m;
 const parts=sc.parts.map((p,i)=>right&&diffs.includes(i)?p.b:p.a).join('');
 const rings=[...found].map(i=>{const [x,y,r]=sc.parts[i].hit;return `<circle class="dfr" cx="${x}" cy="${y}" r="${r+4}"/>`}).join('');
 const hint=m.hint>=0?(()=>{const [x,y,r]=sc.parts[m.hint].hit;return `<circle class="dfhint" cx="${x}" cy="${y}" r="${r+6}"/>`})():'';
 return `<svg class="dfs" viewBox="0 0 400 300" role="img" aria-label="${right?'Second':'First'} picture">${sc.bg}${m.busy&&sc.busy||''}${parts}${rings}${hint}</svg>`;
}
function diffScreen(){
 view='play';chrome('Spot the Difference',true,true);
 const m=game.df||(game.df=makeDiff(skill(K(),'diff').lvl)),total=m.diffs.length;
 game.q={say:`Find ${total} things that are different in the second picture. Tap them!`};
 app.innerHTML=`<div class="stage wide">${topRow()}
  <div class="ask"><button class="round" data-act="hear" aria-label="Hear it again">${SPK}</button><span>${esc(m.sc.name)}: find ${total} differences</span></div>
  <div class="dfwrap">${dfScene(m,false)}${dfScene(m,true)}</div>
  <div class="dfcount">${Array.from({length:total},(_,j)=>`<i class="${j<m.found.size?'on':''}">${j<m.found.size?STAR:''}</i>`).join('')}</div>
 </div>`;
 app.querySelectorAll('.dfs').forEach(s=>s.addEventListener('click',e=>diffClick(e,s)));
 if(!m.said){m.said=1;buddy('Look closely!');sayQ()}
}
function diffClick(e,svg){
 const m=game.df;if(!m||game.lock)return;
 const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());
 const near=i=>{const [x,y,r]=m.sc.parts[i].hit;return Math.hypot(p.x-x,p.y-y)<=r+8};
 const hit=m.diffs.filter(i=>!m.found.has(i)&&near(i)).sort((a,b)=>m.sc.parts[a].hit[2]-m.sc.parts[b].hit[2])[0];
 if(hit!==undefined){
  m.found.add(hit);m.hint=-1;diffScreen();
  if(m.found.size===m.diffs.length){game.lock=true;const k=K();k.stars++;save();chrome('Spot the Difference',true,true);say('Hooray! You found them all!');buddy('Hooray!');nextAfter(2400)}
  else{const c=cheer();say(c);buddy(c)}
 }else if(![...m.found].some(near)){
  m.miss++;say('Try another spot.');buddy('Look again!');
  if(m.miss%3===0){m.hint=m.diffs.find(j=>!m.found.has(j));diffScreen();const ok=still();setTimeout(()=>{if(ok()&&game.df===m){m.hint=-1;diffScreen()}},2200)}
 }
}

/* ---------- rewards ---------- */
function winScreen(){
 view='win';const k=K();
 for(const g of ['puz','maze','diff','jig'])if(game.id===g){const sk=skill(k,g);if(sk.lvl<GAMES[g].max){sk.lvl++;toast(`Level ${sk.lvl}!`)}}
 if(game.id==='jig'){k.stars+=k.jig.done.length/5;k.jig=null}
 const left=PLUSH.filter(p=>!k.plush.includes(p.id));
 const got=left.length?pick(left):null;
 if(got)k.plush.push(got.id);else k.stars+=5;
 k.tickets++;save();chrome('Hooray!',true,true);
 app.innerHTML=`<div class="win">
  <h2>${got?'A new friend!':'Super star!'}</h2>
  <div class="big"><span class="gart">${GUIDE[k.guide].svg}</span>${plushSVG(got||P.bear)}</div>
  <p>${got?esc(got.name)+' is going on your shelf.':'Your shelf is full! Here are 5 bonus stars.'}<br>You earned 1 more story too!</p>
  <button class="go" data-act="shelf" data-new="${got?got.id:''}">See my shelf</button><button class="go alt" data-act="play" data-g="${game.id}">Play again</button>
 </div>`;
 confetti();say(got?`Hooray! You got ${got.name}! And one more story!`:'Hooray! Five bonus stars!');
}
function confetti(){
 const c=$('#conf');c.innerHTML=Array.from({length:60},()=>`<i style="left:${Math.random()*100}%;background:${pick([...COLORS,'#FFC93C'])};animation-delay:${Math.random()*.8}s;animation-duration:${2+Math.random()*1.5}s"></i>`).join('');
 setTimeout(()=>c.innerHTML='',4000);
}
function shelfScreen(newId){
 view='shelf';const k=K();chrome('My Shelf',true,true);
 app.innerHTML=`<div class="shelf"><h2>${esc(k.name)}'s friends</h2><p>Finish a game to bring home a new stuffed animal.</p>
 <div class="rows">${PLUSH.map(p=>{const has=k.plush.includes(p.id);return `<button class="slot ${has?'':'lock'} ${p.id===newId?'new':''}" style="background:none" data-act="${has?'hug':'mystery'}" data-id="${p.id}">${plushSVG(p)}<span>${has?esc(p.name):'?'}</span></button>`}).join('')}</div></div>`;
}
/* ---------- Story Time ---------- */
const today=()=>new Date().toDateString();
const booksFor=k=>BOOKS.filter(b=>k.grade==='PK'?b.lvl===1:['K','1'].includes(k.grade)?b.lvl<=2:b.lvl>=2);
const readToday=k=>k.sDay===today()?k.sRead||0:0;
const artHTML=a=>a.map(x=>GUIDE[x]?`<span class="gart">${GUIDE[x].svg}</span>`:pic(x)).join('');
function storyTap(){
 view='books';const k=K();k.books=k.books||[];chrome('Story Time',true,true);
 const left=Math.max(0,S.storyLimit-readToday(k));
 const unread=booksFor(k).some(b=>!k.books.includes(b.id));
 const msg=left<1?'All done with stories for today. Come back tomorrow!':!unread?'You opened every story! Pick a favorite to read again.':k.tickets>0?`Pick a story! You have ${k.tickets} new ${k.tickets===1?'story':'stories'} to open.`:k.books.length?'Read a story you opened before, or play a game to open a new one.':'Play a game to open your first story!';
 app.innerHTML=`<div class="shelf"><h2>${esc(k.name)}'s stories</h2><p>${esc(msg)}</p>
 <div class="books">${booksFor(k).map(b=>{const has=k.books.includes(b.id);const c=b.pages[0].art[0];
  return `<button class="bk ${has?'':'nw'}" data-act="book" data-id="${b.id}"><span class="cv">${GUIDE[c]?`<span class="gart">${GUIDE[c].svg}</span>`:pic(c)}</span><b>${esc(b.title)}</b><small>${has?'Read again':k.tickets>0?'New!':'Locked'}</small></button>`}).join('')}</div></div>`;
 say(msg);
}
function openBook(id){
 const k=K(),b=BOOKS.find(b=>b.id===id);k.books=k.books||[];
 if(readToday(k)>=S.storyLimit){say('All done with stories for today. Come back tomorrow!');return}
 if(!k.books.includes(id)){if(k.tickets<1){say('Play a game to open this story!');buddy('Play a game first!');return}k.tickets--;k.books.push(id)}
 if(k.sDay!==today()){k.sDay=today();k.sRead=0}k.sRead++;save();
 game={book:b,pg:0};pageScreen();
}
function pageScreen(){
 view='book';const b=game.book,n=b.pages.length,pg=game.pg;chrome(b.title,true,true);
 if(pg<n){const p=b.pages[pg];
  app.innerHTML=`<div class="page"><div class="pic">${artHTML(p.art)}</div>
  <div class="story big">${tapWords(esc(p.t))}</div>
  <div class="row pgnav"><button class="btn" data-act="pg" data-d="-1" ${pg?'':'disabled'} aria-label="Back a page">◀</button>
  <button class="btn main" data-act="readpg">${SPK} Read to me</button>
  <button class="btn" data-act="pg" data-d="1" aria-label="Next page">▶</button></div><p class="pgn">Page ${pg+1} of ${n}</p></div>`;
  say(p.t);return}
 const [q,a,...x]=b.ask;
 app.innerHTML=`<div class="page"><h2>Think about it</h2><p class="sq">${esc(q)}</p>
  <div class="opts c1">${shuffle([a,...x]).map((o,j)=>`<button class="opt word sm" style="background:${COLORS[j]}" data-act="bkans" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div></div>`;
 say(q);
}
function bookAnswer(t){
 const b=game.book,k=K();
 if(t.dataset.v!==b.ask[1]){t.classList.add('no');say('Hmm, think about the story. Try again!');return}
 k.stars++;save();chrome('The End',true,true);confetti();
 app.innerHTML=`<div class="win"><h2>The End!</h2><div class="big">${artHTML(b.pages[b.pages.length-1].art.slice(0,2))}</div>
 <p>Great thinking! You earned a star.</p><button class="go" data-act="story">More stories</button><button class="go alt" data-act="home">Play a game</button></div>`;
 say('Yes! Great thinking! You earned a star.');
}

/* ---------- grown-ups ---------- */
function gateScreen(){
 view='gate';chrome('Grown-ups',true,false);
 const a=6+(Math.random()*4|0),b=6+(Math.random()*4|0);gateAns=a*b;
 const opts=shuffle([...new Set([gateAns,gateAns+a,gateAns-b,gateAns+1])]);
 app.innerHTML=`<div class="panel"><h2>Grown-ups only</h2><p>Answer to open settings.</p>
 <p style="font-size:34px;color:var(--ink);margin-top:14px">${a} × ${b} = ?</p>
 <div class="gate">${opts.map(o=>`<button data-act="gateans" data-v="${o}">${o}</button>`).join('')}</div></div>`;
}
function parentScreen(msg){
 view='parent';chrome('Grown-ups',true,false);
 const gopt=k=>Object.entries(GRADES).map(([v,t])=>`<option value="${v}" ${v===k.grade?'selected':''}>${t}</option>`).join('');
 const uopt=k=>Object.entries(GUIDE).map(([v,g])=>`<option value="${v}" ${v===k.guide?'selected':''}>${g.name}</option>`).join('');
 app.innerHTML=`<div class="panel"><h2>Settings</h2><p>Saved on this device only.</p>
 ${S.kids.map((k,i)=>`<h3>${esc(k.name)}</h3>
  <div class="fld"><div><label for="n${i}">Name</label><input id="n${i}" value="${esc(k.name)}" maxlength="20"></div>
  <div><label for="g${i}">Grade</label><select id="g${i}">${gopt(k)}</select></div>
  <div><label for="u${i}">Guide and world</label><select id="u${i}">${uopt(k)}</select></div>
  <div><label>Progress</label><p style="margin:10px 0 0">${k.stars} stars, ${k.plush.length} friends, ${k.tickets} stories saved</p></div></div>
  <label>Game levels (they also move up and down on their own)</label>
  <div class="levels">${gamesFor(k).map(g=>`<div class="step"><span>${GAMES[g].name}</span><span style="display:flex;gap:6px;align-items:center"><button data-act="plv" data-id="${k.id}" data-g="${g}" data-d="-1" aria-label="Lower">−</button><b>${skill(k,g).lvl}</b><button data-act="plv" data-id="${k.id}" data-g="${g}" data-d="1" aria-label="Higher">+</button></span></div>`).join('')}</div>
  <div class="row"><button class="btn" data-act="gift" data-id="${k.id}">Give a bonus story</button><button class="btn warn" data-act="reset" data-id="${k.id}">Reset progress</button>${S.kids.length>1?`<button class="btn warn" data-act="del" data-id="${k.id}">Remove child</button>`:''}</div>`).join('')}
 ${S.kids.length<8?'<div class="row" style="margin-top:18px"><button class="btn" data-act="addkid">+ Add a child</button></div>':''}
 <p class="note">Changing a grade restarts that child's game levels at the new grade's challenge level. Games for grades 3 to 6 arrive in upcoming updates.</p>
 <h3>Voice</h3><p>Teacher is the recorded voice. Anything she hasn't recorded is read by the Chromebook voice below.</p>
 <div class="fld"><div><label for="vm">Who reads</label><select id="vm"><option value="" ${S.voiceMode!=='device'?'selected':''}>Teacher (recorded)</option><option value="device" ${S.voiceMode==='device'?'selected':''}>Chromebook voice only</option></select></div></div>
 <div class="fld"><div><label for="vv">Chromebook voice</label><select id="vv"><option value="">Automatic (cutest available)</option>${VOICES.map(v=>`<option value="${esc(v.name)}" ${v.name===S.voice?'selected':''}>${esc(v.name)}</option>`).join('')}</select></div>
 <div><label for="vp">Cuteness (pitch)</label><input id="vp" type="range" min="1" max="2" step="0.05" value="${S.pitch||1.45}"><label for="vr">Speed</label><input id="vr" type="range" min="0.7" max="1.2" step="0.05" value="${S.rate||.95}"></div></div>
 <div class="row"><button class="btn" data-act="vtest">Test the voice</button></div>
 <h3>Full screen</h3><p>Full screen hides the browser bars so the buttons are bigger and easier to tap. The corner button turns it on and off.</p>
 <div class="fld"><div><label for="af">Start full screen</label><select id="af"><option value="" ${S.autoFs!==false?'selected':''}>Yes, at the first tap</option><option value="off" ${S.autoFs===false?'selected':''}>No, only with the button</option></select></div></div>
 <h3>Stories per day</h3><p>How many earned stories can be read each day. Kids keep earning more by finishing games.</p>
 <div class="step"><button data-act="lim" data-d="-1" aria-label="Fewer">−</button><b id="lim">${S.storyLimit}</b><button data-act="lim" data-d="1" aria-label="More">+</button></div>
 <div class="row" style="margin-top:22px"><button class="btn main" data-act="saveset">Save and exit</button></div>
 <p class="note" id="msg">${esc(msg||'')}</p>
 </div>`;
}
function readForm(){const af=$('#af');if(af)S.autoFs=af.value!=='off';const vv=$('#vv');if(vv){S.voiceMode=$('#vm').value;S.voice=vv.value;S.pitch=+$('#vp').value;S.rate=+$('#vr').value}S.kids.forEach((k,i)=>{const n=$('#n'+i);if(!n)return;k.name=(n.value.trim()||k.name).slice(0,20);const g=$('#g'+i).value;if(g!==k.grade){k.grade=g;k.skills={}}k.guide=$('#u'+i).value})}

/* ---------- events ---------- */
let resetArm=null;
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-act]');if(!t)return;
 const act=t.dataset.act;
 if(act==='kid'){kid=t.dataset.id;homeScreen();say(hiSay)}
 else if(act==='play')startGame(t.dataset.g);
 else if(act==='hear')say(game.q.say);
 else if(act==='ans')answer(t);
 else if(act==='w'){t.classList.add('on');setTimeout(()=>t.classList.remove('on'),600);say(t.textContent.replace(/[^A-Za-z']/g,''))}
 else if(act==='cnt'){if(!t.classList.contains('done')){game.count++;t.dataset.n=game.count;t.classList.add('done');say(String(game.count))}}
 else if(act==='mic')listen(t);
 else if(act==='hearword')say(game.q.word);
 else if(act==='tile')tapTile(+t.dataset.i);
 else if(act==='mzd')mazeMove(t.dataset.d);
 else if(act==='jmore')jigMore();
 else if(act==='mz')mazeTap(+t.dataset.i);
 else if(act==='untile'){if(!game.lock){game.typed.pop();spellScreen()}}
 else if(act==='saidit'){if(!game.lock){game.wrong=Math.max(game.wrong,1);right()}}
 else if(act==='shelf')shelfScreen(t.dataset.new);
 else if(act==='story')storyTap();
 else if(act==='book')openBook(t.dataset.id);
 else if(act==='pg'){game.pg=Math.max(0,game.pg+ +t.dataset.d);pageScreen()}
 else if(act==='readpg')say(game.book.pages[game.pg].t);
 else if(act==='bkans')bookAnswer(t);
 else if(act==='home')homeScreen();
 else if(act==='hug')say(`${P[t.dataset.id].name} says hi!`);
 else if(act==='mystery')say('Who could this be? Play a game to find out!');
 else if(act==='gate')gateScreen();
 else if(act==='gateans'){+t.dataset.v===gateAns?parentScreen():gateScreen()}
 else if(act==='lim'){S.storyLimit=Math.max(0,Math.min(9,S.storyLimit+ +t.dataset.d));$('#lim').textContent=S.storyLimit;save()}
 else if(act==='plv'){readForm();const k=S.kids.find(k=>k.id===t.dataset.id),sk=skill(k,t.dataset.g);sk.lvl=Math.max(1,Math.min(GAMES[t.dataset.g].max,sk.lvl+ +t.dataset.d));sk.run=0;save();parentScreen()}
 else if(act==='gift'){readForm();S.kids.find(k=>k.id===t.dataset.id).tickets++;save();parentScreen('Bonus story added.')}
 else if(act==='reset'){
  readForm();
  if(resetArm!==t.dataset.id){resetArm=t.dataset.id;save();parentScreen();const b=app.querySelector(`[data-act=reset][data-id=${t.dataset.id}]`);b.textContent='Tap again to erase stars, friends, stories and levels';return}
  const k=S.kids.find(k=>k.id===t.dataset.id);Object.assign(k,{stars:0,plush:[],tickets:0,skills:{},books:[],sRead:0,jig:null,jigSeen:[]});resetArm=null;save();parentScreen(`${k.name}'s progress was reset.`);
 }
 else if(act==='saveset'){readForm();save();pickScreen()}
 else if(act==='vtest'){readForm();save();say('Hi friend! Can you find the letter B? Yay, you did it, superstar!')}
 else if(act==='addkid'){readForm();S.kids.push(newKid('New learner','K','biscuit'));save();parentScreen('Added. Set their name, grade and guide above.')}
 else if(act==='del'){readForm();
  if(resetArm!=='del'+t.dataset.id){resetArm='del'+t.dataset.id;parentScreen();app.querySelector(`[data-act=del][data-id=${t.dataset.id}]`).textContent='Tap again to remove';return}
  S.kids=S.kids.filter(k=>k.id!==t.dataset.id);resetArm=null;save();parentScreen('Child removed.')}
 if(act!=='reset'&&act!=='del')resetArm=null;
});
/* ---------- full screen ---------- */
const FS_ON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 FS_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsCan=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
let fsTried=false;
function fsEnter(){const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;if(!f)return;try{const r=f.call(d,{navigationUI:'hide'});if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function fsExit(){const f=document.exitFullscreen||document.webkitExitFullscreen;if(f)try{const r=f.call(document);if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function fsPaint(){const on=!!fsEl(),b=$('#fs');document.body.classList.toggle('fs',on);b.innerHTML=on?FS_OFF:FS_ON;b.setAttribute('aria-label',on?'Leave full screen':'Full screen');b.title=b.getAttribute('aria-label')}
if(!fsCan)$('#fs').classList.add('hide');
fsPaint();
document.addEventListener('fullscreenchange',fsPaint);document.addEventListener('webkitfullscreenchange',fsPaint);
$('#fs').addEventListener('click',()=>{fsTried=true;fsEl()?fsExit():fsEnter()});
/* grown-ups can turn on "full screen at the first tap": once per app open, so the exit button still works */
document.addEventListener('click',e=>{if(fsTried||!fsCan||S.autoFs===false||fsEl()||e.target.closest('#fs'))return;fsTried=true;fsEnter()},true);

$('#back').addEventListener('click',()=>{
 hush()
 if(rec){try{rec.abort()}catch(e){}rec=null}
 if(view==='book')storyTap();
 else if(['play','win','shelf','books'].includes(view))homeScreen();
 else pickScreen();
});

/* offline install support (works once hosted; ignored in previews) */
try{if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}

pickScreen();
}
