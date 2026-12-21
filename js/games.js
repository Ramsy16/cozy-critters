/* Cozy Critters learning content and question makers.
   Each game's gen(level) returns one question:
   {key, say, head, vis, opts:[{v,h}], ans, ocls, cols, good, reveal} */

const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const rnd=(a,b)=>a+(Math.random()*(b-a+1)|0);
const tapWords=t=>t.split(' ').map(w=>`<span class="w" data-act="w">${w}</span>`).join(' ');
const txt=a=>a.map(x=>({v:String(x),h:String(x)}));
function numOpts(ans,k=3){
 const s=new Set([ans]);
 for(const d of shuffle([1,-1,2,-2,3,10,-10])){if(s.size>=k)break;if(ans+d>=0)s.add(ans+d)}
 return txt(shuffle([...s]));
}
const plural=w=>w==='fish'?'fish':w+'s';
const group=(w,n,cls='mini')=>`<span class="grp">${Array.from({length:n},()=>`<i class="${cls}">${pic(w)}</i>`).join('')}</span>`;

/* ---------- reading (older child) ---------- */
const WL={1:['cat','dog','pig','fox','sun','hat','cup','bus','bed','box'],2:['frog','fish','star','tree','cake','moon','ball'],3:['bunny','lion','bear','apple','owl','egg','car'],4:['penguin','elephant','unicorn']};
const DIS={cat:['cot','cap','bat'],dog:['dig','dot','log'],pig:['big','pin','peg'],fox:['box','fix','fog'],sun:['sum','run','son'],hat:['hot','hit','bat'],cup:['cap','cub','pup'],bus:['bun','bud','buzz'],bed:['bad','bid','red'],box:['bog','bop','fox'],
 frog:['from','flag','fog'],fish:['dish','fist','wish'],star:['stir','scar','stay'],tree:['three','free','trap'],cake:['lake','cape','coke'],moon:['moan','noon','mood'],ball:['bell','bill','tall'],
 bunny:['funny','bunk','sunny'],lion:['line','loin','lime'],bear:['pear','beer','bean'],apple:['ample','apply','maple'],owl:['own','bowl','howl'],egg:['leg','beg','edge'],car:['cat','jar','cart'],
 penguin:['pending','penny','pumpkin'],elephant:['element','elegant','eleven'],unicorn:['uniform','popcorn','unicycle']};
function genWord(l){
 const pool=Math.random()<.25&&l>1?WL[l-1]:WL[l];const w=pick(pool);
 return {key:w,say:'Tap the word that matches the picture.',head:'Which word is this?',vis:`<div class="pic">${pic(w)}</div>`,
  opts:txt(shuffle([w,...shuffle(DIS[w]).slice(0,l===1?2:3)])),ans:w,ocls:'word',good:`Yes! ${w}!`};
}

const PH={
 1:[['cat','cot','cut'],['pin','pen','pan'],['bug','bag','big'],['hop','hip','hug'],['red','rod','rid'],['sit','sat','set'],['mud','mad','mid'],['log','leg','lag']],
 2:[['ship','chip','sip'],['chin','shin','thin'],['shop','chop','top'],['bath','bash','bat'],['wish','with','wit'],['duck','dusk','dug'],['much','mush','mud'],['shed','sled','fed']],
 3:[['frog','fog','flog'],['stop','top','spot'],['clap','cap','lap'],['drip','dip','rip'],['swim','slim','skim'],['crab','cab','grab'],['plum','plus','pump'],['snack','stack','sack']],
 4:[['cape','cap','cope'],['kite','kit','cute'],['hope','hop','hoop'],['cube','cub','cab'],['tape','tap','type'],['bike','bake','bite'],['rope','robe','rose']],
 5:[['rain','ran','run'],['boat','bat','beat'],['seed','sad','sod'],['coin','cone','corn'],['light','lit','late'],['book','boot','bake'],['play','plan','pray']]
};
const GAP={cat:'a',dog:'o',pig:'i',fox:'o',sun:'u',hat:'a',cup:'u',bus:'u',bed:'e',box:'o'};
function genPhon(l){
 if(l<=2&&Math.random()<.4){
  const w=pick(Object.keys(GAP)),v=GAP[w];
  return {key:'gap'+w,say:`What letter is missing? ${w}.`,head:`What's missing? <b class="hi">${w.replace(v,'_')}</b>`,vis:`<div class="pic sm">${pic(w)}</div>`,
   opts:txt(shuffle([v,...shuffle('aeiou'.replace(v,'').split('')).slice(0,2)])),ans:v,ocls:'word',good:`Yes! ${w}!`};
 }
 const set=pick(PH[l]),t=set[0];
 return {key:t,say:`Tap the word you hear. ${t}. ${t}.`,head:'Tap the word you hear',opts:txt(shuffle(set)),ans:t,ocls:'word',good:`Yes! ${t}!`};
}

