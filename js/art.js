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
function plushSVG(p){
 const {c,a}=p,d=p.d||c;
 const ears={
  round:`<circle cx="29" cy="20" r="11" fill="${c}"/><circle cx="71" cy="20" r="11" fill="${c}"/><circle cx="29" cy="20" r="6" fill="${a}"/><circle cx="71" cy="20" r="6" fill="${a}"/>`,
  long:`<ellipse cx="39" cy="12" rx="7" ry="19" fill="${c}"/><ellipse cx="61" cy="12" rx="7" ry="19" fill="${c}"/><ellipse cx="39" cy="14" rx="3.5" ry="13" fill="${a}"/><ellipse cx="61" cy="14" rx="3.5" ry="13" fill="${a}"/>`,
  pointy:`<path d="M27 32L31 5 48 20Z" fill="${c}"/><path d="M73 32L69 5 52 20Z" fill="${c}"/><path d="M31 25L33 12 41 20Z" fill="${a}"/><path d="M69 25L67 12 59 20Z" fill="${a}"/>`,
  big:`<circle cx="22" cy="40" r="18" fill="${c}"/><circle cx="78" cy="40" r="18" fill="${c}"/><circle cx="22" cy="40" r="11" fill="${a}"/><circle cx="78" cy="40" r="11" fill="${a}"/>`,
  tuft:`<path d="M30 26L27 7 43 18Z" fill="${c}"/><path d="M70 26L73 7 57 18Z" fill="${c}"/>`,
  frog:`<circle cx="36" cy="20" r="12" fill="${c}"/><circle cx="64" cy="20" r="12" fill="${c}"/>`,
  floppy:'',none:''}[p.ears];
 const front=p.ears==='floppy'?`<ellipse cx="27" cy="40" rx="8" ry="17" transform="rotate(18 27 40)" fill="${d}"/><ellipse cx="73" cy="40" rx="8" ry="17" transform="rotate(-18 73 40)" fill="${d}"/>`:'';
 const mane=p.mane&&!p.horn?`<circle cx="50" cy="40" r="32" fill="${p.mane}"/>`:'';
 const horn=p.horn?`<path d="M45 19L50 -2 55 19Z" fill="#FFC93C"/><path d="M47 13h6M48 7h4" stroke="#E0A21B" stroke-width="1.5"/><path d="M50 18c-14 0-20 10-22 22 6-6 10-8 14-8" fill="${p.mane}"/>`:'';
 let eyes=`<circle cx="41" cy="38" r="3.4" fill="#2b2230"/><circle cx="59" cy="38" r="3.4" fill="#2b2230"/><circle cx="42.2" cy="36.8" r="1.1" fill="#fff"/><circle cx="60.2" cy="36.8" r="1.1" fill="#fff"/>`;
 let face=`<ellipse cx="50" cy="48" rx="9.5" ry="7" fill="${a}"/><ellipse cx="50" cy="45.5" rx="3.4" ry="2.5" fill="#3b2a20"/><path d="M46.5 50q3.5 3 7 0" stroke="#3b2a20" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
 if(p.face==='pig')face=`<ellipse cx="50" cy="47" rx="9" ry="6.5" fill="#F27C98"/><ellipse cx="46.5" cy="47" rx="1.8" ry="2.6" fill="#a83c58"/><ellipse cx="53.5" cy="47" rx="1.8" ry="2.6" fill="#a83c58"/>`;
 if(p.face==='beak'){face=`<path d="M45 45h10l-5 6z" fill="#FF9F2E"/>`;eyes=`<ellipse cx="50" cy="42" rx="18" ry="15" fill="${a}"/>`+eyes}
 if(p.face==='owl'){eyes=`<circle cx="40" cy="38" r="9" fill="${a}"/><circle cx="60" cy="38" r="9" fill="${a}"/><circle cx="40" cy="38" r="4.2" fill="#2b2230"/><circle cx="60" cy="38" r="4.2" fill="#2b2230"/><circle cx="41.4" cy="36.6" r="1.3" fill="#fff"/><circle cx="61.4" cy="36.6" r="1.3" fill="#fff"/>`;face=`<path d="M46 46h8l-4 6z" fill="#FF9F2E"/>`}
 if(p.face==='frog'){eyes=`<circle cx="36" cy="20" r="7" fill="#fff"/><circle cx="64" cy="20" r="7" fill="#fff"/><circle cx="37" cy="21" r="3.6" fill="#2b2230"/><circle cx="63" cy="21" r="3.6" fill="#2b2230"/>`;face=`<path d="M38 46q12 9 24 0" stroke="#2f6b1f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
 if(p.face==='trunk')face=`<path d="M45 44q0 18 -6 22q-3 3 1 4q9-2 11-12q1-6 4-14z" fill="${c}" stroke="#8c9bbb" stroke-width="1"/>`;
 const cheeks=p.face==='frog'||p.face==='owl'?'':`<circle cx="33" cy="47" r="4" fill="#FF8FA3" opacity=".45"/><circle cx="67" cy="47" r="4" fill="#FF8FA3" opacity=".45"/>`;
 return `<svg viewBox="0 -4 100 114" aria-hidden="true">
 <ellipse cx="50" cy="108" rx="28" ry="4" fill="#0002"/>
 <ellipse cx="22" cy="78" rx="8" ry="12" transform="rotate(30 22 78)" fill="${c}"/><ellipse cx="78" cy="78" rx="8" ry="12" transform="rotate(-30 78 78)" fill="${c}"/>
 <ellipse cx="50" cy="82" rx="26" ry="24" fill="${c}"/>
 <ellipse cx="50" cy="85" rx="15" ry="14" fill="${a}"/>
 <path d="M50 73v24" stroke="${c}" stroke-width="1.2" stroke-dasharray="2 2" opacity=".7"/>
 <ellipse cx="35" cy="102" rx="10" ry="7" fill="${c}"/><ellipse cx="65" cy="102" rx="10" ry="7" fill="${c}"/>
 <ellipse cx="35" cy="103" rx="5.5" ry="4" fill="${a}"/><ellipse cx="65" cy="103" rx="5.5" ry="4" fill="${a}"/>
 ${mane}${ears}
 <circle cx="50" cy="40" r="24" fill="${c}"/>
 ${horn}${front}${eyes}${cheeks}${face}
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
