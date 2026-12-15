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
/* Guide characters (original art) */
const GUIDE={
 neve:{name:"Princess Neve",svg:"<svg aria-hidden=\"true\" viewBox=\"0 0 300 400\"><defs><linearGradient id=\"nGown\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#CFEAFF\"/><stop offset=\"1\" stop-color=\"#8CC4FF\"/></linearGradient><linearGradient id=\"nCape\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E7DDFF\" stop-opacity=\".95\"/><stop offset=\"1\" stop-color=\"#C7B6FF\" stop-opacity=\".7\"/></linearGradient><linearGradient id=\"nHair\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\"1\" stop-color=\"#D9DDFF\"/></linearGradient><symbol id=\"flake\" viewBox=\"-10 -10 20 20\"><g stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\"><path d=\"M0-9V9M-7.8-4.5 7.8 4.5M-7.8 4.5 7.8-4.5\"/><path d=\"M-2-7 0-5 2-7M-2 7 0 5 2 7\" fill=\"none\"/></g></symbol></defs><path d=\"M112 200Q70 300 40 392H260Q230 300 188 200Z\" fill=\"url(#nCape)\"/><path d=\"M84 128Q78 230 112 262Q150 280 188 262Q222 230 216 128Z\" fill=\"url(#nHair)\"/><path d=\"M98 170Q100 236 122 256M202 170Q200 236 178 256\" stroke=\"#C9CEF5\" stroke-width=\"3\" fill=\"none\"/><path d=\"M118 222Q100 300 70 384Q150 404 230 384Q200 300 182 222Z\" fill=\"url(#nGown)\"/><path d=\"M100 300Q150 318 200 300M86 350Q150 372 214 350\" stroke=\"#fff\" stroke-width=\"4\" fill=\"none\" opacity=\".7\"/><g fill=\"#fff\" opacity=\".85\"><circle cx=\"120\" cy=\"330\" r=\"3\"/><circle cx=\"170\" cy=\"300\" r=\"2.5\"/><circle cx=\"190\" cy=\"345\" r=\"3\"/><circle cx=\"140\" cy=\"365\" r=\"2.5\"/><circle cx=\"105\" cy=\"365\" r=\"2\"/></g><path d=\"M122 196Q150 188 178 196L184 228Q150 238 116 228Z\" fill=\"#8F9BFF\"/><path d=\"M116 228Q150 238 184 228\" stroke=\"#fff\" stroke-width=\"3\" fill=\"none\"/><circle cx=\"150\" cy=\"210\" r=\"6\" fill=\"#fff\"/><use href=\"#flake\" x=\"143\" y=\"203\" width=\"14\" height=\"14\"/><path d=\"M122 200Q100 230 108 262\" stroke=\"#FFE0CC\" stroke-width=\"14\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M178 200Q200 230 192 262\" stroke=\"#FFE0CC\" stroke-width=\"14\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M120 198q-12 4-14 18\" stroke=\"#B9C2FF\" stroke-width=\"16\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M180 198q12 4 14 18\" stroke=\"#B9C2FF\" stroke-width=\"16\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M196 262l22-40\" stroke=\"#B59CFF\" stroke-width=\"4\" stroke-linecap=\"round\"/><use href=\"#flake\" x=\"206\" y=\"200\" width=\"26\" height=\"26\" style=\"filter:drop-shadow(0 0 4px #8CC4FF)\"/><circle cx=\"219\" cy=\"213\" r=\"5\" fill=\"#fff\"/><rect x=\"141\" y=\"176\" width=\"18\" height=\"22\" rx=\"8\" fill=\"#F7D0BA\"/><circle cx=\"150\" cy=\"130\" r=\"58\" fill=\"#FFE0CC\"/><circle cx=\"94\" cy=\"84\" r=\"24\" fill=\"url(#nHair)\"/><circle cx=\"206\" cy=\"84\" r=\"24\" fill=\"url(#nHair)\"/><path d=\"M82 76q12-8 24 0M194 76q12-8 24 0\" stroke=\"#C9CEF5\" stroke-width=\"3\" fill=\"none\"/><path d=\"M92 128Q94 72 150 70Q206 72 208 128Q196 104 178 98Q170 116 150 112Q160 100 152 92Q132 112 104 112Q98 120 92 128Z\" fill=\"url(#nHair)\"/><path d=\"M122 80l8-16 10 12 10-18 10 18 10-12 8 16z\" fill=\"#BFE3FF\" stroke=\"#7FB6F5\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"150\" cy=\"66\" r=\"5\" fill=\"#fff\" stroke=\"#7FB6F5\" stroke-width=\"2\"/><ellipse cx=\"128\" cy=\"138\" rx=\"10\" ry=\"13\" fill=\"#3A3F7A\"/><ellipse cx=\"172\" cy=\"138\" rx=\"10\" ry=\"13\" fill=\"#3A3F7A\"/><ellipse cx=\"128\" cy=\"141\" rx=\"6\" ry=\"8\" fill=\"#5E8BE0\"/><ellipse cx=\"172\" cy=\"141\" rx=\"6\" ry=\"8\" fill=\"#5E8BE0\"/><circle cx=\"132\" cy=\"132\" r=\"4\" fill=\"#fff\"/><circle cx=\"176\" cy=\"132\" r=\"4\" fill=\"#fff\"/><circle cx=\"125\" cy=\"145\" r=\"2\" fill=\"#fff\"/><circle cx=\"169\" cy=\"145\" r=\"2\" fill=\"#fff\"/><path d=\"M114 124q8-6 18-4M186 124q-8-6-18-4\" stroke=\"#B7A4E8\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"112\" cy=\"160\" rx=\"10\" ry=\"6\" fill=\"#FFA9BE\" opacity=\".6\"/><ellipse cx=\"188\" cy=\"160\" rx=\"10\" ry=\"6\" fill=\"#FFA9BE\" opacity=\".6\"/><path d=\"M140 162q10 9 20 0\" stroke=\"#C2566E\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\"/><use href=\"#flake\" x=\"30\" y=\"40\" width=\"22\" height=\"22\"/><use href=\"#flake\" x=\"250\" y=\"150\" width=\"18\" height=\"18\"/><use href=\"#flake\" x=\"24\" y=\"250\" width=\"16\" height=\"16\"/><use href=\"#flake\" x=\"256\" y=\"60\" width=\"14\" height=\"14\"/></svg>"},
 luma:{name:"Luma",svg:"<svg aria-hidden=\"true\" viewBox=\"0 0 300 400\"><defs><linearGradient id=\"lHair\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FF4FA3\"/><stop offset=\"1\" stop-color=\"#7B4DFF\"/></linearGradient><linearGradient id=\"lJk\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2A1E5C\"/><stop offset=\"1\" stop-color=\"#3B2A7A\"/></linearGradient><radialGradient id=\"lGlow\"><stop offset=\"0\" stop-color=\"#7DF9FF\"/><stop offset=\"1\" stop-color=\"#7DF9FF\" stop-opacity=\"0\"/></radialGradient><symbol id=\"spark\" viewBox=\"-10 -10 20 20\"><path d=\"M0-10Q1.5-1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5-10 0Q-1.5-1.5 0-10Z\" fill=\"#FFE66D\"/></symbol></defs><path d=\"M200 70Q268 60 262 150Q258 220 222 250Q246 180 214 120Z\" fill=\"url(#lHair)\"/><path d=\"M226 96Q250 140 232 210\" stroke=\"#FF8CC8\" stroke-width=\"3\" fill=\"none\" opacity=\".7\"/><path d=\"M132 300v56M168 300v56\" stroke=\"#FFD7C2\" stroke-width=\"16\" stroke-linecap=\"round\"/><path d=\"M118 350h28q6 0 6 8v18h-40v-18q0-8 6-8zM154 350h28q6 0 6 8v18h-40v-18q0-8 6-8z\" fill=\"#fff\"/><path d=\"M112 372h40M148 372h40\" stroke=\"#FF4FA3\" stroke-width=\"6\"/><path d=\"M114 262L104 310Q150 322 196 310L186 262Z\" fill=\"#FF4FA3\"/><path d=\"M124 266l-6 40M150 268v44M176 266l6 40\" stroke=\"#D93488\" stroke-width=\"3\"/><path d=\"M122 196h56l8 70h-72z\" fill=\"#fff\"/><path d=\"M140 222l10-10 10 10-10 14z\" fill=\"#7DF9FF\"/><path d=\"M118 192Q104 196 104 214L110 262H128L134 198ZM182 192Q196 196 196 214L190 262H172L166 198Z\" fill=\"url(#lJk)\"/><path d=\"M110 250h18M172 250h18\" stroke=\"#7DF9FF\" stroke-width=\"3\"/><path d=\"M112 206Q90 236 100 262\" stroke=\"url(#lJk)\" stroke-width=\"18\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"100\" cy=\"266\" r=\"9\" fill=\"#FFD7C2\"/><path d=\"M188 206Q214 196 224 168\" stroke=\"url(#lJk)\" stroke-width=\"18\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"226\" cy=\"162\" r=\"9\" fill=\"#FFD7C2\"/><circle cx=\"236\" cy=\"118\" r=\"40\" fill=\"url(#lGlow)\" opacity=\".8\"/><path d=\"M228 176l8-52\" stroke=\"#E9E3FF\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M237 92l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z\" fill=\"#7DF9FF\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\"/><rect x=\"141\" y=\"174\" width=\"18\" height=\"24\" rx=\"8\" fill=\"#F2C2A8\"/><circle cx=\"150\" cy=\"128\" r=\"56\" fill=\"#FFE2CF\"/><path d=\"M92 132Q86 64 150 62Q214 64 208 132Q204 100 186 92Q180 108 160 104Q168 92 162 86Q140 106 110 104Q100 114 92 132Z\" fill=\"url(#lHair)\"/><path d=\"M92 132Q88 170 100 190Q104 160 102 140ZM208 132Q212 170 200 190Q196 160 198 140Z\" fill=\"url(#lHair)\"/><use href=\"#spark\" x=\"176\" y=\"70\" width=\"22\" height=\"22\"/><ellipse cx=\"128\" cy=\"138\" rx=\"11\" ry=\"14\" fill=\"#2B2247\"/><ellipse cx=\"172\" cy=\"138\" rx=\"11\" ry=\"14\" fill=\"#2B2247\"/><ellipse cx=\"128\" cy=\"141\" rx=\"7\" ry=\"9\" fill=\"#B04DFF\"/><ellipse cx=\"172\" cy=\"141\" rx=\"7\" ry=\"9\" fill=\"#B04DFF\"/><circle cx=\"132\" cy=\"132\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"176\" cy=\"132\" r=\"4.5\" fill=\"#fff\"/><circle cx=\"125\" cy=\"146\" r=\"2\" fill=\"#fff\"/><circle cx=\"169\" cy=\"146\" r=\"2\" fill=\"#fff\"/><path d=\"M115 128l-6-5M185 128l6-5\" stroke=\"#2B2247\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M114 116q12-8 26-4M186 116q-12-8-26-4\" stroke=\"#B0306F\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\"/><ellipse cx=\"114\" cy=\"156\" rx=\"9\" ry=\"5\" fill=\"#FF8FB4\" opacity=\".6\"/><ellipse cx=\"186\" cy=\"156\" rx=\"9\" ry=\"5\" fill=\"#FF8FB4\" opacity=\".6\"/><use href=\"#spark\" x=\"186\" y=\"146\" width=\"12\" height=\"12\"/><path d=\"M136 158q14 14 28 0z\" fill=\"#C2406E\"/><path d=\"M140 159h20\" stroke=\"#fff\" stroke-width=\"3\"/><use href=\"#spark\" x=\"34\" y=\"60\" width=\"26\" height=\"26\"/><use href=\"#spark\" x=\"44\" y=\"210\" width=\"16\" height=\"16\"/><use href=\"#spark\" x=\"250\" y=\"280\" width=\"20\" height=\"20\"/><use href=\"#spark\" x=\"70\" y=\"140\" width=\"12\" height=\"12\"/></svg>"},
 biscuit:{name:"Biscuit",svg:"<svg aria-hidden=\"true\" viewBox=\"0 0 300 400\"><path d=\"M206 286q40-10 38-44q-4 22-36 26z\" fill=\"#E8913E\"/><ellipse cx=\"150\" cy=\"292\" rx=\"70\" ry=\"66\" fill=\"#F2A65A\"/><ellipse cx=\"150\" cy=\"306\" rx=\"42\" ry=\"46\" fill=\"#FFF4E2\"/><ellipse cx=\"112\" cy=\"356\" rx=\"22\" ry=\"16\" fill=\"#F2A65A\"/><ellipse cx=\"188\" cy=\"356\" rx=\"22\" ry=\"16\" fill=\"#F2A65A\"/><ellipse cx=\"112\" cy=\"362\" rx=\"16\" ry=\"9\" fill=\"#FFF4E2\"/><ellipse cx=\"188\" cy=\"362\" rx=\"16\" ry=\"9\" fill=\"#FFF4E2\"/><path d=\"M206 262q34-22 40-58\" stroke=\"#F2A65A\" stroke-width=\"26\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"246\" cy=\"198\" r=\"17\" fill=\"#FFF4E2\"/><path d=\"M88 262q-18 20-10 44\" stroke=\"#F2A65A\" stroke-width=\"24\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M100 220q50 26 100 0l-6 22q-44 20-88 0z\" fill=\"#2BB3A3\"/><path d=\"M132 238l18 34 18-34z\" fill=\"#2BB3A3\"/><g fill=\"#fff\"><circle cx=\"122\" cy=\"232\" r=\"3\"/><circle cx=\"150\" cy=\"242\" r=\"3\"/><circle cx=\"178\" cy=\"232\" r=\"3\"/><circle cx=\"150\" cy=\"258\" r=\"2.5\"/></g><path d=\"M84 120L74 34q40 16 54 56z\" fill=\"#E8913E\"/><path d=\"M216 120l10-86q-40 16-54 56z\" fill=\"#E8913E\"/><path d=\"M90 104l-6-52q22 10 32 34z\" fill=\"#FFC9D4\"/><path d=\"M210 104l6-52q-22 10-32 34z\" fill=\"#FFC9D4\"/><ellipse cx=\"150\" cy=\"150\" rx=\"78\" ry=\"70\" fill=\"#F2A65A\"/><path d=\"M150 96q-30 30-30 70q0 44 30 50q30-6 30-50q0-40-30-70z\" fill=\"#FFF4E2\"/><ellipse cx=\"150\" cy=\"186\" rx=\"44\" ry=\"30\" fill=\"#FFF4E2\"/><ellipse cx=\"118\" cy=\"148\" rx=\"11\" ry=\"13\" fill=\"#2B2230\"/><ellipse cx=\"182\" cy=\"148\" rx=\"11\" ry=\"13\" fill=\"#2B2230\"/><circle cx=\"122\" cy=\"143\" r=\"4\" fill=\"#fff\"/><circle cx=\"186\" cy=\"143\" r=\"4\" fill=\"#fff\"/><ellipse cx=\"150\" cy=\"176\" rx=\"13\" ry=\"9\" fill=\"#2B2230\"/><ellipse cx=\"146\" cy=\"173\" rx=\"4\" ry=\"2.5\" fill=\"#fff\" opacity=\".6\"/><path d=\"M150 185v8M132 192q18 18 36 0\" stroke=\"#2B2230\" stroke-width=\"3.5\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M144 198q6 14 12 0z\" fill=\"#FF6F8A\"/><ellipse cx=\"98\" cy=\"176\" rx=\"11\" ry=\"6\" fill=\"#FF8FA3\" opacity=\".5\"/><ellipse cx=\"202\" cy=\"176\" rx=\"11\" ry=\"6\" fill=\"#FF8FA3\" opacity=\".5\"/></svg>"},
};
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
 5:[['rain','ran','rein'],['boat','bat','beat'],['seed','sad','sod'],['coin','cone','corn'],['light','lit','late'],['book','boot','bake'],['play','plan','pray']]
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
function genSay(l){const w=pick(SAYW[l]);return {key:w,kind:'say',word:w,say:'Read this word out loud. Tap the microphone, then say it.'}}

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
  const opts=[...new Set([n,o*10+t,n+10,n-10,n+1].filter(x=>x>0&&x<100))].slice(0,3);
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
 type:{name:'Key Quest',max:5,gen:genType}
};
const BIG_GAMES=['word','phon','sight','read','story','say','spell','type','math','fact','ten','coin','clock','pat','sci','rhy'],LITTLE_GAMES=['let','rhy','puz','maze','cnt','shp','sci'];
const MIN_GRADE={type:'2'};
const norm=t=>t.toLowerCase().replace(/¢/g,'').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const split=t=>t.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean);
const SENT=new Map(),WORDS=new Set();
function addText(t){for(const s of split(t)){const k=norm(s);if(!k)continue;if(/\d/.test(k)){k.split(' ').forEach(w=>WORDS.add(w))}else if(!SENT.has(k))SENT.set(k,s)}}
function addWords(t){norm(t).split(' ').forEach(w=>w&&WORDS.add(w))}
for(const [id,g] of Object.entries(GAMES)){if(!g.gen)continue;
 for(let l=1;l<=g.max;l++)for(let i=0;i<3000;i++){const q=g.gen(l);
  addText(q.say||'');if(q.good)addText(q.good);
  if(q.word)addText(q.word);
  if(q.kind==='spell'){addText(`Yes! ${q.word.split('').join(', ')}. ${q.word}!`);addText(`Let's spell it together. ${q.word.split('').join(', ')}. ${q.word}.`)}
  if(q.opts)q.opts.forEach(o=>{if(!/<svg/.test(o.h))addText(o.v+'.');else addText(o.v+'.')});
 }}
