/* Cozy Critters drawings: stuffed animals, pictures, shapes */
const PLUSH=[
 {id:'bear',name:'Benny Bear',c:'#B5835A',a:'#EBCBA5',ears:'round'},
 {id:'bunny',name:'Clover Bunny',c:'#F4B6C8',a:'#FFE6EE',ears:'long'},
 {id:'cat',name:'Mitten Kitty',c:'#9AA5B1',a:'#E9EDF2',ears:'pointy'},
 {id:'dog',name:'Pip Pup',c:'#E0AE78',a:'#F8E3C8',ears:'floppy',d:'#9C6236'},
 {id:'elephant',name:'Ellie Elephant',c:'#A9B8D6',a:'#DDE5F4',ears:'big',face:'trunk'},
 {id:'owl',name:'Hoot Owl',c:'#8C6A4F',a:'#F2D8A7',ears:'tuft',face:'owl'},
 {id:'penguin',name:'Waddles Penguin',c:'#33415C',a:'#F7F7F7',ears:'none',face:'beak'},
 {id:'fox',name:'Ginger Fox',c:'#F08A3C',a:'#FFF1E0',ears:'pointy'},
 {id:'lion',name:'Leo Lion',c:'#F2B84B',a:'#FBE3A8',ears:'round',mane:'#C9762B'},
 {id:'pig',name:'Rosie Pig',c:'#F7A1B5',a:'#FFD3DE',ears:'pointy',face:'pig'},
 {id:'frog',name:'Freddie Frog',c:'#6CC24A',a:'#D3F2BC',ears:'frog',face:'frog'},
 {id:'unicorn',name:'Starla Unicorn',c:'#FBF7FF',a:'#FFD6F2',ears:'pointy',horn:1,mane:'#B59CFF'}
];
const P=Object.fromEntries(PLUSH.map(p=>[p.id,p]));
let PL_N=0;
/* every shape is drawn twice: its flat color, then a soft light-to-shade layer, so toys look round and plush */
function plushSVG(p){
 const {c,a}=p,d=p.d||c,id='pl'+(++PL_N),INK='#33231F';
 const el=(t,f)=>`<${t} fill="${f}"/><${t} fill="url(#${id})"/>`;
 const E=(x,y,rx,ry,f=c,r=0)=>el(`ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${r?` transform="rotate(${r} ${x} ${y})"`:''}`,f);
 const D=(q,f=c)=>el(`path d="${q}"`,f);
 const mir=s=>`<g transform="translate(100 0) scale(-1 1)">${s}</g>`,both=s=>s+mir(s);
 const ln=(q,k,w,o=1)=>`<path d="${q}" stroke="${k}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
 const frog=p.face==='frog',owl=p.face==='owl',bird=p.face==='beak';
 const ears=both({
  round:E(28,18,10.5,10.5)+E(28.5,19,6,6,a),
  long:E(38,14,7,17,c,-8)+E(38,15.5,3.6,12,a,-8),
  pointy:D('M25 33C22 20 23 8 27 5C32 4 41 12 45 19Z')+D('M28.5 26C27 18 27.5 12.5 29 11.500C32 11.5 36.5 16 39 20Z',a),
  big:E(20,36,16.5,18,c,-10)+E(20.5,37,10.5,12,a,-10),
  tuft:D('M26 30C22 18 23 8 26 4C32 7 40 11 45 18Z'),
  frog:E(34,17,11.5,11.5),floppy:'',none:''}[p.ears]);
 const front=p.ears==='floppy'?both(D('M31 20C20 20 13 34 16 48C18 57 27 57 29 48C31 40 35 32 37 24Z',d)):'';
 const mane=p.mane&&!p.horn?`${Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return E(+(50+27*Math.cos(t)).toFixed(1),+(39+26*Math.sin(t)).toFixed(1),9.5,9.5,p.mane)}).join('')}`:'';
 const back=p.horn?D('M66 16C88 18 92 40 86 54C83 64 90 70 86 78C76 78 70 66 72 54Z',p.mane)+ln('M76 26C86 36 82 48 79 58','#FF9CCB',3)+ln('M71 28C79 38 76 50 76 62','#8FE0F5',2.6):'';
 const horn=p.horn?`<path d="M44.5 19C46 10 48 2 50 -2C52 2 54 10 55.5 19Q50 21 44.5 19Z" fill="#FFCB45"/>`+ln('M46 14.500L54 12M47.2 9L52.8 7','#E3A01F',1.4)+D('M50 16C40 12 28 18 26 32C32 28 36 30 40 24C42 28 47 26 50 16Z',p.mane)+ln('M45 19C38 18 33 22 30 27','#FF9CCB',2.2):'';
 /* tails sit behind the body */
 const tail={fox:D('M70 92C88 96 98 84 94 68C92 60 84 60 82 68C80 78 74 82 68 82Z')+D('M94 68C92 60 84 60 82 68Q86 71 88 69Q91 72 94 68Z',a),
  cat:ln('M72 94C90 96 94 82 88 72',c,6.5),dog:ln('M73 92C86 90 90 82 88 75',d,6.5),
  lion:ln('M72 94C88 96 92 86 89 78',c,4.5)+E(89,75,5.5,6.5,p.mane),bunny:E(76,92,8,8,'#fff'),pig:ln('M74 88C82 90 86 84 82 82C78 82 80 90 88 86',c,2.8)}[p.id]||'';
 let eyes=both(`<ellipse cx="39.5" cy="39.5" rx="4.5" ry="5.2" fill="${INK}"/><ellipse cx="39.5" cy="42.3" rx="2.6" ry="1.5" fill="#fff" opacity=".22"/>`)+[0,21].map(x=>`<circle cx="${41+x}" cy="37.5" r="1.7" fill="#fff"/><circle cx="${38+x}" cy="41.3" r=".8" fill="#fff"/>`).join('');
 let face=E(50,49,10.5,7.5,a)+`<path d="M46 45.500Q46.5 43 50 43Q53.5 43 54 45.500Q53 48.5 50 48.800Q47 48.5 46 45.500Z" fill="${INK}"/><ellipse cx="48.8" cy="44.7" rx="1.3" ry=".7" fill="#fff" opacity=".7"/>`+ln('M50 48.800V50.500M45.8 50.200Q47.8 53 50 50.500Q52.2 53 54.2 50.2',INK,1.3);
 if(p.id==='bunny')face=E(50,49,9,6.5,a)+`<path d="M47 45.500Q50 43.5 53 45.500Q52 48.3 50 48.500Q48 48.3 47 45.500Z" fill="#E8638A"/><rect x="48" y="50.5" width="4" height="3.6" rx="1.2" fill="#fff"/>`+ln('M50 48.500V50.300M46 50Q48 52.3 50 50.300Q52 52.3 54 50',INK,1.2);
 if(p.id==='cat'||p.id==='fox')face+=both(ln(`M30 47L20 45.500M30 50L20.5 51.5`,p.id==='cat'?'#6D7885':'#A85A1E',1,.7));
 if(p.id==='fox')face=both(D('M50 58C38 62 25 56 24 45C32 42 42 46 50 54Z',a))+face;
 if(p.id==='unicorn')face=E(50,50,11,7.5,a)+both(`<ellipse cx="46" cy="48.5" rx="1.1" ry="1.5" fill="#C76BA6"/>`)+ln('M46 53Q50 55.8 54 53','#B65593',1.3);
 if(p.face==='pig')face=E(50,48,9.5,7,'#F78DA7')+both(`<ellipse cx="46.5" cy="47.8" rx="1.8" ry="2.6" fill="#B4476A"/>`)+ln('M45.5 57Q50 60 54.5 57','#B4476A',1.4);
 if(bird){face=`<path d="M44.5 46.500Q50 43 55.5 46.500Q53 52.5 50 53Q47 52.5 44.5 46.500Z" fill="#FFA83A"/>`+ln('M45.5 47.500Q50 49.5 54.5 47.5','#DB7A12',1.1);eyes=`<path d="M50 32C44 23 28 26 27 41C27 54 40 60 50 60C60 60 73 54 73 41C72 26 56 23 50 32Z" fill="${a}"/>`+eyes}
 if(owl){eyes=both(E(39,38,10.5,10.5,a)+`<circle cx="40" cy="38.5" r="6" fill="#FFC94A"/><circle cx="40" cy="38.5" r="4.2" fill="${INK}"/>`)+[0,20].map(x=>`<circle cx="${41.6+x}" cy="36.6" r="1.6" fill="#fff"/>`).join('');face=`<path d="M46.5 45Q50 43 53.5 45Q52 51 50 52Q48 51 46.5 45Z" fill="#FFA83A"/>`}
 if(frog){eyes=both(`<circle cx="34.5" cy="17" r="7.8" fill="#fff"/><circle cx="35.5" cy="18" r="5" fill="${INK}"/>`)+[0,30].map(x=>`<circle cx="${36.8+x}" cy="15.8" r="1.7" fill="#fff"/>`).join('');face=ln('M36 43Q50 56 64 43','#2F6B1F',2.2)+both('<circle cx="47.5" cy="37" r="1" fill="#2F6B1F"/>')}
 if(p.face==='trunk')face=ln('M54 55.5Q59.5 57.5 62 53',INK,1.3)+D('M44.5 44C44 54 42 60 40 63C37 67 42 71 46 68C52 64 54 54 55.5 44Q50 40 44.5 44Z')+ln('M46 51Q50 53 53.5 51M45 56.500Q48.5 58.5 52 56.5','#8494BC',1.1);
 const cheeks=owl?'':both(`<ellipse cx="${frog?30:31.5}" cy="${frog?42:47.5}" rx="4.2" ry="3" fill="#FF6F8F" opacity=".38"/>`);
 const bow=(x,y,k,k2,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 0C-5-8-13-7-12 0C-13 7-5 8 0 0C5 8 13 7 12 0C13-7 5-8 0 0Z" fill="${k}"/><circle r="3.2" fill="${k2}"/></g>`;
 const collar=(k,t)=>ln('M34 62Q50 70 66 62',k,4)+`<circle cx="50" cy="69" r="3.6" fill="${t}"/>`;
 /* one small thing of its own for each friend */
 const extra={bear:bow(50,65,'#F0574F','#C93A3A'),pig:bow(68,17,'#8E6BF2','#6A46D6',.8),cat:collar('#FF7FAE','#FFCB45'),dog:collar('#3D8BFD','#FFCB45'),
  bunny:`<g transform="translate(66 21)">${[0,72,144,216,288].map(r=>`<circle cx="0" cy="-3.6" r="3" fill="#fff" transform="rotate(${r})"/>`).join('')}<circle r="2.3" fill="#FFCB45"/></g>`,
  penguin:ln('M31 62Q50 71 69 62','#F0574F',6)+ln('M62 66L65 78','#F0574F',6)+ln('M38 65.500l1-3M50 68l0-3M61 66l-1-3','#FFD9D2',1.4),
  elephant:`<path d="M50 90C40 83 40 75 45 75Q48.5 75 50 78.500Q51.5 75 55 75C60 75 60 83 50 90Z" fill="#FF8FB4"/>`,
  owl:ln('M41 78q3 3.5 6 0q3 3.5 6 0q3 3.5 6 0M44 85q3 3.5 6 0q3 3.5 6 0M47 92q3 3.5 6 0','#C99A5B',1.4),
  frog:bow(50,65,'#FFCB45','#EFA21E',.8),unicorn:`<path transform="translate(50 84) scale(.6)" d="M0-10Q2.5-3 9-3Q5 2 6 9Q0 5.5-6 9Q-5 2-9-3Q-2.5-3 0-10Z" fill="#FFCB45"/>`}[p.id]||'';
 const foot=bird||owl?both(E(38,103,10,5,'#FFA83A')):both(E(34,100,10.5,8)+E(34,101,5.2,4.2,a)+[29,34,39].map(x=>`<circle cx="${x}" cy="${x===34?94.6:95.8}" r="1.5" fill="${a}"/>`).join(''));
 return `<svg viewBox="0 -4 100 114" aria-hidden="true"><defs><radialGradient id="${id}" cx=".38" cy=".25" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3A1530" stop-opacity=".2"/></radialGradient></defs>
 <ellipse cx="50" cy="107" rx="30" ry="3" fill="#0002"/>${tail}${back}
 ${D('M50 58C33 58 24 74 25 88C26 101 37 105 50 105C63 105 74 101 75 88C76 74 67 58 50 58Z')}
 ${E(50,86,16,16,a)}
 ${both(bird?D('M30 64C20 70 15 82 17 92C24 92 31 82 33 72Z'):E(24.5,76,7,12,c,28))}
 ${foot}${mane}${ears}
 ${D('M50 14C32 14 22 27 22 41C22 55 34 63 50 63C66 63 78 55 78 41C78 27 68 14 50 14Z')}
 ${horn}${front}${eyes}${cheeks}${face}${extra}
 </svg>`;
}
const STAR=`<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="#FFC93C" stroke="#E0A21B" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const BOOK=`<svg viewBox="0 0 64 64"><path d="M6 14q13-6 26 2v38q-13-8-26-2z" fill="#fff"/><path d="M58 14q-13-6-26 2v38q13-8 26-2z" fill="#FFE6A8"/><path d="M32 16v38" stroke="#0003" stroke-width="2"/></svg>`;
const SHELF=`<svg viewBox="0 0 64 64"><rect x="6" y="40" width="52" height="8" rx="3" fill="#fff"/><circle cx="20" cy="30" r="9" fill="#FFE6A8"/><circle cx="14" cy="22" r="4" fill="#FFE6A8"/><circle cx="26" cy="22" r="4" fill="#FFE6A8"/><circle cx="44" cy="30" r="9" fill="#fff"/><path d="M38 24l2-12 6 8zM50 24l-2-12-6 8z" fill="#fff"/></svg>`;
const PUZ=`<svg viewBox="0 0 64 64"><path d="M10 18h14a6 6 0 1 1 12 0h14v14a6 6 0 1 0 0 12v14H36a6 6 0 1 0-12 0H10z" fill="#fff"/></svg>`;

const SPK=`<svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.5 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const MIC=`<svg viewBox="0 0 24 24"><rect x="8.5" y="3" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const PATS=`<svg viewBox="0 0 96 40"><circle cx="14" cy="20" r="12" fill="#fff"/><path d="M34 32l12-24 12 24z" fill="#FFE6A8"/><circle cx="78" cy="20" r="12" fill="#fff"/></svg>`;
const SHAPES=`<svg viewBox="0 0 64 64"><circle cx="20" cy="20" r="13" fill="#fff"/><rect x="34" y="8" width="24" height="24" rx="3" fill="#FFE6A8"/><path d="M32 34l16 26H16z" fill="#fff"/></svg>`;

/* everyday pictures, 100x100 */
const ICONS={
 sun:`<g stroke="#FFB020" stroke-width="6" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(a=>`<line x1="50" y1="16" x2="50" y2="5" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="26" fill="#FFC93C"/><circle cx="41" cy="46" r="3" fill="#7a4a00"/><circle cx="59" cy="46" r="3" fill="#7a4a00"/><path d="M40 58q10 8 20 0" stroke="#7a4a00" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 moon:`<path d="M62 10a40 40 0 1 0 28 60A32 32 0 0 1 62 10z" fill="#FFE27A" stroke="#E0B53B" stroke-width="2"/>`,
 star:`<path d="M50 8l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="#FFC93C" stroke="#E0A21B" stroke-width="3" stroke-linejoin="round"/>`,
 hat:`<ellipse cx="50" cy="68" rx="44" ry="14" fill="#C98B55"/><path d="M26 66q0-38 24-38t24 38z" fill="#E0A66A"/><path d="M26 58q24 8 48 0v8q-24 8-48 0z" fill="#FF6F61"/><ellipse cx="50" cy="66" rx="24" ry="6" fill="#0001"/>`,
 cup:`<path d="M22 32h48l-6 56H28z" fill="#3D8BFD"/><path d="M70 44h7a10 10 0 0 1 0 22h-9" stroke="#3D8BFD" stroke-width="7" fill="none"/><path d="M38 24q4-8 0-14M52 24q4-8 0-14" stroke="#b9c7dd" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 bus:`<rect x="8" y="22" width="84" height="52" rx="10" fill="#FFC93C"/><rect x="16" y="30" width="18" height="16" rx="3" fill="#bfe6ff"/><rect x="40" y="30" width="18" height="16" rx="3" fill="#bfe6ff"/><rect x="64" y="30" width="20" height="16" rx="3" fill="#bfe6ff"/><rect x="8" y="54" width="84" height="5" fill="#333"/><circle cx="28" cy="76" r="9" fill="#333"/><circle cx="72" cy="76" r="9" fill="#333"/><circle cx="28" cy="76" r="3.5" fill="#ccc"/><circle cx="72" cy="76" r="3.5" fill="#ccc"/>`,
 bed:`<rect x="10" y="30" width="10" height="56" rx="3" fill="#9c6236"/><rect x="80" y="46" width="10" height="40" rx="3" fill="#9c6236"/><rect x="14" y="58" width="72" height="16" rx="4" fill="#C98B55"/><rect x="22" y="44" width="22" height="14" rx="6" fill="#fff" stroke="#ccc"/><rect x="42" y="46" width="42" height="14" rx="5" fill="#FF6F61"/>`,
 box:`<path d="M14 36l36-14 36 14v40L50 90 14 76z" fill="#D9A066"/><path d="M14 36l36 14 36-14M50 50v40" stroke="#9c6236" stroke-width="3" fill="none"/><path d="M14 36l-6 12 36 14 6-12z" fill="#e8b77e"/>`,
 fish:`<path d="M68 50L92 30v40z" fill="#FF9F43"/><ellipse cx="44" cy="50" rx="32" ry="22" fill="#FF9F43"/><circle cx="28" cy="44" r="4" fill="#222"/><path d="M48 34q8 16 0 32" stroke="#e07a1f" stroke-width="3" fill="none"/>`,
 tree:`<rect x="44" y="58" width="12" height="32" rx="3" fill="#9c6236"/><circle cx="50" cy="36" r="24" fill="#4CAF50"/><circle cx="32" cy="52" r="16" fill="#43a047"/><circle cx="68" cy="52" r="16" fill="#43a047"/>`,
 cake:`<rect x="18" y="50" width="64" height="36" rx="6" fill="#F7A1B5"/><path d="M18 60q8 8 16 0t16 0 16 0 16 0" stroke="#fff" stroke-width="5" fill="none"/><rect x="47" y="30" width="6" height="20" fill="#3D8BFD"/><path d="M50 16q7 8 0 13q-7-5 0-13z" fill="#FFC93C"/>`,
 car:`<path d="M12 62l8-16q4-8 14-8h28q8 0 14 8l12 16z" fill="#FF6F61"/><rect x="8" y="58" width="84" height="18" rx="7" fill="#FF6F61"/><path d="M32 44h12v12H25zM50 44h12l7 12H50z" fill="#bfe6ff"/><circle cx="28" cy="78" r="9" fill="#333"/><circle cx="72" cy="78" r="9" fill="#333"/>`,
 ball:`<circle cx="50" cy="52" r="34" fill="#3D8BFD"/><path d="M16 52h68" stroke="#fff" stroke-width="8"/><path d="M50 18q18 34 0 68" stroke="#FFC93C" stroke-width="8" fill="none"/>`,
 apple:`<circle cx="39" cy="58" r="26" fill="#E53935"/><circle cx="61" cy="58" r="26" fill="#E53935"/><path d="M50 34q0-12 4-18" stroke="#6d4c41" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M54 26q14-10 22 0q-12 8-22 0z" fill="#4CAF50"/>`,
 egg:`<ellipse cx="50" cy="54" rx="27" ry="35" fill="#FFF3D6" stroke="#d9c08a" stroke-width="3"/>`,
 bee:`<ellipse cx="34" cy="38" rx="14" ry="18" fill="#dff3ff" opacity=".9" transform="rotate(-25 34 38)"/><ellipse cx="62" cy="34" rx="14" ry="18" fill="#dff3ff" opacity=".9" transform="rotate(25 62 34)"/><ellipse cx="50" cy="60" rx="28" ry="22" fill="#FFC93C"/><path d="M42 40v40M56 40v40" stroke="#2b2230" stroke-width="7"/><circle cx="74" cy="56" r="4" fill="#2b2230"/><path d="M22 60l-8 2" stroke="#2b2230" stroke-width="4" stroke-linecap="round"/>`,
 boat:`<path d="M12 62h76l-12 20H24z" fill="#FF6F61"/><path d="M50 14v46" stroke="#9c6236" stroke-width="4"/><path d="M52 16l28 38H52z" fill="#fff" stroke="#ccc"/><path d="M48 22L26 54h22z" fill="#FFE6A8"/><path d="M6 88q11-6 22 0t22 0 22 0 22 0" stroke="#3D8BFD" stroke-width="5" fill="none"/>`,
 snake:`<path d="M18 74q0-14 16-14h30q16 0 16-14t-16-14H40" stroke="#43A047" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="34" cy="32" r="12" fill="#43A047"/><circle cx="30" cy="28" r="3" fill="#222"/><path d="M22 34l-8 2 6 3" stroke="#E53935" stroke-width="2.5" fill="none"/><g fill="#FDD835"><circle cx="52" cy="60" r="3"/><circle cx="70" cy="46" r="3"/><circle cx="30" cy="70" r="3"/></g>`,
 spoon:`<ellipse cx="50" cy="30" rx="16" ry="22" fill="#C9CED6" stroke="#9aa3ad" stroke-width="3"/><rect x="45" y="50" width="10" height="42" rx="5" fill="#C9CED6" stroke="#9aa3ad" stroke-width="3"/>`
};
const pic=w=>P[w]?plushSVG(P[w]):`<svg viewBox="0 0 100 100" aria-hidden="true">${ICONS[w]}</svg>`;