const SW={1:['the','a','and','is','I','see','can','go','to','we','you','it','in','my','up','me'],
 2:['he','she','was','are','said','have','they','this','what','all','on','no','come','look','here','like'],
 3:['there','where','then','when','from','could','some','them','were','again','every','know','once','thank','just','going'],
 4:['because','very','before','which','many','always','around','found','their','these','those','does','both','write','would','been']};
function genSight(l){
 const t=pick(SW[l]);
 return {key:t,say:`Tap the word: ${t}.`,head:'Tap the word you hear',opts:txt(shuffle([t,...shuffle(SW[l].filter(x=>x!==t)).slice(0,3)])),ans:t,ocls:'word',cols:2,good:`Yes! ${t}!`};
}

const RA={
 1:[['Can a cat run?','yes'],['Can a pig fly?','no'],['Is the sun hot?','yes'],['Is ice hot?','no'],['Can a fish swim?','yes'],['Can a hat sing?','no'],['Do cows say moo?','yes'],['Is a bus small?','no'],['Can you eat a cake?','yes'],['Can a bed run?','no'],['Is a frog green?','yes'],['Do dogs have ten legs?','no'],['Is the sky up?','yes'],['Can a box jump?','no']].map(([q,a])=>({q,a,o:['yes','no']})),
 2:[['Sam has a red hat. What color is the hat?','red','blue','green'],['The dog sat on a mat. Where did the dog sit?','on a mat','in a box','on a bus'],['Max has six fish. How many fish does Max have?','six','two','ten'],['Pam can hop and run. What can Pam do?','hop and run','swim and fly','sit and nap'],['The cat is in the box. Where is the cat?','in the box','on the bed','in the tree'],['Ted got wet in the rain. Why is Ted wet?','the rain','the sun','a cake'],['A big pig ate a cake. Who ate the cake?','a pig','a cat','a frog'],['The sun is up. It is day. Is it day or night?','day','night','both'],['Kim has a cup of milk. What is in the cup?','milk','mud','a fish']].map(([q,a,...x])=>({q,a,o:[a,...x]})),
 3:[['Pip the pup dug a hole. He hid his bone in it. What did Pip hide?','his bone','his ball','his hat'],['Lily put on her coat and boots. It was snowing. What was the weather?','snowy','sunny','windy'],['The frog sat on a log. Then it jumped into the pond. Where did the frog go?','into the pond','up a tree','under the bed'],['Ben has three red apples and one green apple. How many apples in all?','four','three','one'],['Mom baked a cake with six candles for my birthday. How old am I?','six','five','seven'],['The owl sleeps all day. At night it wakes up to hunt. When is the owl awake?','at night','in the morning','at lunch'],['Zoe planted a seed. She gave it water and sun. What will the seed grow into?','a plant','a rock','a fish'],['The bus was full, so Tom walked to school. How did Tom get to school?','he walked','he took the bus','he flew']].map(([q,a,...x])=>({q,a,o:[a,...x]}))
};
function genRead(l){
 const it=pick(RA[l]);
 return {key:it.q,say:'Read it, then tap the answer. Tap any word to hear it.',head:'Read it, then tap the answer',vis:`<p class="sent">${tapWords(it.q)}</p>`,
  opts:txt(l===1?it.o:shuffle(it.o)),ans:it.a,ocls:'word sm',good:'Yes! Great reading!'};
}

const SAYW={1:['cat','sun','hat','dog','pig','bed','cup','map','red','big','run','ten'],2:['ship','fish','frog','star','stop','chin','duck','clap','swim','shop'],3:['the','said','come','have','what','they','look','here','where','there'],4:['rain','boat','kite','cake','tree','play','light','book','snake','queen']};
function genSay(l){const w=pick(SAYW[l]);return {key:w,kind:'say',word:w,say:'Read this word out loud. Tap the microphone, then say it.',good:`Yes! ${w}!`}}