// tappable words
Object.values(RA).flat().forEach(r=>addWords(r.q));Object.values(STORIES).flat().forEach(s=>addWords(s.t));
for(let n=0;n<=100;n++)WORDS.add(String(n));
'abcdefghijklmnopqrstuvwxyz'.split('').forEach(c=>WORDS.add(c));
const STATIC=['Almost! Try again.','Oops, try another one.','So close! Try again.','Here it is.',"Let's keep going!",'Level up!','Lightning fast!','Yes!','Great job!','You got it!','Amazing!','Good try! You can hear it, then say it again.',"Let's try that again.",'Bump! Try another way.','Oops, a wall!','Nice!','Good fit!','Try another spot.','Hooray!','And one more story!','Five bonus stars!','Story time is almost ready!','Play a game to earn a story!','Who could this be? Play a game to find out!','Hi friend! Can you find the letter B? Yay, you did it, superstar!','Hi!','Welcome back!','Ready?','What should we learn today?','Pick a game.',"Let's earn a new friend!",'Tap the arrows or the next square.','I heard you!','You have','stories saved.','story saved.'];
STATIC.forEach(addText);
PLUSH.forEach(p=>[`You found ${p.name}!`,`You made ${p.name}!`,`You got ${p.name}!`,`${p.name} says hi!`,`Help me get to ${p.name}!`,`Drag the pieces to build ${p.name}.`].forEach(addText));
['you','have','saved','story','stories','plus','minus','times','divided','by','more','in','all','cents'].forEach(w=>WORDS.add(w));
// remove words already a sentence
const out={sentences:[...SENT.values()],words:[...WORDS].filter(w=>!SENT.has(w))};
const chars=out.sentences.join(' ').length+out.words.join(' ').length;
console.log('sentences',out.sentences.length,'words',out.words.length,'chars',chars,'cost$',(chars/1000*0.08).toFixed(2));
require('fs').writeFileSync('/tmp/voice/lines.json',JSON.stringify(out,null,0));