/* shapes and colors */
const COL={red:'#E53935',blue:'#1E88E5',yellow:'#FDD835',green:'#43A047',orange:'#FB8C00',purple:'#8E24AA',pink:'#EC407A',brown:'#8D6E63'};
const SHP={
 circle:'<circle cx="50" cy="50" r="40"/>',
 square:'<rect x="14" y="14" width="72" height="72" rx="6"/>',
 triangle:'<path d="M50 10L92 88H8z"/>',
 star:'<path d="M50 6l13 27 29 3-22 20 6 29-26-15-26 15 6-29-22-20 29-3z"/>',
 heart:'<path d="M50 88C20 66 6 50 10 32A20 20 0 0 1 50 26A20 20 0 0 1 90 32C94 50 80 66 50 88z"/>',
 rectangle:'<rect x="6" y="28" width="88" height="44" rx="5"/>',
 oval:'<ellipse cx="50" cy="50" rx="44" ry="28"/>',
 diamond:'<path d="M50 6L88 50 50 94 12 50z"/>'
};
const shape=(s,c)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${COL[c]||c}" stroke="#0003" stroke-width="3" stroke-linejoin="round">${SHP[s]}</g></svg>`;

/* coins and ten frames */
const COINS={penny:{v:1,r:34,c:'#C8794A',e:'#9a5530'},nickel:{v:5,r:38,c:'#C9CED6',e:'#9aa3ad'},dime:{v:10,r:30,c:'#D8DCE2',e:'#9aa3ad'},quarter:{v:25,r:44,c:'#C9CED6',e:'#8c96a3'}};
const coin=(n,label=true)=>{const k=COINS[n];return `<svg viewBox="0 0 100 100" class="coin" aria-hidden="true"><circle cx="50" cy="50" r="${k.r}" fill="${k.c}" stroke="${k.e}" stroke-width="4"/><circle cx="50" cy="50" r="${k.r-7}" fill="none" stroke="${k.e}" stroke-width="1.5" stroke-dasharray="3 3"/>${label?`<text x="50" y="58" text-anchor="middle" font-size="${k.r*.62}" font-weight="700" fill="#4a3a2a" font-family="Fredoka,sans-serif">${k.v}¢</text>`:''}</svg>`};
const tenFrame=(n,size=10)=>`<div class="frame" style="grid-template-columns:repeat(5,1fr)">${Array.from({length:size},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</div>`;