/* ---------- math (older child) ---------- */
const THINGS=['apple','star','fish','ball','cake','sun'];
function genMath(l){
 if(l===1){const n=rnd(3,10),w=pick(THINGS);
  return {key:'c'+n+w,say:`How many ${plural(w)}? Tap each one to count.`,head:`How many ${plural(w)}?`,vis:`<div class="objs">${Array.from({length:n},()=>`<button class="obj" data-act="cnt">${pic(w)}</button>`).join('')}</div>`,opts:numOpts(n),ans:String(n),good:`Yes! ${n}!`}}
 if(l===2){const a=rnd(1,5),b=rnd(1,Math.min(4,10-a)),w=pick(THINGS);
  return {key:`${a}+${b}`,say:`${a} ${a===1?w:plural(w)} plus ${b} more. How many in all?`,head:`${a} + ${b} = ?`,vis:`<div class="sum">${group(w,a)}<b>+</b>${group(w,b)}</div>`,opts:numOpts(a+b),ans:String(a+b),good:`Yes! ${a+b}!`}}
 let a,b,op,ans;
 if(l===3||l===4){const m=l===3?10:20;op=pick(['+','-']);
  if(op==='+'){a=rnd(1,m-1);b=rnd(1,m-a);ans=a+b}else{a=rnd(2,m);b=rnd(1,a);ans=a-b}}
 else if(l===5){const c=rnd(6,20);a=rnd(1,c-1);ans=c-a;
  return {key:`${a}+?=${c}`,say:`${a} plus what makes ${c}?`,head:`${a} + <span class="q">?</span> = ${c}`,opts:numOpts(ans),ans:String(ans),good:`Yes! ${a} plus ${ans} is ${c}!`}}
 else if(l===6){const n=rnd(11,99),t=n/10|0,o=n%10;
  const opts=[...new Set([n,o*10+t,n+10,n-10,n+1,n-1].filter(x=>x>0&&x<100))].slice(0,3);
  return {key:'pv'+n,say:'Each tall bar is ten. Each little block is one. What number is this?',head:'What number is this?',
   vis:`<div class="pv">${'<i class="rod"></i>'.repeat(t)}<span class="ones">${'<i class="cube"></i>'.repeat(o)}</span></div>`,opts:txt(shuffle(opts)),ans:String(n),good:`Yes! ${t} tens and ${o} ones is ${n}!`}}
 else if(l===7){op=pick(['+','-']);
  if(op==='+'){const t1=rnd(1,7),t2=rnd(1,8-t1),o1=rnd(0,8),o2=rnd(0,9-o1);a=t1*10+o1;b=t2*10+o2;ans=a+b}
  else{const t1=rnd(3,9),t2=rnd(1,t1-1),o1=rnd(1,9),o2=rnd(0,o1);a=t1*10+o1;b=t2*10+o2;ans=a-b}}
 else{op=pick(['+','-']);
  if(op==='+'){const o1=rnd(3,9),o2=rnd(10-o1,9);a=rnd(1,5)*10+o1;b=rnd(1,3)*10+o2;ans=a+b}
  else{const o1=rnd(0,7),o2=rnd(o1+1,9);a=rnd(4,9)*10+o1;b=rnd(1,3)*10+o2;ans=a-b}}
 const word=op==='+'?'plus':'minus';
 return {key:a+op+b,say:`What is ${a} ${word} ${b}?`,head:`${a} ${op==='+'?'+':'−'} ${b} = ?`,opts:numOpts(ans,l>=6?4:3),ans:String(ans),good:`Yes! ${ans}!`};
}

function genPat(l){
 if(l<=3){
  const tpl=l===1?'AB':l===2?pick(['AAB','ABB']):'ABC';
  const n=new Set(tpl).size;const ss=shuffle(Object.keys(SHP).slice(0,5)),cs=shuffle(Object.keys(COL));
  const U=Array.from({length:n},(_,i)=>l===1?['circle',cs[i]]:[ss[i],cs[i]]);
  if(n<3)U.push(l===1?['circle',cs[3]]:[ss[3],cs[3]]);
  const total=tpl.length*2+1,seq=Array.from({length:total},(_,i)=>tpl.charCodeAt(i%tpl.length)-65);
  const ans=seq.pop();
  return {key:tpl+U.join(),say:'What comes next?',head:'What comes next?',ocls:'card',
   vis:`<div class="seq">${seq.map(i=>`<i>${shape(...U[i])}</i>`).join('')}<i class="q">?</i></div>`,
   opts:shuffle(U.map((u,i)=>({v:String(i),h:shape(...u)}))),ans:String(ans),good:'Yes! You found the pattern!'};
 }
 let step,s;
 if(l===4){step=2;s=rnd(1,6)*2}else if(l===5){step=pick([5,10]);s=step*rnd(1,4)}else{step=pick([3,4,-1,-2]);s=step>0?rnd(1,10):rnd(12,20)}
 const seq=[0,1,2,3].map(i=>s+i*step),ans=s+4*step;
 return {key:'n'+seq,say:'What number comes next?',head:'What number comes next?',vis:`<div class="seq num">${seq.map(n=>`<i>${n}</i>`).join('')}<i class="q">?</i></div>`,
  opts:numOpts(ans),ans:String(ans),good:`Yes! ${ans}!`};
}

/* ---------- younger child ---------- */
const ABC='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const FIRST=['sun','hat','cup','bus','bed','box','fish','tree','cake','moon','car','ball','apple','egg','cat','dog','pig','fox','owl','frog','bear','lion'];
function genLet(l){
 const t=pick(ABC),others=k=>shuffle(ABC.filter(x=>x!==t)).slice(0,k);
 if(l===1)return {key:t,say:`Find the letter ${t}.`,head:`Find the letter <b class="hi">${t}</b>`,opts:txt(shuffle([t,...others(2)])),ans:t,good:`Yes! That's ${t}!`};
 if(l<=3)return {key:t,say:`Find the letter ${t}.`,head:'Find the letter',opts:txt(shuffle([t,...others(l===2?2:3)])),ans:t,cols:l===3?4:3,good:`Yes! That's ${t}!`};
 if(l<=5){const o=shuffle([t,...others(2)]).map(x=>({v:x,h:x.toLowerCase()}));
  return l===4?{key:t,say:`Find the little letter ${t}.`,head:'Find the little letter',opts:o,ans:t,good:`Yes! Little ${t}!`}
   :{key:t,say:`Which little letter goes with big ${t}?`,head:`Find the little letter for <b class="hi">${t}</b>`,opts:o,ans:t,good:`Yes! Big ${t}, little ${t}!`}}
 const w=pick(FIRST),f=w[0].toUpperCase();
 return {key:w,say:`${w}. What letter does ${w} start with?`,head:'What letter does it start with?',vis:`<div class="pic sm">${pic(w)}</div>`,
  opts:txt(shuffle([f,...shuffle(ABC.filter(x=>x!==f)).slice(0,2)])),ans:f,good:`Yes! ${w} starts with ${f}!`};
}

function genCnt(l){
 if(l<=3){const n=rnd(1,[3,5,10][l-1]),w=pick(THINGS);
  const o=new Set([n]);while(o.size<3){const x=rnd(1,Math.max(4,[3,5,10][l-1]));o.add(x)}
  return {key:n+w,say:`How many ${plural(w)}? Tap each one to count.`,head:'How many?',vis:`<div class="objs">${Array.from({length:n},()=>`<button class="obj" data-act="cnt">${pic(w)}</button>`).join('')}</div>`,
   opts:txt(shuffle([...o])),ans:String(n),good:`Yes! ${n}!`}}
 if(l===4){let a=rnd(1,6),b=rnd(1,6);while(a===b)b=rnd(1,6);const w=pick(THINGS);
  return {key:a+'v'+b,say:'Which side has more?',head:'Which has more?',ocls:'card',opts:[{v:'a',h:group(w,a)},{v:'b',h:group(w,b)}],ans:a>b?'a':'b',good:'Yes! That side has more!'}}
 const t=rnd(0,10),o=new Set([t]);while(o.size<4)o.add(rnd(0,10));
 return {key:'n'+t,say:`Tap the number ${t}.`,head:'Find the number',opts:txt(shuffle([...o])),ans:String(t),cols:4,good:`Yes! ${t}!`};
}

function genShp(l){
 const basicC=['red','blue','yellow','green'],allC=Object.keys(COL),basicS=['circle','square','triangle'],allS=Object.keys(SHP);
 if(l===1||l===3){const cs=shuffle(l===1?basicC:allC).slice(0,l===1?3:4),t=cs[0];
  return {key:t,say:`Tap the ${t} one.`,head:'Tap the color you hear',ocls:'card',cols:cs.length,opts:shuffle(cs).map(c=>({v:c,h:shape('circle',c)})),ans:t,good:`Yes! ${t}!`}}
 if(l===2||l===4){const ss=shuffle(l===2?basicS:allS).slice(0,l===2?3:4),t=ss[0],c=pick(allC);
  return {key:t,say:`Tap the ${t}.`,head:'Tap the shape you hear',ocls:'card',cols:ss.length,opts:shuffle(ss).map(s=>({v:s,h:shape(s,l===2?c:pick(allC))})),ans:t,good:`Yes! A ${t}!`}}
 const s=pick(allS),c=pick(allC),s2=pick(allS.filter(x=>x!==s)),c2=pick(allC.filter(x=>x!==c));
 const items=[[s,c],[s,c2],[s2,c],[s2,c2]];
 return {key:s+c,say:`Tap the ${c} ${s}.`,head:'Listen and tap',ocls:'card',cols:4,opts:shuffle(items).map(([a,b])=>({v:a+'-'+b,h:shape(a,b)})),ans:s+'-'+c,good:`Yes! The ${c} ${s}!`};
}

/* ---------- Wave 1 part A ---------- */
/* Spell It: hear a word, tap letter tiles */
const SPELL={1:['cat','dog','pig','fox','sun','hat','cup','bus','bed','box'],2:['map','sit','hen','mop','bug','jet','fan','lip','pot','rug','web','zip'],3:['ship','fish','chin','bath','duck','shop','much','with','that','chop'],4:['frog','stop','clap','swim','crab','drum','flag','snack','spin','plum'],5:['cake','kite','bone','cube','rope','bike','game','home','snake','smile'],6:['rain','boat','seed','play','feet','coat','tree','moon','light','train']};
function genSpell(l){
 const w=pick(SPELL[l]),extra=shuffle('abcdefghijklmnoprstuw'.split('').filter(c=>!w.includes(c))).slice(0,l<3?2:3);
 return {key:w,kind:'spell',word:w,tiles:shuffle([...w.split(''),...extra]),pic:(P[w]||ICONS[w])?pic(w):'',say:`Spell ${w}. ${w}.`};
}