/* analog clock */
const clock=(h,m)=>{const nums=Array.from({length:12},(_,i)=>{const a=(i+1)*Math.PI/6;return `<text x="${50+36*Math.sin(a)}" y="${54-36*Math.cos(a)}" text-anchor="middle" font-size="10" font-weight="700" fill="#1d2440" font-family="Fredoka,sans-serif">${i+1}</text>`}).join('');
 const ticks=Array.from({length:60},(_,i)=>`<line x1="50" y1="6" x2="50" y2="${i%5?8:10}" stroke="#8b93b0" stroke-width="${i%5?.6:1.4}" transform="rotate(${i*6} 50 50)"/>`).join('');
 const ha=((h%12)+m/60)*30,ma=m*6;
 return `<svg viewBox="0 0 100 100" class="clock" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#3D8BFD" stroke-width="5"/>${ticks}${nums}<line x1="50" y1="50" x2="50" y2="27" stroke="#1d2440" stroke-width="4.5" stroke-linecap="round" transform="rotate(${ha} 50 50)"/><line x1="50" y1="50" x2="50" y2="15" stroke="#FF6F61" stroke-width="3" stroke-linecap="round" transform="rotate(${ma} 50 50)"/><circle cx="50" cy="50" r="3.5" fill="#1d2440"/></svg>`};