/* Science Lab / Little Explorers */
const SCI={
 1:[['Which one lives in the water?','fish','cat','bus'],['Which one can fly?','owl','pig','car'],['Which one do we see at night?','moon','sun','apple'],['Which one grows from a seed?','tree','ball','car'],['Which one hops?','frog','fish','egg'],['Which one lives where it is icy and cold?','penguin','lion','pig'],['Which baby comes out of an egg?','owl','dog','cat'],['Which one floats on water?','boat','spoon','car'],['Which one makes honey?','bee','dog','fish'],['Which one has a long trunk?','elephant','lion','fox'],['Which one is hot?','sun','moon','egg'],['Which one is a bug?','bee','bear','bus']],
 2:[['What makes a ball move?','a push','a nap','a song'],['What warms the ground?','the sun','the moon','a star'],['What do plants need to grow?','water and sun','toys','cake'],['What do animals need to live?','food and water','a car','a hat'],['It is raining. What should you wear?','a raincoat','a swimsuit','sunglasses'],['A harder push makes a ball go...','faster','slower','purple'],['Which one is a living thing?','a tree','a car','a ball'],['Where would a fish live?','a pond','a desert','a tree'],['What keeps you cooler on a sunny day?','shade','a blanket','hot cocoa'],['Why do we check the weather report?','to get ready for storms','to bake a cake','to find our shoes'],['Which way does a pull move things?','toward you','away from you','up to the sky'],['Where do squirrels keep food for winter?','in a hiding spot','in the ocean','in the sun']],
 3:[['What makes sound?','vibrations','colors','shadows'],['We see things when ___ shines on them.','light','sound','wind'],['Which plant part drinks water from the soil?','roots','flowers','leaves'],['Which plant part makes seeds?','the flower','the root','the stem'],['Why do baby birds cheep?','to ask for food','to fall asleep','to swim'],['When does the sun set?','in the evening','in the morning','at lunch'],['Which season has the most daylight?','summer','winter','fall'],['Does the moon look the same every night?','no, it changes shape','yes, always','only on Tuesdays'],['Why does a cactus have spines?','to stay safe from animals','to swim','to sing'],['A baby animal looks most like...','its parents','a rock','a car'],['What happens when you block light?','a shadow forms','it gets louder','it rains'],['Where does the sun rise?','in the east','in the west','under the sea']],
 4:[['Ice melts when it gets...','warm','cold','dark'],['Water that freezes turns into...','ice','steam','sand'],['Which is best for a rain jacket?','waterproof plastic','paper','a cotton towel'],['How do bees help flowers?','they carry pollen','they eat petals','they dig holes'],['How can seeds travel?','stuck to animal fur','by email','on a school bus'],['Water slowly wearing away land is called...','erosion','freezing','melting'],['Which change happens fast?','an earthquake','a canyon forming','a mountain growing'],['Plants use sunlight to...','make food','sleep','swim'],['Which habitat is hot and dry?','a desert','the ocean','a rainforest'],['Can melted chocolate turn solid again?','yes, when it cools','no, never','only if you sing'],['Which habitat has the most kinds of living things?','a rainforest','a parking lot','a sandbox'],['What can stop a hill from washing away?','plants and their roots','more rain','a bigger hill']],
 5:[['A magnet sticks to...','a paper clip','a wooden spoon','a plastic cup'],['Two north poles of magnets will...','push apart','pull together','melt'],['What is a frog before it grows legs?','a tadpole','a caterpillar','a chick'],['A butterfly starts its life as...','an egg','a cocoon','a flower'],['Fossils teach us about...','living things from long ago','tomorrow\'s weather','music'],['Balanced forces make a still object...','stay still','speed up','disappear'],['Which storm brings strong winds and floods to Louisiana?','a hurricane','an avalanche','a volcano'],['Climate means...','the usual weather over many years','today\'s temperature','one rainy day'],['Animals with fur, that feed babies milk, are...','mammals','reptiles','insects'],['Why do some animals in a group look different?','traits vary','they are wearing costumes','the sun changes them'],['How can people stay safe in a flood?','move to higher ground','swim in the street','hide in the basement'],['What helps a pelican catch fish?','its pouch beak','its tiny feet','its feathers color']]
};
function genSci(l){
 const [q,a,...x]=pick(SCI[l]);const opts=shuffle([a,...x]);
 const picOpts=l===1;
 return {key:q,say:q+(l<=2?' '+opts.join(', or ')+'?':''),head:q,ocls:picOpts?'card':'word sm',
  opts:opts.map(o=>({v:o,h:picOpts?pic(o):o})),ans:a,good:pick([`Yes! ${l===1?'The '+a:a}!`,'You are a great scientist!','Correct, explorer!'])};
}

/* Rhyme Time */
const RHYME=[['cat','hat'],['fox','box'],['star','car'],['dog','frog'],['cake','snake'],['moon','spoon'],['tree','bee'],['bear','pear']].filter(r=>(P[r[0]]||ICONS[r[0]])&&(P[r[1]]||ICONS[r[1]]));
const RHW=[['sing','ring','sun','sat'],['fun','run','fan','fox'],['cap','map','cup','cot'],['bed','red','bad','bud'],['pig','wig','peg','pin'],['hop','top','hip','hug'],['light','night','lift','lot'],['cake','lake','cook','kick'],['bug','rug','bag','big'],['hen','ten','hat','him']];
function genRhy(l){
 if(l<=2){const [a,b]=pick(RHYME);const others=shuffle([...Object.keys(ICONS),...['cat','dog','pig','fox','owl','lion','bear']].filter(w=>!RHYME.some(r=>r.includes(w)&&r.includes(a))&&w!==a&&w!==b)).slice(0,l===1?2:3);
  return {key:a,say:`Which one rhymes with ${a}?`,head:`What rhymes with <b class="hi">${a}</b>?`,vis:`<div class="pic sm">${pic(a)}</div>`,ocls:'card',cols:l===1?3:4,
   opts:shuffle([b,...others]).map(o=>({v:o,h:pic(o)})),ans:b,good:`Yes! ${a}, ${b}!`}}
 const [a,b,...x]=pick(RHW);
 return {key:a,say:`Which word rhymes with ${a}?`,head:`What rhymes with <b class="hi">${a}</b>?`,ocls:'word',opts:txt(shuffle([b,...x])),ans:b,good:`Yes! ${a}, ${b}!`};
}

/* Make Ten */
function genTen(l){
 if(l<=2){const size=l===1?5:10,n=rnd(1,size-1),ans=size-n;
  return {key:`f${size}-${n}`,say:`How many more dots make ${size}?`,head:`How many more make <b class="hi">${size}</b>?`,vis:tenFrame(n,size),opts:numOpts(ans),ans:String(ans),good:`Yes! ${n} and ${ans} make ${size}!`}}
 const T=l===3?10:l===4?20:100,n=l===5?rnd(1,9)*10:rnd(1,T-1),ans=T-n;
 return {key:`t${T}-${n}`,say:`${n} plus what makes ${T}?`,head:`${n} + <span class="q">?</span> = ${T}`,opts:numOpts(ans,l>=4?4:3),ans:String(ans),good:`Yes! ${n} and ${ans} make ${T}!`};
}

/* Coin Shop */
const CN=Object.keys(COINS);
function genCoin(l){
 if(l===1){const t=pick(CN);return {key:'n'+t,say:`Which one is a ${t}?`,head:`Find the <b class="hi">${t}</b>`,ocls:'card',cols:4,opts:shuffle(CN).map(c=>({v:c,h:coin(c)})),ans:t,good:`Yes! That's a ${t}!`}}
 if(l===2){const t=pick(CN),v=COINS[t].v;return {key:'v'+t,say:`How much is a ${t} worth?`,head:`How much is a <b class="hi">${t}</b>?`,vis:`<div class="coins">${coin(t,false)}</div>`,opts:txt(shuffle(CN.map(c=>COINS[c].v+'¢'))),ans:v+'¢',cols:4,good:`Yes! A ${t} is ${v} cents!`}}
 let set;
 if(l===3){const t=pick(['penny','nickel','dime']),n=rnd(2,5);set=Array(n).fill(t)}
 else{const max=l===4?50:100;do{set=Array.from({length:rnd(2,l===4?4:6)},()=>pick(CN))}while(set.reduce((a,c)=>a+COINS[c].v,0)>max)}
 set.sort((a,b)=>COINS[b].v-COINS[a].v);
 const tot=set.reduce((a,c)=>a+COINS[c].v,0);
 const o=new Set([tot]);for(const d of shuffle([1,5,10,-1,-5,-10,25]))if(o.size<3&&tot+d>0)o.add(tot+d);
 return {key:'s'+set.join(),say:'How much money is this? Count it up!',head:'How much money?',vis:`<div class="coins">${set.map(c=>coin(c,l<5)).join('')}</div>`,opts:shuffle([...o]).map(v=>({v:v+'¢',h:v+'¢'})),ans:tot+'¢',good:`Yes! ${tot} cents!`};
}

/* ---------- Wave 1 part B ---------- */
/* Clock Shop */
const tstr=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
function genClock(l){
 const h=rnd(1,12);let m=0;
 if(l===2)m=pick([0,30]);else if(l===3)m=pick([0,15,30,45]);else if(l===4)m=rnd(0,11)*5;else if(l>=5)m=rnd(0,59);
 if(l===6){const add=pick([1,2,3]),am=pick([0,15,30]);let h2=h+add,m2=m+am;if(m2>=60){m2-=60;h2++}h2=((h2-1)%12)+1;
  const ans=tstr(h2,m2),o=new Set([ans]);while(o.size<3){o.add(tstr(((h2+rnd(-2,2)+11)%12)+1,pick([m2,(m2+30)%60,(m2+15)%60])))}
  const span=`${add} hour${add>1?'s':''}${am?' and '+am+' minutes':''}`;
  return {key:`e${h}${m}${add}${am}`,say:`The clock says ${tstr(h,m)}. What time will it be in ${span}?`,head:`What time in <b class="hi">${span}</b>?`,vis:`<div class="pic sm">${clock(h,m)}</div>`,opts:txt(shuffle([...o])),ans,good:`Yes! ${ans}!`}}
 const ans=tstr(h,m),o=new Set([ans]);
 o.add(tstr(((h%12)+1),m));o.add(tstr(h,(m+30)%60));if(l>=4)o.add(tstr(h,(m+5)%60));
 const opts=shuffle([...o]).slice(0,l>=4?4:3);if(!opts.includes(ans))opts[0]=ans;
 return {key:'c'+ans,say:'What time does the clock show?',head:'What time is it?',vis:`<div class="pic sm">${clock(h,m)}</div>`,opts:txt(shuffle(opts)),ans,cols:opts.length,good:`Yes! It's ${ans}!`};
}

/* Fact Race: quick facts against the clock */
function genFact(l){
 let a,b,op,ans;
 if(l===1){a=rnd(0,10);b=rnd(0,10-a);op='+';ans=a+b}
 else if(l===2){a=rnd(1,10);b=rnd(0,a);op='−';ans=a-b}
 else if(l===3){if(Math.random()<.5){a=rnd(2,10);b=rnd(2,10);op='+';ans=a+b}else{a=rnd(10,20);b=rnd(1,10);op='−';ans=a-b}}
 else if(l===4){a=pick([2,5,10]);b=rnd(1,10);op='×';ans=a*b}
 else if(l===5){a=rnd(2,10);b=rnd(2,10);op='×';ans=a*b}
 else{b=rnd(2,10);ans=rnd(2,10);a=b*ans;op='÷'}
 if(Math.random()<.5&&(op==='+'||op==='×'))[a,b]=[b,a];
 const word={'+':'plus','−':'minus','×':'times','÷':'divided by'}[op];
 return {key:a+op+b,timed:true,say:`${a} ${word} ${b}`,head:`${a} ${op} ${b} = ?`,opts:numOpts(ans,4),ans:String(ans),cols:4,good:pick(['Yes!','Zoom!','Got it!','Speedy!'])};
}

/* Story Questions: short original passages */
const STORIES={
 1:[{t:'Mia has a red kite. She runs fast. The kite goes up, up, up! It is as high as a bird.',q:[['What color is the kite?','red','blue','green'],['How high does the kite go?','as high as a bird','as low as a bug','under the bed']]},
  {t:'Sam the pup is wet. He jumped in the pond to get his ball. Now he shakes and shakes.',q:[['Why is Sam wet?','he jumped in the pond','it is snowing','he took a bath'],['What did Sam want?','his ball','a bone','a nap']]},
  {t:'The sun is hot. Ben sits in the shade of a big tree. He drinks a cup of cold milk.',q:[['Where does Ben sit?','in the shade of a tree','on the hot sand','in a car'],['What does Ben drink?','cold milk','hot soup','juice']]},
  {t:'Kit the cat naps in a box. A bug lands on her nose. Kit wakes up and sneezes!',q:[['Where does Kit nap?','in a box','on a bed','in a tree'],['What woke Kit up?','a bug on her nose','a loud bell','the rain']]},
  {t:'It is fall. The leaves are red and gold. Nan and Pop rake them into a big pile. Then they jump in!',q:[['What season is it?','fall','summer','spring'],['What do they do with the pile?','jump in it','eat it','paint it']]}],
 2:[{t:'Rosa wanted to grow a sunflower. She planted a seed in a sunny spot and watered it every day. After many weeks, the flower was taller than Rosa!',q:[['What did Rosa do every day?','watered the seed','picked the flower','moved the pot'],['What happened at the end?','the flower grew taller than Rosa','the seed blew away','Rosa ate the flower']]},
  {t:'Leo the turtle was slow, but he never gave up. When the big race began, the rabbit stopped for a nap. Leo kept walking, one step at a time, and crossed the finish line first.',q:[['Why did Leo win?','he kept going and never stopped','he ran the fastest','the rabbit let him'],['What lesson does the story teach?','do not give up','always take a nap','rabbits are slow']]},
  {t:'Every night, Ava looks at the moon from her window. Some nights it is a thin smile. Other nights it is a big round circle. Ava draws a picture of it each time.',q:[['What does Ava notice about the moon?','it changes shape','it is always round','it is green'],['What does Ava do each night?','draws the moon','reads a book','feeds her fish']]},
  {t:'Jay and his grandpa went fishing on the bayou. They sat quietly for a long time. Suddenly the line pulled hard! Jay reeled in a big catfish, and Grandpa cheered.',q:[['Where did they go fishing?','on the bayou','in the ocean','at the pool'],['How did Grandpa feel at the end?','proud and happy','sad','sleepy']]}],
 3:[{t:'Pelicans are Louisiana\'s state bird. A brown pelican dives into the water from high in the air. It scoops up fish in the stretchy pouch under its beak, drains the water, and swallows the fish whole. Years ago, there were very few pelicans left, but people worked hard to protect them, and now there are many again.',q:[['How does a pelican catch fish?','it dives and scoops them in its pouch','it uses a net','it waits on the beach'],['Why are there more pelicans now?','people protected them','they learned to swim','it got colder']]},
  {t:'Maya\'s robot, Bolt, could only follow exact steps. When Maya said "make a sandwich," Bolt just stood still. So she wrote clear steps: get two slices of bread, spread peanut butter, then press them together. Bolt made a perfect sandwich, and Maya learned that computers need very clear instructions.',q:[['Why did Bolt stand still at first?','the instruction was not clear enough','Bolt was sleeping','there was no bread'],['What did Maya learn?','computers need clear steps','robots love sandwiches','bread is hard to find']]},
  {t:'A hurricane is a giant storm that forms over warm ocean water. Its winds spin in a huge circle around a calm center called the eye. Before a hurricane, families in Louisiana gather water, food, and flashlights, and some move away from the coast to stay safe.',q:[['Where do hurricanes form?','over warm ocean water','in the mountains','in deserts'],['What is the calm center of a hurricane called?','the eye','the tail','the arm']]}]
};
function genStory(l){
 const s=pick(STORIES[l]),[q,a,...x]=pick(s.q);
 return {key:q,say:'Read the story, then answer the question. Tap a word to hear it. '+q,head:'Read the story',vis:`<div class="story">${tapWords(s.t)}</div><p class="sq">${esc0(q)}</p>`,opts:txt(shuffle([a,...x])),ans:a,ocls:'word sm',good:'Yes! Great reading!'};
}
const esc0=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

/* Key Quest typing */
const KEYS={1:'fjdksla'.split(''),2:['as','sad','dad','fall','ask','lad','add','salad','flask','glad'],3:['we','the','your','tree','pet','ride','water','quiet','toy','write'],4:['cat','zebra','box','van','map','moon','jump','quick','music','pizza'],5:['the cat sat','i like to read','we can jump high','my dog is fast','the sun is hot']};
function genType(l){const t=pick(KEYS[l]);return {key:t,kind:'type',text:t,say:l===1?`Press the ${t} key.`:'Type what you see.'}}

const GAMES={
 word:{name:'Word Match',max:4,gen:genWord},
 phon:{name:'Sound It Out',max:5,gen:genPhon},
 sight:{name:'Sight Words',max:4,gen:genSight},
 read:{name:'Read & Answer',max:3,gen:genRead},
 say:{name:'Say It',max:4,gen:genSay},
 math:{name:'Number Fun',max:8,gen:genMath},
 pat:{name:'Patterns',max:6,gen:genPat},
 let:{name:'Letters',max:6,gen:genLet},
 puz:{name:'Puzzles',max:4,puzzle:true},
 cnt:{name:'Counting',max:5,gen:genCnt},
 shp:{name:'Shapes & Colors',max:5,gen:genShp},
 spell:{name:'Spell It',max:6,gen:genSpell},
 sci:{name:'Science Lab',max:5,gen:genSci},
 rhy:{name:'Rhyme Time',max:3,gen:genRhy},
 ten:{name:'Make Ten',max:5,gen:genTen},
 coin:{name:'Coin Shop',max:5,gen:genCoin},
 clock:{name:'Clock Shop',max:6,gen:genClock},
 fact:{name:'Fact Race',max:6,gen:genFact},
 story:{name:'Story Questions',max:3,gen:genStory},
 maze:{name:'Maze',max:4,maze:true},
 diff:{name:'Spot the Difference',max:4,diff:true},
 jig:{name:'Jigsaw Puzzles',max:9,jigsaw:true},
 type:{name:'Key Quest',max:5,gen:genType}
};
const BIG_GAMES=['word','phon','sight','read','story','say','spell','type','math','fact','ten','coin','clock','pat','sci','rhy','diff','jig'],LITTLE_GAMES=['let','rhy','puz','maze','cnt','shp','sci','diff'];
const MIN_GRADE={type:'2'};
