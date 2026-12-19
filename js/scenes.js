/* Spot the Difference scenes: one drawing, parts that can change.
   Each part: hit [cx,cy,r] in the 400x300 picture, a = normal, b = changed. */
const SCENES=[
{id:'picnic',name:'Picnic Day',
 bg:`<rect width="400" height="300" fill="#BFE6FF"/>
  <path d="M0 170q90-30 200-6t200-10v146H0z" fill="#8FD16A"/>
  <path d="M0 200q120-20 220 4t180-6v102H0z" fill="#7CC456"/>
  <rect x="44" y="96" width="22" height="104" rx="6" fill="#8D5A34"/>
  <circle cx="55" cy="84" r="44" fill="#4CAF50"/><circle cx="24" cy="108" r="26" fill="#43A047"/><circle cx="88" cy="106" r="28" fill="#43A047"/>
  <path d="M150 236l140-10 40 50-170 14z" fill="#fff"/>
  <g fill="#F06292" opacity=".85"><path d="M150 236l35-2 8 40-37 3z"/><path d="M220 231l35-2 10 41-37 3z"/><path d="M290 226l12 16-4 34-22 1z"/><path d="M168 259l38-3 6 24-40 2z" opacity=".6"/><path d="M238 254l38-3 6 23-40 3z" opacity=".6"/></g>`,
 parts:[
 {id:'sun',hit:[352,46,34],a:`<g stroke="#FFB020" stroke-width="5" stroke-linecap="round">${[0,45,90,135,180,225,270,315].map(r=>`<line x1="352" y1="14" x2="352" y2="22" transform="rotate(${r} 352 46)"/>`).join('')}</g><circle cx="352" cy="46" r="18" fill="#FFC93C"/>`,
  b:`<g stroke="#FFB020" stroke-width="5" stroke-linecap="round">${[0,90,180,270].map(r=>`<line x1="352" y1="14" x2="352" y2="22" transform="rotate(${r} 352 46)"/>`).join('')}</g><circle cx="352" cy="46" r="18" fill="#FFC93C"/>`},
 {id:'cloud',hit:[196,40,32],a:`<path d="M172 52q-12 0-12-10t13-10q3-14 20-14q13 0 18 11q16-2 18 11q8 4 4 12z" fill="#fff"/>`,b:`<path d="M182 52q-10 0-10-8t11-9q3-11 16-11q11 0 14 9q12-1 13 9q6 3 3 10z" fill="#fff"/>`},
 {id:'apples',hit:[55,88,40],a:`<circle cx="36" cy="80" r="7" fill="#E53935"/><circle cx="70" cy="66" r="7" fill="#E53935"/><circle cx="78" cy="102" r="7" fill="#E53935"/>`,b:`<circle cx="36" cy="80" r="7" fill="#E53935"/><circle cx="78" cy="102" r="7" fill="#E53935"/>`},
 {id:'bird',hit:[104,58,18],a:`<ellipse cx="104" cy="60" rx="11" ry="8" fill="#42A5F5"/><circle cx="112" cy="54" r="6" fill="#42A5F5"/><path d="M117 54l6 2-6 2z" fill="#FFA000"/><circle cx="113" cy="53" r="1.5" fill="#222"/>`,b:`<ellipse cx="104" cy="60" rx="11" ry="8" fill="#FFCA28"/><circle cx="112" cy="54" r="6" fill="#FFCA28"/><path d="M117 54l6 2-6 2z" fill="#FFA000"/><circle cx="113" cy="53" r="1.5" fill="#222"/>`},
 {id:'kite',hit:[268,70,30],a:`<path d="M268 44l18 22-18 28-18-28z" fill="#8E24AA"/><path d="M268 94q-10 20 4 40" stroke="#555" stroke-width="1.5" fill="none"/><g fill="#FF7043"><path d="M262 106l6 4-6 4z"/><path d="M262 120l6 4-6 4z"/><path d="M266 132l6 4-6 4z"/></g>`,
  b:`<path d="M268 44l18 22-18 28-18-28z" fill="#8E24AA"/><path d="M268 94q-10 20 4 40" stroke="#555" stroke-width="1.5" fill="none"/><g fill="#FF7043"><path d="M262 106l6 4-6 4z"/><path d="M266 132l6 4-6 4z"/></g>`},
 {id:'hair',hit:[128,104,18],a:`<path d="M110 108q0-26 22-26t22 26q-4-10-22-12q-18 2-22 12z" fill="#6D4C41"/>`,b:`<path d="M110 108q0-26 22-26t22 26q-4-10-22-12q-18 2-22 12z" fill="#F9A825"/>`},
 {id:'hat',hit:[132,82,26],a:`<ellipse cx="132" cy="88" rx="28" ry="7" fill="#F48FB1"/><path d="M116 88q0-20 16-20t16 20z" fill="#F48FB1"/><rect x="116" y="82" width="32" height="5" fill="#EC407A"/>`,b:`<ellipse cx="132" cy="88" rx="28" ry="7" fill="#9575CD"/><path d="M116 88q0-20 16-20t16 20z" fill="#9575CD"/><rect x="116" y="82" width="32" height="5" fill="#7E57C2"/>`},
 {id:'hatflower',hit:[146,78,10],a:`<g fill="#FFEB3B"><circle cx="146" cy="76" r="3"/><circle cx="150" cy="80" r="3"/><circle cx="146" cy="84" r="3"/><circle cx="142" cy="80" r="3"/></g><circle cx="146" cy="80" r="2.4" fill="#FB8C00"/>`,b:``},
 {id:'face',hit:[132,108,14],a:`<circle cx="132" cy="108" r="15" fill="#FFD7B5"/><circle cx="126" cy="106" r="2" fill="#333"/><circle cx="138" cy="106" r="2" fill="#333"/><path d="M127 113q5 5 10 0" stroke="#C2185B" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="122" cy="112" r="3" fill="#FF8A80" opacity=".6"/><circle cx="142" cy="112" r="3" fill="#FF8A80" opacity=".6"/>`,
  b:`<circle cx="132" cy="108" r="15" fill="#FFD7B5"/><circle cx="126" cy="106" r="2" fill="#333"/><circle cx="138" cy="106" r="2" fill="#333"/><path d="M128 114h8" stroke="#C2185B" stroke-width="2" stroke-linecap="round"/><circle cx="122" cy="112" r="3" fill="#FF8A80" opacity=".6"/><circle cx="142" cy="112" r="3" fill="#FF8A80" opacity=".6"/>`},
 {id:'shirt',hit:[132,140,20],a:`<path d="M114 124h36l6 34h-48z" fill="#4FC3F7"/><g stroke="#fff" stroke-width="3"><path d="M113 134h38M111 144h42M110 152h44"/></g>`,b:`<path d="M114 124h36l6 34h-48z" fill="#4FC3F7"/>`},
 {id:'arm',hit:[160,140,14],a:`<path d="M150 128l16 18" stroke="#FFD7B5" stroke-width="7" stroke-linecap="round"/><path d="M114 128l-12 18" stroke="#FFD7B5" stroke-width="7" stroke-linecap="round"/>`,b:`<path d="M150 128l16 18" stroke="#FFD7B5" stroke-width="7" stroke-linecap="round"/><path d="M114 128l-12 18" stroke="#FFD7B5" stroke-width="7" stroke-linecap="round"/><circle cx="167" cy="147" r="5" fill="none" stroke="#FFC107" stroke-width="2.5"/>`},
 {id:'skirt',hit:[132,166,18],a:`<path d="M110 156h44l8 18h-60z" fill="#F06292"/><g fill="#fff"><circle cx="120" cy="166" r="2"/><circle cx="132" cy="166" r="2"/><circle cx="144" cy="166" r="2"/></g>`,b:`<path d="M110 156h44l8 18h-60z" fill="#F06292"/><g fill="#fff"><circle cx="120" cy="166" r="2"/><circle cx="144" cy="166" r="2"/></g>`},
 {id:'shoes',hit:[132,198,16],a:`<path d="M124 174v20M140 174v20" stroke="#FFD7B5" stroke-width="6"/><ellipse cx="122" cy="198" rx="8" ry="4.5" fill="#E53935"/><ellipse cx="142" cy="198" rx="8" ry="4.5" fill="#E53935"/>`,b:`<path d="M124 174v20M140 174v20" stroke="#FFD7B5" stroke-width="6"/><ellipse cx="122" cy="198" rx="8" ry="4.5" fill="#1E88E5"/><ellipse cx="142" cy="198" rx="8" ry="4.5" fill="#1E88E5"/>`},
 {id:'cup',hit:[200,226,18],a:`<path d="M192 216h16l-3 22h-10z" fill="#FFEB3B" stroke="#F9A825" stroke-width="1.5"/><g><path d="M203 218l8-24" stroke="#fff" stroke-width="4"/><path d="M204.5 213l1.6-5M207.2 205l1.6-5M209.8 197.5l1-3" stroke="#E53935" stroke-width="4"/></g>`,b:`<path d="M192 216h16l-3 22h-10z" fill="#FFEB3B" stroke="#F9A825" stroke-width="1.5"/><path d="M203 218l8-24" stroke="#fff" stroke-width="4"/>`},
 {id:'sandwich',hit:[246,246,18],a:`<path d="M230 254l16-20 16 20z" fill="#F5DEB3" stroke="#C8A165" stroke-width="2"/><path d="M234 250l12-14 12 14" stroke="#66BB6A" stroke-width="3" fill="none"/>`,b:`<path d="M230 254l16-20 16 20z" fill="#F5DEB3" stroke="#C8A165" stroke-width="2"/><path d="M234 250l12-14 12 14" stroke="#FDD835" stroke-width="3" fill="none"/>`},
 {id:'apple2',hit:[290,250,14],a:`<circle cx="285" cy="254" r="8" fill="#E53935"/><circle cx="295" cy="254" r="8" fill="#E53935"/><path d="M290 246q0-6 3-9" stroke="#6D4C41" stroke-width="2" fill="none"/><path d="M292 240q7-5 11 0q-6 4-11 0z" fill="#43A047"/>`,b:`<circle cx="285" cy="254" r="8" fill="#E53935"/><circle cx="295" cy="254" r="8" fill="#E53935"/><path d="M290 246q0-6 3-9" stroke="#6D4C41" stroke-width="2" fill="none"/>`},
 {id:'dog',hit:[340,196,30],a:`<ellipse cx="340" cy="200" rx="24" ry="14" fill="#fff" stroke="#ccc"/><circle cx="364" cy="186" r="12" fill="#fff" stroke="#ccc"/><ellipse cx="372" cy="182" rx="4" ry="9" fill="#6D4C41"/><circle cx="368" cy="185" r="1.8" fill="#222"/><circle cx="376" cy="190" r="2.4" fill="#222"/><g fill="#6D4C41"><circle cx="330" cy="196" r="5"/><circle cx="344" cy="204" r="4"/><circle cx="350" cy="194" r="3.5"/></g><path d="M322 212v8M336 213v8M346 213v8M356 212v8" stroke="#ddd" stroke-width="5" stroke-linecap="round"/><path d="M316 196q-8-6-6-14" stroke="#ccc" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M356 194q8 4 16 0" stroke="#E53935" stroke-width="3" fill="none"/>`,
  b:`<ellipse cx="340" cy="200" rx="24" ry="14" fill="#fff" stroke="#ccc"/><circle cx="364" cy="186" r="12" fill="#fff" stroke="#ccc"/><ellipse cx="372" cy="182" rx="4" ry="9" fill="#6D4C41"/><circle cx="368" cy="185" r="1.8" fill="#222"/><circle cx="376" cy="190" r="2.4" fill="#222"/><g fill="#6D4C41"><circle cx="330" cy="196" r="5"/><circle cx="350" cy="194" r="3.5"/></g><path d="M322 212v8M336 213v8M346 213v8M356 212v8" stroke="#ddd" stroke-width="5" stroke-linecap="round"/><path d="M316 196q-8-6-6-14" stroke="#ccc" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M356 194q8 4 16 0" stroke="#E53935" stroke-width="3" fill="none"/>`},
 {id:'flower',hit:[36,236,16],a:`<path d="M36 252v-14" stroke="#2E7D32" stroke-width="3"/>${[0,72,144,216,288].map(r=>`<ellipse cx="36" cy="226" rx="5" ry="8" fill="#FF7043" transform="rotate(${r} 36 234)"/>`).join('')}<circle cx="36" cy="234" r="4" fill="#FFEB3B"/>`,
  b:`<path d="M36 252v-14" stroke="#2E7D32" stroke-width="3"/>${[0,72,144,216,288].map(r=>`<ellipse cx="36" cy="226" rx="5" ry="8" fill="#AB47BC" transform="rotate(${r} 36 234)"/>`).join('')}<circle cx="36" cy="234" r="4" fill="#FFEB3B"/>`},
 {id:'butterfly',hit:[86,176,14],a:`<g transform="translate(86 176)"><ellipse cx="-6" cy="-3" rx="7" ry="5" fill="#FFB74D"/><ellipse cx="6" cy="-3" rx="7" ry="5" fill="#FFB74D"/><ellipse cx="-5" cy="5" rx="5" ry="4" fill="#FFB74D"/><ellipse cx="5" cy="5" rx="5" ry="4" fill="#FFB74D"/><rect x="-1.2" y="-7" width="2.4" height="15" rx="1" fill="#333"/></g>`,b:``},
 {id:'basket',hit:[326,248,22],a:`<path d="M306 240h40l-5 24h-30z" fill="#C8A165"/><path d="M306 248h40M308 256h36" stroke="#A1887F" stroke-width="2"/><path d="M312 240q14-22 28 0" stroke="#8D6E63" stroke-width="4" fill="none"/>`,b:`<path d="M306 240h40l-5 24h-30z" fill="#C8A165"/><path d="M306 248h40M308 256h36" stroke="#A1887F" stroke-width="2"/>`}
 ]},
{id:'stage',name:'Star Stage',
 bg:`<rect width="400" height="300" fill="#2A1B5C"/>
  <path d="M60 0l-40 230h70zM340 0l40 230h-70z" fill="#FFF59D" opacity=".18"/>
  <rect x="0" y="210" width="400" height="90" fill="#5E35B1"/><rect x="0" y="206" width="400" height="10" fill="#9575CD"/>
  <path d="M0 0h400v26q-20 14-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill="#C2185B"/>
  <rect x="20" y="150" width="46" height="60" rx="6" fill="#263238"/><circle cx="43" cy="168" r="10" fill="#455A64"/><circle cx="43" cy="194" r="12" fill="#455A64"/>
  <rect x="334" y="150" width="46" height="60" rx="6" fill="#263238"/><circle cx="357" cy="168" r="10" fill="#455A64"/><circle cx="357" cy="194" r="12" fill="#455A64"/>`,
 parts:[
 {id:'moon',hit:[340,60,22],a:`<path d="M346 40a20 20 0 1 0 14 34a16 16 0 0 1-14-34z" fill="#FFF59D"/>`,b:`<circle cx="340" cy="60" r="18" fill="#FFF59D"/>`},
 {id:'stars',hit:[110,56,34],a:`<g fill="#FFF176"><path d="M90 40l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/><path d="M128 60l2 5 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z"/><path d="M104 74l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z"/></g>`,b:`<g fill="#FFF176"><path d="M90 40l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/><path d="M104 74l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z"/></g>`},
 {id:'banner',hit:[200,46,40],a:`<rect x="156" y="34" width="88" height="24" rx="6" fill="#FF4081"/><g fill="#fff"><circle cx="172" cy="46" r="3"/><circle cx="186" cy="46" r="3"/><circle cx="200" cy="46" r="3"/><circle cx="214" cy="46" r="3"/><circle cx="228" cy="46" r="3"/></g>`,b:`<rect x="156" y="34" width="88" height="24" rx="6" fill="#FF4081"/><g fill="#fff"><circle cx="172" cy="46" r="3"/><circle cx="186" cy="46" r="3"/><circle cx="214" cy="46" r="3"/><circle cx="228" cy="46" r="3"/></g>`},
 {id:'hair2',hit:[200,104,28],a:`<path d="M176 112q-4-36 24-38t26 38l6 50h-16l-4-40h-24l-4 40h-16z" fill="#7E57C2"/>`,b:`<path d="M176 112q-4-36 24-38t26 38l6 50h-16l-4-40h-24l-4 40h-16z" fill="#26A69A"/>`},
 {id:'face2',hit:[200,108,14],a:`<circle cx="200" cy="108" r="16" fill="#FFE0C7"/><circle cx="194" cy="106" r="2.2" fill="#333"/><circle cx="206" cy="106" r="2.2" fill="#333"/><path d="M195 114q5 5 10 0" stroke="#C2185B" stroke-width="2" fill="none" stroke-linecap="round"/>`,b:`<circle cx="200" cy="108" r="16" fill="#FFE0C7"/><circle cx="194" cy="106" r="2.2" fill="#333"/><path d="M203 106h6" stroke="#333" stroke-width="2" stroke-linecap="round"/><path d="M195 114q5 5 10 0" stroke="#C2185B" stroke-width="2" fill="none" stroke-linecap="round"/>`},
 {id:'bow',hit:[200,82,12],a:`<path d="M200 82l-10-6v12zM200 82l10-6v12z" fill="#FFEB3B"/><circle cx="200" cy="82" r="3" fill="#FBC02D"/>`,b:`<path d="M200 82l-10-6v12zM200 82l10-6v12z" fill="#FF5252"/><circle cx="200" cy="82" r="3" fill="#D32F2F"/>`},
 {id:'earring',hit:[184,118,8],a:`<path d="M184 116l1.5 3 3 .4-2.2 2 .6 3-2.9-1.5-2.9 1.5.6-3-2.2-2 3-.4z" fill="#FFD54F"/>`,b:``},
 {id:'top',hit:[200,144,20],a:`<path d="M184 124h32l4 36h-40z" fill="#EC407A"/><g fill="#FFF59D"><circle cx="192" cy="134" r="2"/><circle cx="206" cy="132" r="2"/><circle cx="200" cy="146" r="2"/><circle cx="210" cy="152" r="2"/></g>`,b:`<path d="M184 124h32l4 36h-40z" fill="#EC407A"/>`},
 {id:'mic',hit:[232,124,16],a:`<path d="M216 132l14-10" stroke="#FFE0C7" stroke-width="6" stroke-linecap="round"/><rect x="228" y="112" width="5" height="16" rx="2" fill="#424242" transform="rotate(30 230 120)"/><circle cx="234" cy="112" r="6" fill="#BDBDBD"/>`,b:`<path d="M216 132l14-10" stroke="#FFE0C7" stroke-width="6" stroke-linecap="round"/><rect x="228" y="112" width="5" height="16" rx="2" fill="#424242" transform="rotate(30 230 120)"/><circle cx="234" cy="112" r="6" fill="#F06292"/>`},
 {id:'skirt2',hit:[200,168,20],a:`<path d="M180 160h40l10 20h-60z" fill="#212121"/><path d="M180 164h40" stroke="#FFD54F" stroke-width="3"/>`,b:`<path d="M180 160h40l10 20h-60z" fill="#212121"/>`},
 {id:'boots',hit:[200,198,16],a:`<rect x="186" y="180" width="10" height="22" rx="3" fill="#fff"/><rect x="204" y="180" width="10" height="22" rx="3" fill="#fff"/>`,b:`<rect x="186" y="180" width="10" height="22" rx="3" fill="#FF80AB"/><rect x="204" y="180" width="10" height="22" rx="3" fill="#FF80AB"/>`},
 {id:'guitar',hit:[300,170,30],a:`<g transform="rotate(-30 300 172)"><ellipse cx="300" cy="186" rx="16" ry="18" fill="#FF7043"/><circle cx="300" cy="184" r="5" fill="#3E2723"/><rect x="297" y="140" width="6" height="40" fill="#5D4037"/><rect x="294" y="132" width="12" height="10" rx="2" fill="#3E2723"/></g>`,b:`<g transform="rotate(-30 300 172)"><ellipse cx="300" cy="186" rx="16" ry="18" fill="#29B6F6"/><circle cx="300" cy="184" r="5" fill="#3E2723"/><rect x="297" y="140" width="6" height="40" fill="#5D4037"/><rect x="294" y="132" width="12" height="10" rx="2" fill="#3E2723"/></g>`},
 {id:'drum',hit:[106,186,26],a:`<ellipse cx="106" cy="176" rx="24" ry="8" fill="#ECEFF1"/><path d="M82 176v26q24 12 48 0v-26q-24 12-48 0z" fill="#E53935"/><path d="M86 180l10 22M126 180l-10 22M106 184v20" stroke="#FFD54F" stroke-width="2"/>`,b:`<ellipse cx="106" cy="176" rx="24" ry="8" fill="#ECEFF1"/><path d="M82 176v26q24 12 48 0v-26q-24 12-48 0z" fill="#E53935"/>`},
 {id:'note',hit:[150,90,14],a:`<path d="M146 98v-18l12-3v16" stroke="#80DEEA" stroke-width="3" fill="none"/><circle cx="143" cy="98" r="4" fill="#80DEEA"/><circle cx="155" cy="94" r="4" fill="#80DEEA"/>`,b:`<path d="M146 98v-18" stroke="#80DEEA" stroke-width="3" fill="none"/><circle cx="143" cy="98" r="4" fill="#80DEEA"/>`},
 {id:'sticks',hit:[200,256,60],a:`${[150,180,210,240].map((x,i)=>`<path d="M${x} 270l${i%2?6:-6}-24" stroke="${['#69F0AE','#FF80AB','#FFFF8D','#82B1FF'][i]}" stroke-width="5" stroke-linecap="round"/>`).join('')}`,b:`${[150,180,210,240].map((x,i)=>`<path d="M${x} 270l${i%2?6:-6}-24" stroke="${['#69F0AE','#FF80AB','#69F0AE','#82B1FF'][i]}" stroke-width="5" stroke-linecap="round"/>`).join('')}`},
 {id:'heads',hit:[200,284,80],a:`<g fill="#311B92">${[120,160,200,240,280].map(x=>`<circle cx="${x}" cy="290" r="16"/>`).join('')}</g>`,b:`<g fill="#311B92">${[120,160,240,280].map(x=>`<circle cx="${x}" cy="290" r="16"/>`).join('')}</g>`},
 {id:'lamp',hit:[60,30,14],a:`<rect x="50" y="22" width="20" height="14" rx="3" fill="#90A4AE"/><circle cx="60" cy="38" r="5" fill="#FFF59D"/>`,b:`<rect x="50" y="22" width="20" height="14" rx="3" fill="#90A4AE"/><circle cx="60" cy="38" r="5" fill="#EF5350"/>`},
 {id:'confetti',hit:[300,80,26],a:`<g><rect x="290" y="70" width="6" height="3" fill="#FF4081" transform="rotate(20 293 71)"/><rect x="306" y="84" width="6" height="3" fill="#69F0AE" transform="rotate(-30 309 85)"/><rect x="296" y="96" width="6" height="3" fill="#FFD740"/><rect x="314" y="64" width="6" height="3" fill="#40C4FF"/></g>`,b:`<g><rect x="290" y="70" width="6" height="3" fill="#FF4081" transform="rotate(20 293 71)"/><rect x="296" y="96" width="6" height="3" fill="#FFD740"/></g>`}
 ]}
];

/* More scenes (Dec 19). "busy" is extra clutter shown on levels 3-4. */
SCENES.push(...(()=>{
const star=(x,y,r,f)=>{let d='';for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)}return `<path d="${d}z" fill="${f}"/>`};
const flower=(x,y,c)=>`<g fill="${c}">${[0,72,144,216,288].map(a=>`<circle cx="${(x+6*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(y+6*Math.sin(a*Math.PI/180)).toFixed(1)}" r="5"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="3.5" fill="#FFD54F"/>`;
const flake=(x,y,s)=>`<g stroke="#fff" stroke-width="2.4" stroke-linecap="round">${[0,60,120].map(a=>`<line x1="${x}" y1="${y-s}" x2="${x}" y2="${y+s}" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>`;
const heart=(x,y,s,f)=>`<path d="M${x} ${y+s*.9}C${x-s*1.6} ${y-s*.2} ${x-s*.7} ${y-s*1.3} ${x} ${y-s*.4}C${x+s*.7} ${y-s*1.3} ${x+s*1.6} ${y-s*.2} ${x} ${y+s*.9}z" fill="${f}"/>`;
const hands=(x,y,h,m)=>`<g stroke="#4E342E" stroke-width="3" stroke-linecap="round"><line x1="${x}" y1="${y}" x2="${x+9*Math.sin(h)}" y2="${y-9*Math.cos(h)}"/><line x1="${x}" y1="${y}" x2="${x+13*Math.sin(m)}" y2="${y-13*Math.cos(m)}"/></g>`;
const fish=(x,y,s,c,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"><ellipse cx="0" cy="0" rx="10" ry="6" fill="${c}"/><path d="M8 0l8-6v12z" fill="${c}"/><circle cx="-5" cy="-1.5" r="1.4" fill="#222"/></g>`;
return [
/* ---------------- ice castle ---------------- */
{id:'castle',name:'Ice Castle',
 bg:`<rect width="400" height="300" fill="#E3E8FF"/>
 <path d="M0 228q100-14 200 0t200 0v72H0z" fill="#fff"/><path d="M0 250q120-10 230 4t170-4v50H0z" fill="#EEF4FB"/>
 <ellipse cx="250" cy="272" rx="40" ry="12" fill="#9FD8F5"/>
 <rect x="150" y="100" width="100" height="130" fill="#C9D9FF" stroke="#9FB4F0" stroke-width="3"/>
 <g fill="#C9D9FF" stroke="#9FB4F0" stroke-width="3">${[150,172,194,216,238].map(x=>`<rect x="${x}" y="90" width="12" height="12"/>`).join('')}</g>
 <rect x="180" y="58" width="40" height="44" fill="#B8CBFF" stroke="#9FB4F0" stroke-width="3"/>
 <path d="M176 60L200 22L224 60z" fill="#8E7CE8"/><line x1="200" y1="22" x2="200" y2="6" stroke="#666" stroke-width="2"/>
 <rect x="118" y="80" width="38" height="150" fill="#C9D9FF" stroke="#9FB4F0" stroke-width="3"/>
 <rect x="244" y="80" width="38" height="150" fill="#C9D9FF" stroke="#9FB4F0" stroke-width="3"/>
 <path d="M238 82L263 40L288 82z" fill="#8E7CE8"/>
 <rect x="131" y="112" width="12" height="18" rx="6" fill="#5C6BC0"/><rect x="257" y="112" width="12" height="18" rx="6" fill="#5C6BC0"/>
 <path d="M324 150q-2 30-6 40" stroke="#FFE38A" stroke-width="7" stroke-linecap="round" fill="none"/>
 <circle cx="335" cy="150" r="13" fill="#FFE0CC"/><path d="M321 150q0-18 14-18t14 18q-4-9-14-10q-10 1-14 10z" fill="#FFE38A"/>
 <circle cx="330" cy="151" r="1.8" fill="#333"/><circle cx="340" cy="151" r="1.8" fill="#333"/><path d="M331 157q4 3 8 0" stroke="#C2185B" stroke-width="1.6" fill="none"/>
 <path d="M343 172l17 16" stroke="#FFE0CC" stroke-width="5" stroke-linecap="round"/><line x1="360" y1="190" x2="368" y2="170" stroke="#B39DDB" stroke-width="3"/>
 <ellipse cx="325" cy="252" rx="7" ry="4" fill="#7E57C2"/><ellipse cx="346" cy="252" rx="7" ry="4" fill="#7E57C2"/>
 <ellipse cx="96" cy="236" rx="22" ry="14" fill="#66BB6A"/>`,
 busy:`<g fill="#fff" opacity=".9">${[[20,20],[110,52],[300,20],[388,96],[232,46],[14,180]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>
 <path d="M12 232l14-40 14 40z" fill="#2E7D32"/><path d="M372 232l12-34 12 34z" fill="#2E7D32"/>
 <g fill="#B3E5FC">${[[170,250],[300,282],[140,290]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="3"/>`).join('')}</g>`,
 parts:[
 {id:'flag',hit:[208,11,12],a:`<path d="M200 6L218 11L200 16z" fill="#EC407A"/>`,b:`<path d="M200 6L218 11L200 16z" fill="#43A047"/>`},
 {id:'roofL',hit:[137,64,22],a:`<path d="M112 82L137 40L162 82z" fill="#8E7CE8"/>`,b:`<path d="M112 82L137 40L162 82z" fill="#26A69A"/>`},
 {id:'ball',hit:[263,38,10],a:`<circle cx="263" cy="38" r="5" fill="#FFC93C"/>`,b:``},
 {id:'windows',hit:[200,128,28],a:`<g fill="#5C6BC0">${[172,194,216].map(x=>`<rect x="${x}" y="118" width="12" height="18" rx="6"/>`).join('')}</g>`,b:`<g fill="#5C6BC0">${[172,216].map(x=>`<rect x="${x}" y="118" width="12" height="18" rx="6"/>`).join('')}</g>`},
 {id:'bunting',hit:[200,160,30],a:`<path d="M156 150Q200 170 244 150" stroke="#888" stroke-width="1.5" fill="none"/>${[[166,155,'#EC407A'],[183,160,'#FFC93C'],[200,161,'#42A5F5'],[217,160,'#EC407A'],[234,155,'#FFC93C']].map(([x,y,c])=>`<path d="M${x-6} ${y}h12l-6 11z" fill="${c}"/>`).join('')}`,b:`<path d="M156 150Q200 170 244 150" stroke="#888" stroke-width="1.5" fill="none"/>${[[166,155,'#EC407A'],[183,160,'#FFC93C'],[217,160,'#EC407A'],[234,155,'#FFC93C']].map(([x,y,c])=>`<path d="M${x-6} ${y}h12l-6 11z" fill="${c}"/>`).join('')}`},
 {id:'door',hit:[200,208,22],a:`<path d="M184 230v-26a16 16 0 0 1 32 0v26z" fill="#7E57C2"/><circle cx="210" cy="216" r="2" fill="#FFC93C"/>`,b:`<path d="M184 230v-26a16 16 0 0 1 32 0v26z" fill="#EC407A"/><circle cx="210" cy="216" r="2" fill="#FFC93C"/>`},
 {id:'dress',hit:[335,215,30],a:`<path d="M326 166h18l18 84h-54z" fill="#81D4FA"/>`,b:`<path d="M326 166h18l18 84h-54z" fill="#CE93D8"/>`},
 {id:'hem',hit:[335,242,14],a:`<g fill="#fff">${[318,335,352].map(x=>`<circle cx="${x}" cy="242" r="2.6"/>`).join('')}</g>`,b:`<g fill="#fff">${[318,352].map(x=>`<circle cx="${x}" cy="242" r="2.6"/>`).join('')}</g>`},
 {id:'necklace',hit:[335,171,8],a:`<circle cx="335" cy="171" r="3" fill="#EC407A"/>`,b:``},
 {id:'crown',hit:[335,132,12],a:`<path d="M326 136l2-9 4 5 3-7 3 7 4-5 2 9z" fill="#FFC93C"/>`,b:`<path d="M326 136l2-9 7 6 7-6 2 9z" fill="#FFC93C"/>`},
 {id:'ribbon',hit:[320,180,9],a:`<path d="M314 176l6 4-6 4zM326 176l-6 4 6 4z" fill="#EC407A"/>`,b:`<path d="M314 176l6 4-6 4zM326 176l-6 4 6 4z" fill="#66BB6A"/>`},
 {id:'wand',hit:[369,166,12],a:star(369,166,9,'#FFC93C'),b:heart(369,166,6,'#EC407A')},
 {id:'snow',hit:[60,115,34],a:flake(35,105,8)+flake(70,92,7)+flake(85,138,8),b:flake(35,105,8)+flake(85,138,8)},
 {id:'rainbow',hit:[345,66,36],a:`<g fill="none" stroke-width="5">${['#EF5350','#FFB74D','#FFF176','#81C784'].map((c,i)=>`<path d="M${308+i*5} 84a${37-i*5} ${37-i*5} 0 0 1 ${74-i*10} 0" stroke="${c}"/>`).join('')}</g>`,b:`<g fill="none" stroke-width="5">${['#EF5350','#FFF176','#81C784'].map((c,i)=>`<path d="M${308+i*5} 84a${37-i*5} ${37-i*5} 0 0 1 ${74-i*10} 0" stroke="${c}"/>`).join('')}</g>`},
 {id:'cloud',hit:[62,34,26],a:`<path d="M40 46q-12 0-12-9t13-9q3-13 19-13q13 0 17 10q15-1 16 10q7 4 4 11z" fill="#fff"/>`,b:`<path d="M48 46q-10 0-10-7t11-8q3-10 15-10q10 0 13 8q11 0 12 9q5 3 3 8z" fill="#fff"/>`},
 {id:'berries',hit:[96,234,20],a:`<g fill="#E53935">${[[86,230],[100,226],[106,240],[90,242]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,b:``},
 {id:'flowers',hit:[40,258,22],a:flower(26,256,'#F48FB1')+flower(48,264,'#CE93D8')+flower(60,250,'#F48FB1'),b:flower(26,256,'#F48FB1')+flower(48,264,'#FFB74D')+flower(60,250,'#F48FB1')},
 {id:'duck',hit:[250,264,14],a:`<ellipse cx="250" cy="268" rx="10" ry="6" fill="#FFEB3B"/><circle cx="257" cy="260" r="5" fill="#FFEB3B"/><path d="M261 259l5 2-5 2z" fill="#FF9800"/>`,b:`<ellipse cx="250" cy="268" rx="10" ry="6" fill="#fff"/><circle cx="257" cy="260" r="5" fill="#fff"/><path d="M261 259l5 2-5 2z" fill="#FF9800"/>`}
 ]},
/* ---------------- beach ---------------- */
{id:'beach',name:'Sunny Beach',
 bg:`<rect width="400" height="300" fill="#A7E0FF"/><rect y="118" width="400" height="70" fill="#4FC3F7"/>
 <g stroke="#B3E5FC" stroke-width="2" fill="none"><path d="M20 140q10-6 20 0t20 0"/><path d="M260 160q10-6 20 0t20 0"/><path d="M120 170q10-6 20 0t20 0"/></g>
 <path d="M0 182q100-14 200 0t200-4v122H0z" fill="#FFE0A3"/>
 <path d="M300 128l-16-4h34z" fill="#8D6E63"/><line x1="300" y1="124" x2="300" y2="80" stroke="#6D4C41" stroke-width="2"/>
 <path d="M382 232q-4-60-14-118" stroke="#A1887F" stroke-width="9" fill="none"/>
 <g fill="#43A047"><path d="M368 108q-30-6-40 14q22-10 40-8z"/><path d="M368 108q26-14 32 6q-18-8-32-2z"/><path d="M368 108q-14-26-36-20q22 4 32 22z"/></g>
 <line x1="90" y1="160" x2="96" y2="236" stroke="#8D6E63" stroke-width="3"/>
 <path d="M246 236h48v-22l-6 0v-8h-8v8h-6v-14h-8v14h-6v-8h-8v8h-6z" fill="#F6C66B"/><line x1="268" y1="192" x2="268" y2="180" stroke="#6D4C41" stroke-width="1.5"/>
 <circle cx="160" cy="178" r="12" fill="#C68B59"/><path d="M147 176q0-16 13-16t13 16q-4-8-13-8t-13 8z" fill="#3E2723"/>
 <path d="M155 184q5 4 10 0" stroke="#5D4037" stroke-width="1.6" fill="none"/>
 <path d="M154 225v16M166 225v16" stroke="#C68B59" stroke-width="5" stroke-linecap="round"/><path d="M150 196l-10 16M170 196l10 16" stroke="#C68B59" stroke-width="5" stroke-linecap="round"/>`,
 busy:`<g fill="#F48FB1">${[[30,290],[120,286],[330,292]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
 <g fill="#E8C27E">${[[210,272],[222,262],[234,272],[246,262]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="5"/>`).join('')}</g>
 <path d="M360 140l-8-3h16z" fill="#fff"/><line x1="360" y1="137" x2="360" y2="124" stroke="#999"/><path d="M361 125v10l6-2z" fill="#fff"/>
 <g fill="#fff" opacity=".8"><circle cx="200" cy="20" r="2"/><circle cx="380" cy="30" r="2"/></g>`,
 parts:[
 {id:'sun',hit:[50,42,28],a:`<circle cx="50" cy="42" r="20" fill="#FFD54F"/><path d="M42 48q8 6 16 0" stroke="#E65100" stroke-width="2" fill="none"/><circle cx="43" cy="38" r="2" fill="#E65100"/><circle cx="57" cy="38" r="2" fill="#E65100"/>`,b:`<circle cx="50" cy="42" r="20" fill="#FFD54F"/><path d="M42 48q8 6 16 0" stroke="#E65100" stroke-width="2" fill="none"/><rect x="37" y="34" width="11" height="7" rx="3" fill="#222"/><rect x="52" y="34" width="11" height="7" rx="3" fill="#222"/><line x1="48" y1="37" x2="52" y2="37" stroke="#222" stroke-width="2"/>`},
 {id:'cloud',hit:[150,36,26],a:`<path d="M128 48q-12 0-12-9t13-9q3-13 19-13q13 0 17 10q15-1 16 10q7 4 4 11z" fill="#fff"/>`,b:`<path d="M134 48q-10 0-10-8t11-8q3-10 15-10q11 0 13 9q12 0 12 9q4 4 2 8z" fill="#fff"/>`},
 {id:'gull',hit:[222,64,20],a:`<path d="M206 64q8-8 16 0q8-8 16 0" stroke="#455A64" stroke-width="2.5" fill="none"/>`,b:`<path d="M206 64q8-8 16 0q8-8 16 0" stroke="#455A64" stroke-width="2.5" fill="none"/><path d="M226 82q5-5 10 0q5-5 10 0" stroke="#455A64" stroke-width="2" fill="none"/>`},
 {id:'sail',hit:[306,100,24],a:`<path d="M302 82v38h22z" fill="#fff"/><path d="M302 104h12l4 6h-16z" fill="#E53935"/>`,b:`<path d="M302 82v38h22z" fill="#fff"/>`},
 {id:'fish',hit:[228,146,14],a:`<path d="M216 158q12-26 26-6" stroke="#B3E5FC" stroke-width="1.5" fill="none" stroke-dasharray="2 3"/>${fish(228,142,1,'#FF7043')}`,b:`<path d="M216 158q12-26 26-6" stroke="#B3E5FC" stroke-width="1.5" fill="none" stroke-dasharray="2 3"/>${fish(228,142,1,'#AB47BC')}`},
 {id:'umbrella',hit:[90,150,36],a:`<path d="M46 162a44 30 0 0 1 88 0z" fill="#fff"/><path d="M46 162a44 30 0 0 1 22-26l12 26zM90 132l10 30h-20zM112 136a44 30 0 0 1 22 26h-34z" fill="#E53935"/>`,b:`<path d="M46 162a44 30 0 0 1 88 0z" fill="#fff"/><path d="M46 162a44 30 0 0 1 22-26l12 26zM112 136a44 30 0 0 1 22 26h-34z" fill="#E53935"/><path d="M90 132l10 30h-20z" fill="#1E88E5"/>`},
 {id:'coconuts',hit:[368,116,14],a:`<g fill="#6D4C41"><circle cx="362" cy="114" r="5"/><circle cx="372" cy="117" r="5"/><circle cx="367" cy="124" r="5"/></g>`,b:`<g fill="#6D4C41"><circle cx="362" cy="114" r="5"/><circle cx="372" cy="117" r="5"/></g>`},
 {id:'suit',hit:[160,208,20],a:`<path d="M149 192h22l3 34h-28z" fill="#EC407A"/><g fill="#fff">${[[155,202],[165,208],[156,216]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`,b:`<path d="M149 192h22l3 34h-28z" fill="#EC407A"/>`},
 {id:'glasses',hit:[160,176,9],a:`<g fill="#FFEB3B" stroke="#333" stroke-width="1"><circle cx="155" cy="176" r="3.5"/><circle cx="165" cy="176" r="3.5"/></g>`,b:``},
 {id:'towel',hit:[90,254,30],a:`<rect x="55" y="238" width="70" height="32" rx="3" fill="#FFF"/><g fill="#26C6DA">${[60,82,104].map(x=>`<rect x="${x}" y="238" width="10" height="32"/>`).join('')}</g>`,b:`<rect x="55" y="238" width="70" height="32" rx="3" fill="#FFF"/><g fill="#26C6DA">${[60,104].map(x=>`<rect x="${x}" y="238" width="10" height="32"/>`).join('')}</g>`},
 {id:'bucket',hit:[192,252,16],a:`<path d="M182 242h20l-3 22h-14z" fill="#E53935"/><path d="M182 242q10-14 20 0" stroke="#555" stroke-width="1.5" fill="none"/>`,b:`<path d="M182 242h20l-3 22h-14z" fill="#43A047"/><path d="M182 242q10-14 20 0" stroke="#555" stroke-width="1.5" fill="none"/>`},
 {id:'shovel',hit:[216,250,12],a:`<line x1="212" y1="238" x2="216" y2="256" stroke="#FFC107" stroke-width="3"/><path d="M211 254h11l-3 10h-5z" fill="#FFC107"/>`,b:`<line x1="212" y1="238" x2="216" y2="256" stroke="#1E88E5" stroke-width="3"/><path d="M211 254h11l-3 10h-5z" fill="#1E88E5"/>`},
 {id:'cflag',hit:[272,184,10],a:`<path d="M268 180h10l-10 5z" fill="#E53935"/>`,b:`<path d="M268 180h10l-10 5z" fill="#FFEB3B"/>`},
 {id:'ball',hit:[322,210,16],a:`<circle cx="322" cy="210" r="13" fill="#fff"/><path d="M322 197a13 13 0 0 1 0 26q-8-13 0-26z" fill="#E53935"/><path d="M322 197a13 13 0 0 0 0 26q8-13 0-26z" fill="#1E88E5"/>`,b:`<circle cx="322" cy="210" r="13" fill="#fff"/><path d="M322 197a13 13 0 0 1 0 26q-8-13 0-26z" fill="#E53935"/><path d="M322 197a13 13 0 0 0 0 26q8-13 0-26z" fill="#43A047"/>`},
 {id:'crab',hit:[348,262,22],a:`<ellipse cx="348" cy="266" rx="14" ry="9" fill="#F4511E"/><path d="M334 262l-8-10M362 262l8-10" stroke="#F4511E" stroke-width="3"/><circle cx="325" cy="250" r="5" fill="#F4511E"/><circle cx="371" cy="250" r="5" fill="#F4511E"/><circle cx="344" cy="260" r="1.6" fill="#222"/><circle cx="352" cy="260" r="1.6" fill="#222"/>`,b:`<ellipse cx="348" cy="266" rx="14" ry="9" fill="#F4511E"/><path d="M334 266l-10 4M362 262l8-10" stroke="#F4511E" stroke-width="3"/><circle cx="322" cy="271" r="5" fill="#F4511E"/><circle cx="371" cy="250" r="5" fill="#F4511E"/><circle cx="344" cy="260" r="1.6" fill="#222"/><circle cx="352" cy="260" r="1.6" fill="#222"/>`},
 {id:'starfish',hit:[150,276,14],a:star(150,276,11,'#FF8A65'),b:star(150,276,11,'#F06292')},
 {id:'shell',hit:[244,286,10],a:`<path d="M236 290a8 8 0 0 1 16 0z" fill="#F8BBD0"/><path d="M244 290v-7M240 290l-2-5M248 290l2-5" stroke="#EC407A" stroke-width="1"/>`,b:`<path d="M236 290a8 8 0 0 1 16 0z" fill="#fff"/><path d="M244 290v-7M240 290l-2-5M248 290l2-5" stroke="#90A4AE" stroke-width="1"/>`}
 ]},
/* ---------------- bedroom ---------------- */
{id:'bedroom',name:'Cozy Bedroom',
 bg:`<rect width="400" height="300" fill="#FCE4EC"/><rect y="226" width="400" height="74" fill="#D7B899"/>
 <g stroke="#C9A57F" stroke-width="2">${[50,110,170,230,290,350].map(x=>`<line x1="${x}" y1="226" x2="${x-20}" y2="300"/>`).join('')}</g>
 <rect x="250" y="30" width="100" height="90" rx="4" fill="#283593" stroke="#fff" stroke-width="5"/><line x1="300" y1="30" x2="300" y2="120" stroke="#fff" stroke-width="4"/>
 <rect x="335" y="26" width="20" height="96" rx="6" fill="#F48FB1"/>
 <rect x="20" y="118" width="14" height="112" rx="4" fill="#8D6E63"/><rect x="20" y="118" width="150" height="20" rx="8" fill="#A1887F"/>
 <rect x="24" y="186" width="150" height="42" rx="6" fill="#fff"/>
 <circle cx="140" cy="162" r="13" fill="#C69C6D"/><ellipse cx="140" cy="182" rx="12" ry="10" fill="#C69C6D"/><ellipse cx="140" cy="166" rx="5" ry="4" fill="#E8CBA8"/><circle cx="136" cy="158" r="1.6" fill="#222"/><circle cx="144" cy="158" r="1.6" fill="#222"/>
 <rect x="185" y="172" width="42" height="58" rx="4" fill="#BCAAA4"/><line x1="185" y1="200" x2="227" y2="200" stroke="#8D6E63" stroke-width="2"/><circle cx="206" cy="188" r="2" fill="#6D4C41"/>
 <line x1="206" y1="150" x2="206" y2="172" stroke="#6D4C41" stroke-width="3"/>
 <rect x="285" y="160" width="86" height="6" fill="#8D6E63"/>
 <circle cx="200" cy="60" r="18" fill="#fff" stroke="#8D6E63" stroke-width="3"/>
 <rect x="76" y="46" width="48" height="44" fill="#fff" stroke="#FFB74D" stroke-width="5"/>
 <ellipse cx="90" cy="270" rx="24" ry="11" fill="#9E9E9E"/><circle cx="68" cy="262" r="10" fill="#9E9E9E"/><path d="M61 255l2-9 5 6zM72 252l4-7 2 9z" fill="#9E9E9E"/><path d="M63 263q3 2 6 0" stroke="#333" stroke-width="1.4" fill="none"/>`,
 busy:`<g fill="#F8BBD0">${[[30,30],[60,110],[150,30],[230,110],[380,140],[250,150]].map(([x,y])=>heart(x,y,4,'#F8BBD0')).join('')}</g>
 <rect x="232" y="252" width="16" height="10" rx="3" fill="#FFB74D"/><circle cx="380" cy="290" r="6" fill="#42A5F5"/><path d="M196 288l14-4 4 8z" fill="#66BB6A"/>`,
 parts:[
 {id:'moon',hit:[322,52,14],a:`<path d="M328 42a12 12 0 1 0 0 20a9 9 0 1 1 0-20z" fill="#FFF59D"/>`,b:`<circle cx="322" cy="52" r="10" fill="#FFF59D"/>`},
 {id:'stars',hit:[278,82,26],a:star(266,48,5,'#FFF59D')+star(284,96,5,'#FFF59D')+star(318,100,5,'#FFF59D'),b:star(266,48,5,'#FFF59D')+star(318,100,5,'#FFF59D')},
 {id:'curtain',hit:[246,76,16],a:`<rect x="238" y="26" width="20" height="96" rx="6" fill="#F48FB1"/>`,b:`<rect x="238" y="26" width="20" height="96" rx="6" fill="#FFD54F"/>`},
 {id:'pillow',hit:[62,176,18],a:`<rect x="40" y="164" width="44" height="24" rx="10" fill="#fff" stroke="#E0E0E0" stroke-width="2"/>`,b:`<rect x="40" y="164" width="44" height="24" rx="10" fill="#90CAF9" stroke="#E0E0E0" stroke-width="2"/>`},
 {id:'ears',hit:[140,148,12],a:`<circle cx="130" cy="151" r="5" fill="#C69C6D"/><circle cx="150" cy="151" r="5" fill="#C69C6D"/>`,b:`<circle cx="130" cy="151" r="5" fill="#C69C6D"/>`},
 {id:'bow',hit:[140,175,9],a:`<path d="M133 172l7 4-7 4zM147 172l-7 4 7 4z" fill="#E53935"/>`,b:`<path d="M133 172l7 4-7 4zM147 172l-7 4 7 4z" fill="#1E88E5"/>`},
 {id:'blanket',hit:[100,210,30],a:`<rect x="24" y="192" width="150" height="36" rx="6" fill="#BA68C8"/>${heart(60,210,6,'#fff')+heart(100,210,6,'#fff')+heart(140,210,6,'#fff')}`,b:`<rect x="24" y="192" width="150" height="36" rx="6" fill="#BA68C8"/>${heart(60,210,6,'#fff')+heart(140,210,6,'#fff')}`},
 {id:'lamp',hit:[206,140,16],a:`<path d="M192 152l6-22h16l6 22z" fill="#FFD54F"/>`,b:`<path d="M192 152l6-22h16l6 22z" fill="#81C784"/>`},
 {id:'clock',hit:[200,60,18],a:hands(200,60,Math.PI/2,0),b:hands(200,60,Math.PI,0)},
 {id:'picture',hit:[100,68,24],a:heart(100,68,10,'#EC407A'),b:star(100,68,13,'#FFC93C')},
 {id:'books',hit:[328,146,24],a:`${[['#EF5350',292,22],['#42A5F5',304,26],['#66BB6A',316,20],['#FFB74D',328,24]].map(([c,x,h])=>`<rect x="${x}" y="${160-h}" width="10" height="${h}" fill="${c}"/>`).join('')}`,b:`${[['#EF5350',292,22],['#42A5F5',304,26],['#FFB74D',328,24]].map(([c,x,h])=>`<rect x="${x}" y="${160-h}" width="10" height="${h}" fill="${c}"/>`).join('')}`},
 {id:'plant',hit:[360,140,14],a:`<rect x="352" y="148" width="16" height="12" rx="2" fill="#E57373"/><path d="M360 148q-10-10-6-20M360 148q10-10 6-20M360 148v-22" stroke="#43A047" stroke-width="3" fill="none"/>`,b:`<rect x="352" y="148" width="16" height="12" rx="2" fill="#E57373"/><path d="M360 148q-10-10-6-20M360 148q10-10 6-20" stroke="#43A047" stroke-width="3" fill="none"/>`},
 {id:'rug',hit:[280,268,36],a:`<ellipse cx="280" cy="268" rx="64" ry="20" fill="#9575CD"/><ellipse cx="280" cy="268" rx="46" ry="12" fill="none" stroke="#fff" stroke-width="3"/>`,b:`<ellipse cx="280" cy="268" rx="64" ry="20" fill="#4DB6AC"/><ellipse cx="280" cy="268" rx="46" ry="12" fill="none" stroke="#fff" stroke-width="3"/>`},
 {id:'blocks',hit:[362,238,24],a:`<rect x="346" y="244" width="20" height="20" fill="#EF5350"/><rect x="366" y="244" width="20" height="20" fill="#42A5F5"/><rect x="356" y="224" width="20" height="20" fill="#FFCA28"/><g font-family="sans-serif" font-weight="700" font-size="13" fill="#fff" text-anchor="middle"><text x="356" y="259">A</text><text x="376" y="259">B</text><text x="366" y="239">C</text></g>`,b:`<rect x="346" y="244" width="20" height="20" fill="#EF5350"/><rect x="366" y="244" width="20" height="20" fill="#42A5F5"/><g font-family="sans-serif" font-weight="700" font-size="13" fill="#fff" text-anchor="middle"><text x="356" y="259">A</text><text x="376" y="259">B</text></g>`},
 {id:'slippers',hit:[170,276,18],a:`<ellipse cx="162" cy="278" rx="9" ry="5" fill="#F48FB1"/><ellipse cx="180" cy="278" rx="9" ry="5" fill="#F48FB1"/><circle cx="158" cy="275" r="3" fill="#fff"/><circle cx="176" cy="275" r="3" fill="#fff"/>`,b:`<ellipse cx="162" cy="278" rx="9" ry="5" fill="#F48FB1"/><ellipse cx="180" cy="278" rx="9" ry="5" fill="#F48FB1"/>`},
 {id:'tail',hit:[120,264,12],a:`<path d="M113 270q14 0 12-14" stroke="#9E9E9E" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M119 268l3 3M122 262l4 1" stroke="#616161" stroke-width="2"/>`,b:`<path d="M113 270q14 0 12-14" stroke="#9E9E9E" stroke-width="5" fill="none" stroke-linecap="round"/>`}
 ]},
/* ---------------- bakery ---------------- */
{id:'bakery',name:'Sweet Bakery',
 bg:`<rect width="400" height="300" fill="#FFF3E0"/><g fill="#FFE0B2">${[0,40,80,120,160,200,240,280,320,360].map(x=>`<rect x="${x}" y="0" width="20" height="200"/>`).join('')}</g>
 <rect x="24" y="92" width="190" height="7" rx="2" fill="#8D6E63"/>
 <rect y="200" width="400" height="12" fill="#D7CCC8"/><rect y="212" width="400" height="88" fill="#A1887F"/>
 <g fill="#8D6E63">${[20,150,280].map(x=>`<rect x="${x}" y="226" width="100" height="62" rx="6"/>`).join('')}</g>
 <circle cx="330" cy="40" r="17" fill="#fff" stroke="#8D6E63" stroke-width="3"/>
 <line x1="270" y1="0" x2="270" y2="30" stroke="#8D6E63" stroke-width="2"/><path d="M258 42a12 12 0 0 1 24 0z" fill="#6D4C41"/>
 <rect x="70" y="174" width="80" height="26" rx="4" fill="#FFF8E1"/><rect x="85" y="148" width="50" height="26" rx="4" fill="#FFF8E1"/>
 <path d="M182 186h16l-3 14h-10z" fill="#4FC3F7"/><path d="M180 186q10-20 20 0z" fill="#F8BBD0"/>
 <rect x="230" y="170" width="20" height="4" fill="#BDBDBD"/><line x1="240" y1="174" x2="240" y2="200" stroke="#BDBDBD" stroke-width="3"/><ellipse cx="240" cy="200" rx="10" ry="2" fill="#BDBDBD"/>
 <ellipse cx="290" cy="198" rx="24" ry="6" fill="#fff"/>
 <circle cx="355" cy="118" r="16" fill="#FFCCBC"/><circle cx="349" cy="116" r="1.8" fill="#333"/><circle cx="361" cy="116" r="1.8" fill="#333"/><path d="M349 124q6 4 12 0" stroke="#BF360C" stroke-width="1.6" fill="none"/>
 <path d="M336 140h38l6 60h-50z" fill="#fff"/><path d="M342 150h26v40h-26z" fill="#F8BBD0"/>
 <ellipse cx="40" cy="198" rx="20" ry="5" fill="#fff"/>`,
 busy:`<g fill="#F8BBD0">${[[60,20],[120,40],[210,60],[380,90]].map(([x,y])=>heart(x,y,4,'#F8BBD0')).join('')}</g>
 <g fill="#FFCC80">${[[250,300-60],[320,252],[60,262]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
 <rect x="300" y="60" width="16" height="22" rx="3" fill="#B2DFDB"/><path d="M220 64l8-6 8 6z" fill="#CE93D8"/>`,
 parts:[
 {id:'sign',hit:[190,30,30],a:`<rect x="140" y="12" width="100" height="36" rx="8" fill="#EC407A"/><text x="190" y="37" font-family="sans-serif" font-weight="700" font-size="16" fill="#fff" text-anchor="middle">BAKERY</text>`,b:`<rect x="140" y="12" width="100" height="36" rx="8" fill="#42A5F5"/><text x="190" y="37" font-family="sans-serif" font-weight="700" font-size="16" fill="#fff" text-anchor="middle">BAKERY</text>`},
 {id:'clock',hit:[330,40,17],a:hands(330,40,Math.PI*1.5,0),b:hands(330,40,Math.PI/2,0)},
 {id:'light',hit:[270,46,12],a:`<circle cx="270" cy="46" r="5" fill="#FFEB3B"/>`,b:`<circle cx="270" cy="46" r="5" fill="#9E9E9E"/>`},
 {id:'bread',hit:[54,78,18],a:`<path d="M34 92q0-24 20-24t20 24z" fill="#D4A15A"/><g stroke="#A86F2C" stroke-width="2">${[46,54,62].map(x=>`<line x1="${x}" y1="76" x2="${x+4}" y2="84"/>`).join('')}</g>`,b:`<path d="M34 92q0-24 20-24t20 24z" fill="#D4A15A"/><g stroke="#A86F2C" stroke-width="2">${[46,62].map(x=>`<line x1="${x}" y1="76" x2="${x+4}" y2="84"/>`).join('')}</g>`},
 {id:'croissant',hit:[108,82,16],a:`<path d="M92 90q16-26 32 0q-6-4-16-4t-16 4z" fill="#F0B35A"/>`,b:`<path d="M92 90q16-26 32 0q-6-4-16-4t-16 4z" fill="#A1662F"/>`},
 {id:'jar',hit:[166,74,16],a:`<rect x="152" y="66" width="28" height="26" rx="6" fill="#E3F2FD" stroke="#90CAF9" stroke-width="2"/><rect x="154" y="60" width="24" height="7" rx="2" fill="#EF5350"/><circle cx="166" cy="57" r="3" fill="#EF5350"/>`,b:`<rect x="152" y="66" width="28" height="26" rx="6" fill="#E3F2FD" stroke="#90CAF9" stroke-width="2"/><rect x="154" y="60" width="24" height="7" rx="2" fill="#1E88E5"/><circle cx="166" cy="57" r="3" fill="#1E88E5"/>`},
 {id:'frosting',hit:[110,172,32],a:`<path d="M70 178h80v6q-6 6-10 0q-6 8-12 0q-6 8-12 0q-6 8-12 0q-6 8-12 0q-6 8-12 0q-4 6-10 0z" fill="#F48FB1"/><path d="M85 152h50v5q-5 6-9 0q-6 7-11 0q-6 7-11 0q-6 7-11 0q-4 6-8 0z" fill="#F48FB1"/>`,b:`<path d="M70 178h80v6q-6 6-10 0q-6 8-12 0q-6 8-12 0q-6 8-12 0q-6 8-12 0q-6 8-12 0q-4 6-10 0z" fill="#80CBC4"/><path d="M85 152h50v5q-5 6-9 0q-6 7-11 0q-6 7-11 0q-6 7-11 0q-4 6-8 0z" fill="#80CBC4"/>`},
 {id:'candles',hit:[110,136,16],a:`${[98,110,122].map(x=>`<rect x="${x-2}" y="134" width="4" height="14" fill="#64B5F6"/><path d="M${x} 126q4 5 0 8q-4-3 0-8z" fill="#FFA000"/>`).join('')}`,b:`${[98,122].map(x=>`<rect x="${x-2}" y="134" width="4" height="14" fill="#64B5F6"/><path d="M${x} 126q4 5 0 8q-4-3 0-8z" fill="#FFA000"/>`).join('')}`},
 {id:'sprinkles',hit:[190,178,10],a:`<g stroke-width="2" stroke-linecap="round"><line x1="185" y1="180" x2="188" y2="178" stroke="#FFEB3B"/><line x1="192" y1="174" x2="195" y2="176" stroke="#42A5F5"/><line x1="190" y1="182" x2="193" y2="182" stroke="#66BB6A"/><line x1="196" y1="181" x2="198" y2="179" stroke="#EF5350"/></g>`,b:`<g stroke-width="2" stroke-linecap="round"><line x1="185" y1="180" x2="188" y2="178" stroke="#FFEB3B"/><line x1="190" y1="182" x2="193" y2="182" stroke="#66BB6A"/></g>`},
 {id:'macarons',hit:[240,152,16],a:`${[['#F48FB1',164],['#A5D6A7',154],['#FFF59D',144]].map(([c,y])=>`<rect x="230" y="${y}" width="20" height="8" rx="4" fill="${c}"/>`).join('')}`,b:`${[['#F48FB1',164],['#A5D6A7',154],['#CE93D8',144]].map(([c,y])=>`<rect x="230" y="${y}" width="20" height="8" rx="4" fill="${c}"/>`).join('')}`},
 {id:'pie',hit:[290,190,20],a:`<path d="M268 196q22-18 44 0z" fill="#E0A45E"/><g stroke="#B9783A" stroke-width="2"><line x1="280" y1="196" x2="288" y2="184"/><line x1="292" y1="196" x2="300" y2="186"/><line x1="276" y1="190" x2="304" y2="190"/></g>`,b:`<path d="M268 196q22-18 44 0z" fill="#E0A45E"/>`},
 {id:'donut',hit:[40,190,14],a:`<ellipse cx="40" cy="192" rx="13" ry="7" fill="#D7A86E"/><ellipse cx="40" cy="190" rx="11" ry="5" fill="#F06292"/><ellipse cx="40" cy="190" rx="3.5" ry="1.8" fill="#D7A86E"/>`,b:`<ellipse cx="40" cy="192" rx="13" ry="7" fill="#D7A86E"/><ellipse cx="40" cy="190" rx="11" ry="5" fill="#6D4C41"/><ellipse cx="40" cy="190" rx="3.5" ry="1.8" fill="#D7A86E"/>`},
 {id:'hat',hit:[355,88,18],a:`<rect x="343" y="94" width="24" height="10" fill="#fff" stroke="#E0E0E0"/><circle cx="347" cy="86" r="9" fill="#fff"/><circle cx="363" cy="86" r="9" fill="#fff"/><circle cx="355" cy="80" r="10" fill="#fff"/>`,b:`<rect x="343" y="94" width="24" height="10" fill="#fff" stroke="#E0E0E0"/><circle cx="355" cy="90" r="8" fill="#fff"/>`},
 {id:'tie',hit:[355,140,8],a:`<path d="M348 136l7 4-7 4zM362 136l-7 4 7 4z" fill="#E53935"/>`,b:`<path d="M348 136l7 4-7 4zM362 136l-7 4 7 4z" fill="#1E88E5"/>`},
 {id:'pocket',hit:[355,176,10],a:heart(355,176,6,'#EC407A'),b:``},
 {id:'pin',hit:[200,250,20],a:`<rect x="180" y="244" width="40" height="12" rx="6" fill="#D7B899"/><rect x="170" y="247" width="12" height="6" rx="3" fill="#E53935"/><rect x="218" y="247" width="12" height="6" rx="3" fill="#E53935"/>`,b:`<rect x="180" y="244" width="40" height="12" rx="6" fill="#D7B899"/><rect x="170" y="247" width="12" height="6" rx="3" fill="#43A047"/><rect x="218" y="247" width="12" height="6" rx="3" fill="#43A047"/>`},
 {id:'panel',hit:[70,262,20],a:heart(70,260,12,'#F8BBD0'),b:star(70,260,14,'#FFE082')},
 {id:'bowl',hit:[330,250,20],a:`<path d="M312 244h36q-2 18-18 18t-18-18z" fill="#90CAF9"/><line x1="336" y1="246" x2="346" y2="228" stroke="#8D6E63" stroke-width="3"/>`,b:`<path d="M312 244h36q-2 18-18 18t-18-18z" fill="#90CAF9"/>`}
 ]},
/* ---------------- under the sea ---------------- */
{id:'sea',name:'Under the Sea',
 bg:`<defs><linearGradient id="seag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FC3F7"/><stop offset="1" stop-color="#0277BD"/></linearGradient></defs>
 <rect width="400" height="300" fill="url(#seag)"/><g fill="#fff" opacity=".08"><path d="M60 0h30l-60 300h-30z"/><path d="M220 0h24l-40 300h-24z"/></g>
 <path d="M0 252q100-16 200 0t200-6v54H0z" fill="#F3D9A4"/>
 <path d="M296 186q24-30 48 0v12h-48z" fill="#9C27B0"/>${[300,310,320,330,340].map((x,i)=>`<path d="M${x} 196q${i%2?6:-6} 18 ${i%2?-2:2} 30" stroke="#9C27B0" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}<circle cx="312" cy="184" r="3" fill="#fff"/><circle cx="328" cy="184" r="3" fill="#fff"/><circle cx="312" cy="184" r="1.5" fill="#222"/><circle cx="328" cy="184" r="1.5" fill="#222"/>
 <rect x="178" y="248" width="44" height="26" rx="3" fill="#8D6E63"/><path d="M178 248q22-16 44 0z" fill="#6D4C41"/><rect x="196" y="252" width="8" height="8" fill="#FFC93C"/>
 <ellipse cx="74" cy="182" rx="26" ry="16" fill="#81C784"/><circle cx="104" cy="178" r="9" fill="#81C784"/><circle cx="107" cy="175" r="1.6" fill="#222"/>
 <path d="M54 192l-10 8M92 192l10 8M54 172l-10-8M92 172l8-8" stroke="#81C784" stroke-width="6" stroke-linecap="round"/>
 <path d="M112 270q-12 0-12-10t12-10t12 10" fill="none"/><ellipse cx="126" cy="278" rx="12" ry="4" fill="#A1887F"/>
 <path d="M90 76q30-24 56 0q-26 24-56 0z" fill="#FFB74D"/><path d="M90 76l-14-10v20z" fill="#FFB74D"/><circle cx="132" cy="72" r="2.4" fill="#222"/>`,
 busy:`<g fill="#B3E5FC" opacity=".7">${[[30,30],[260,30],[380,60],[180,200],[40,130],[250,180]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
 <g fill="#FFE082">${[[90,290],[160,292],[260,288],[340,294]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="2.5"/>`).join('')}</g>
 ${fish(40,240,.6,'#FFEB3B',1)}${fish(150,210,.6,'#80DEEA')}`,
 parts:[
 {id:'stripes',hit:[112,76,22],a:`<g stroke="#E65100" stroke-width="4">${[104,114,124].map(x=>`<line x1="${x}" y1="64" x2="${x}" y2="88"/>`).join('')}</g>`,b:`<g stroke="#E65100" stroke-width="4">${[104,124].map(x=>`<line x1="${x}" y1="64" x2="${x}" y2="88"/>`).join('')}</g>`},
 {id:'smile',hit:[140,80,8],a:`<path d="M136 80q4 3 8 0" stroke="#222" stroke-width="1.6" fill="none"/>`,b:``},
 {id:'jelly',hit:[200,62,22],a:`<path d="M184 60a16 14 0 0 1 32 0z" fill="#F8BBD0"/><g stroke="#F8BBD0" stroke-width="2.5" fill="none">${[188,196,204,212].map(x=>`<path d="M${x} 60q-4 10 0 20"/>`).join('')}</g>`,b:`<path d="M184 60a16 14 0 0 1 32 0z" fill="#F8BBD0"/><g stroke="#F8BBD0" stroke-width="2.5" fill="none">${[188,200,212].map(x=>`<path d="M${x} 60q-4 10 0 20"/>`).join('')}</g>`},
 {id:'redfish',hit:[300,60,16],a:fish(300,60,1.1,'#FF7043',1),b:fish(300,60,1.1,'#66BB6A',1)},
 {id:'school',hit:[240,124,26],a:fish(224,112,.6,'#FFEB3B')+fish(250,108,.6,'#FFEB3B')+fish(230,136,.6,'#FFEB3B')+fish(256,132,.6,'#FFEB3B'),b:fish(224,112,.6,'#FFEB3B')+fish(250,108,.6,'#FFEB3B')+fish(230,136,.6,'#FFEB3B')},
 {id:'bubbles',hit:[150,34,22],a:`<g fill="none" stroke="#E1F5FE" stroke-width="2"><circle cx="140" cy="48" r="5"/><circle cx="150" cy="34" r="4"/><circle cx="158" cy="20" r="6"/><circle cx="146" cy="12" r="3"/></g>`,b:`<g fill="none" stroke="#E1F5FE" stroke-width="2"><circle cx="140" cy="48" r="5"/><circle cx="158" cy="20" r="6"/><circle cx="146" cy="12" r="3"/></g>`},
 {id:'shell',hit:[74,180,24],a:`<ellipse cx="74" cy="178" rx="22" ry="13" fill="#558B2F"/><g fill="#8BC34A">${[[64,176],[76,172],[86,180],[72,184]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>`,b:`<ellipse cx="74" cy="178" rx="22" ry="13" fill="#8D6E63"/><g fill="#BCAAA4">${[[64,176],[76,172],[86,180],[72,184]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5"/>`).join('')}</g>`},
 {id:'spots',hit:[320,172,14],a:`<g fill="#CE93D8"><circle cx="312" cy="172" r="3"/><circle cx="322" cy="168" r="3"/><circle cx="330" cy="174" r="3"/></g>`,b:``},
 {id:'seahorse',hit:[372,112,18],a:`<path d="M372 96q10 0 8 10q-2 6-8 8q8 6 2 16q-4 6-8 0q4-4 0-8q-6-6 0-14q-6-2-2-8q2-4 8-4z" fill="#FFCA28"/><circle cx="374" cy="100" r="1.5" fill="#222"/>`,b:`<path d="M372 96q10 0 8 10q-2 6-8 8q8 6 2 16q-4 6-8 0q4-4 0-8q-6-6 0-14q-6-2-2-8q2-4 8-4z" fill="#FF7043"/><circle cx="374" cy="100" r="1.5" fill="#222"/>`},
 {id:'seaweed',hit:[26,218,28],a:`<g stroke="#2E7D32" stroke-width="6" fill="none" stroke-linecap="round"><path d="M14 256q-8-20 2-40t0-40"/><path d="M28 256q8-22-2-42"/><path d="M40 256q-6-20 4-36"/></g>`,b:`<g stroke="#2E7D32" stroke-width="6" fill="none" stroke-linecap="round"><path d="M14 256q-8-20 2-40t0-40"/><path d="M40 256q-6-20 4-36"/></g>`},
 {id:'coral',hit:[374,234,24],a:`<g stroke="#FF8A80" stroke-width="6" fill="none" stroke-linecap="round"><path d="M374 254v-30M374 236l-12-12M374 230l12-14"/></g>`,b:`<g stroke="#B388FF" stroke-width="6" fill="none" stroke-linecap="round"><path d="M374 254v-30M374 236l-12-12M374 230l12-14"/></g>`},
 {id:'coin',hit:[200,242,10],a:`<circle cx="200" cy="242" r="5" fill="#FFC93C" stroke="#F9A825"/>`,b:``},
 {id:'crab',hit:[270,272,16],a:`<ellipse cx="270" cy="274" rx="12" ry="7" fill="#E53935"/><circle cx="256" cy="266" r="4" fill="#E53935"/><circle cx="284" cy="266" r="4" fill="#E53935"/>`,b:`<ellipse cx="270" cy="274" rx="12" ry="7" fill="#FFA726"/><circle cx="256" cy="266" r="4" fill="#FFA726"/><circle cx="284" cy="266" r="4" fill="#FFA726"/>`},
 {id:'snail',hit:[126,270,10],a:`<circle cx="128" cy="270" r="7" fill="#FFAB91"/><path d="M128 270m-3 0a3 3 0 1 0 3-3" stroke="#BF360C" stroke-width="1.5" fill="none"/>`,b:`<circle cx="128" cy="270" r="7" fill="#FFAB91"/>`},
 {id:'starfish',hit:[54,272,14],a:star(54,272,11,'#FF8A65'),b:star(54,272,11,'#FFEB3B')},
 {id:'anchor',hit:[150,236,18],a:`<g stroke="#78909C" stroke-width="4" fill="none" stroke-linecap="round"><circle cx="150" cy="220" r="4"/><line x1="150" y1="224" x2="150" y2="252"/><path d="M138 244q12 14 24 0"/><line x1="142" y1="230" x2="158" y2="230"/></g>`,b:`<g stroke="#FFB300" stroke-width="4" fill="none" stroke-linecap="round"><circle cx="150" cy="220" r="4"/><line x1="150" y1="224" x2="150" y2="252"/><path d="M138 244q12 14 24 0"/><line x1="142" y1="230" x2="158" y2="230"/></g>`},
 {id:'pearl',hit:[340,280,9],a:`<path d="M330 284a10 8 0 0 1 20 0z" fill="#F8BBD0"/><circle cx="340" cy="282" r="3" fill="#fff"/>`,b:`<path d="M330 284a10 8 0 0 1 20 0z" fill="#F8BBD0"/>`}
 ]},
/* ---------------- space ---------------- */
{id:'space',name:'Space Trip',
 bg:`<rect width="400" height="300" fill="#1A1446"/>
 <g fill="#fff">${[[20,20],[70,120],[110,30],[180,20],[240,80],[300,20],[380,110],[150,200],[30,190],[260,170],[350,200],[220,40]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?1.2:2}"/>`).join('')}</g>
 <path d="M0 244q100-18 200-4t200-6v66H0z" fill="#9E9E9E"/><path d="M0 266q140-10 260 4t140-4v34H0z" fill="#8A8A8A"/>
 <circle cx="80" cy="70" r="22" fill="#FF8A65"/>
 <circle cx="330" cy="58" r="20" fill="#42A5F5"/><path d="M318 50q8-6 12 2t10 2M322 68q6-4 12 0" stroke="#66BB6A" stroke-width="5" fill="none" stroke-linecap="round"/>
 <path d="M200 80q18 20 18 70v30h-36v-30q0-50 18-70z" fill="#ECEFF1"/>
 <circle cx="296" cy="212" r="13" fill="#fff"/><rect x="284" y="224" width="24" height="24" rx="6" fill="#fff"/><rect x="278" y="224" width="8" height="18" rx="3" fill="#B0BEC5"/>
 <line x1="330" y1="246" x2="330" y2="196" stroke="#BDBDBD" stroke-width="2"/>
 <ellipse cx="60" cy="240" rx="14" ry="16" fill="#81C784"/>
 <ellipse cx="280" cy="124" rx="28" ry="8" fill="#90A4AE"/><path d="M264 122a16 12 0 0 1 32 0z" fill="#B2EBF2" opacity=".85"/>`,
 busy:`<g fill="#fff">${[[44,100],[130,110],[170,60],[270,60],[390,40],[360,170],[120,180],[230,210]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>
 <g fill="#757575">${[[240,262],[360,268],[30,284]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="3"/>`).join('')}</g>
 <circle cx="16" cy="60" r="5" fill="#BA68C8"/>`,
 parts:[
 {id:'ring',hit:[80,70,30],a:`<ellipse cx="80" cy="72" rx="34" ry="8" fill="none" stroke="#FFD54F" stroke-width="4"/><path d="M58 70a22 22 0 0 1 44 0" fill="#FF8A65"/>`,b:`<ellipse cx="80" cy="72" rx="34" ry="8" fill="none" stroke="#4DD0E1" stroke-width="4"/><path d="M58 70a22 22 0 0 1 44 0" fill="#FF8A65"/>`},
 {id:'clouds',hit:[330,58,22],a:`<path d="M316 60q4-4 10-2M332 48q4-3 8 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,b:``},
 {id:'shoot',hit:[240,30,18],a:`<path d="M226 38l26-14" stroke="#FFF59D" stroke-width="2" stroke-linecap="round"/>${star(254,22,5,'#FFF59D')}`,b:``},
 {id:'bigstars',hit:[150,50,22],a:star(140,40,6,'#FFF176')+star(160,58,5,'#FFF176')+star(162,32,4,'#FFF176'),b:star(140,40,6,'#FFF176')+star(162,32,4,'#FFF176')},
 {id:'window',hit:[200,120,10],a:`<circle cx="200" cy="120" r="8" fill="#42A5F5" stroke="#90A4AE" stroke-width="3"/>`,b:`<circle cx="200" cy="120" r="8" fill="#FFEB3B" stroke="#90A4AE" stroke-width="3"/>`},
 {id:'nose',hit:[200,92,12],a:`<path d="M200 80q8 8 11 16h-22q3-8 11-16z" fill="#E53935"/>`,b:`<path d="M200 80q8 8 11 16h-22q3-8 11-16z" fill="#ECEFF1"/>`},
 {id:'fins',hit:[200,172,24],a:`<path d="M182 160l-14 24h14zM218 160l14 24h-14z" fill="#E53935"/>`,b:`<path d="M182 160l-14 24h14zM218 160l14 24h-14z" fill="#1E88E5"/>`},
 {id:'flame',hit:[200,196,16],a:`<path d="M186 180q4 22 6 24q2-10 8-24zM200 180q0 28 0 30q4-14 6-30zM206 180q4 14 8 22q2-12 0-22z" fill="#FFA726"/>`,b:`<path d="M186 180q4 22 6 24q2-10 8-24zM206 180q4 14 8 22q2-12 0-22z" fill="#FFA726"/>`},
 {id:'comet',hit:[110,150,22],a:`<path d="M96 138l24 16" stroke="#80DEEA" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="122" cy="156" r="6" fill="#E0F7FA"/>`,b:`<path d="M112 149l8 5" stroke="#80DEEA" stroke-width="5" stroke-linecap="round" opacity=".7"/><circle cx="122" cy="156" r="6" fill="#E0F7FA"/>`},
 {id:'ufo',hit:[280,126,22],a:`<g fill="#FFEB3B">${[262,280,298].map(x=>`<circle cx="${x}" cy="127" r="3"/>`).join('')}</g>`,b:`<g fill="#FFEB3B"><circle cx="262" cy="127" r="3"/><circle cx="298" cy="127" r="3"/></g><circle cx="280" cy="127" r="3" fill="#EF5350"/>`},
 {id:'sat',hit:[368,150,18],a:`<rect x="364" y="146" width="8" height="8" fill="#BDBDBD"/><rect x="350" y="146" width="12" height="8" fill="#1E88E5"/><rect x="374" y="146" width="12" height="8" fill="#1E88E5"/>`,b:`<rect x="364" y="146" width="8" height="8" fill="#BDBDBD"/><rect x="350" y="146" width="12" height="8" fill="#8E24AA"/><rect x="374" y="146" width="12" height="8" fill="#8E24AA"/>`},
 {id:'visor',hit:[298,212,12],a:`<rect x="288" y="206" width="20" height="12" rx="6" fill="#FFC93C"/>`,b:`<rect x="288" y="206" width="20" height="12" rx="6" fill="#4FC3F7"/>`},
 {id:'flag',hit:[342,204,14],a:`<rect x="330" y="196" width="24" height="16" fill="#fff"/>${star(342,204,5,'#E53935')}`,b:`<rect x="330" y="196" width="24" height="16" fill="#fff"/><g fill="#E53935"><rect x="330" y="200" width="24" height="3"/><rect x="330" y="206" width="24" height="3"/></g>`},
 {id:'craters',hit:[130,272,30],a:`<g fill="#757575"><ellipse cx="108" cy="272" rx="12" ry="4"/><ellipse cx="140" cy="282" rx="9" ry="3"/><ellipse cx="160" cy="264" rx="10" ry="3.5"/></g>`,b:`<g fill="#757575"><ellipse cx="108" cy="272" rx="12" ry="4"/><ellipse cx="160" cy="264" rx="10" ry="3.5"/></g>`},
 {id:'antenna',hit:[60,218,12],a:`<g stroke="#81C784" stroke-width="2"><line x1="54" y1="226" x2="50" y2="212"/><line x1="66" y1="226" x2="70" y2="212"/></g><circle cx="50" cy="211" r="3" fill="#FFEB3B"/><circle cx="70" cy="211" r="3" fill="#FFEB3B"/>`,b:`<g stroke="#81C784" stroke-width="2"><line x1="54" y1="226" x2="50" y2="212"/></g><circle cx="50" cy="211" r="3" fill="#FFEB3B"/>`},
 {id:'eyes',hit:[60,238,10],a:`<circle cx="55" cy="236" r="3" fill="#fff"/><circle cx="65" cy="236" r="3" fill="#fff"/><circle cx="55" cy="236" r="1.4" fill="#222"/><circle cx="65" cy="236" r="1.4" fill="#222"/>`,b:`<circle cx="60" cy="236" r="4" fill="#fff"/><circle cx="60" cy="236" r="1.8" fill="#222"/>`},
 {id:'rock',hit:[220,262,14],a:`<path d="M208 268q2-12 12-12t12 12z" fill="#6D4C41"/>`,b:`<path d="M208 268q2-12 12-12t12 12z" fill="#BA68C8"/>`}
 ]}
];})());

/* Coloring-book style scene (Dec 19): black lines on white, changes are shapes not colors. */
SCENES.push((()=>{
const L='stroke="#222" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const W=`fill="#fff" ${L}`,N=`fill="none" ${L}`;
const leaf=(x,y,a)=>`<g transform="rotate(${a} ${x} ${y})"><path d="M${x-9} ${y}q9-9 18 0q-9 9-18 0z" ${W}/><line x1="${x-9}" y1="${y}" x2="${x+9}" y2="${y}" ${L}/></g>`;
let sp='';for(let i=0;i<=22;i++){const a=Math.PI*(1-i/22*.92),r=i%2?44:60;sp+=(i?'L':'M')+(195+r*1.1*Math.cos(a)).toFixed(1)+' '+(208-r*Math.sin(a)).toFixed(1)}
const sunR=n=>`${Array.from({length:n},(_,i)=>`<line x1="350" y1="12" x2="350" y2="20" transform="rotate(${i*360/n} 350 40)" ${L}/>`).join('')}<circle cx="350" cy="40" r="14" ${W}/>`;
return {id:'hedgehog',name:'Hedgehog Walk',line:1,
 bg:`<rect width="400" height="300" fill="#fff"/>
 <path d="M0 262q100-12 200-2t200-4" ${N}/>
 <path d="M24 262V70q0-20 10-34M60 262V80q0-14 6-24" ${N}/><path d="M24 262q18-8 36 0" ${N}/>
 <path d="M62 92q40-10 80-16M62 104q36-6 74-12" ${N}/>
 <path d="M10 40q20-30 60-20q20-24 50-4q26 4 20 26q-30 14-60 6q-40 16-70-8z" ${W}/>
 <path d="${sp}Z" ${W}/>
 <ellipse cx="190" cy="216" rx="50" ry="26" ${W}/>
 <path d="M226 192q32 4 38 18q-16 12-44 8" ${W}/>
 <ellipse cx="170" cy="242" rx="10" ry="5" ${W}/><ellipse cx="214" cy="242" rx="10" ry="5" ${W}/>
 <path d="M228 214q8 4 16 2" ${N}/>
 <path d="M290 262v-60M320 262v-60M350 262v-60M380 262v-60M280 218h110M280 244h110" ${N}/>
 <path d="M150 262v-14M156 262l4-12M144 262l-4-12" ${N}/>`,
 busy:`${leaf(160,280,20)}${leaf(250,284,-30)}${leaf(20,284,10)}<circle cx="300" cy="110" r="2" fill="#222"/><circle cx="270" cy="140" r="2" fill="#222"/>`,
 parts:[
 {id:'nose',hit:[264,209,8],a:`<circle cx="264" cy="209" r="4" fill="#222"/>`,b:`<circle cx="264" cy="209" r="4" ${W}/>`},
 {id:'eye',hit:[240,200,8],a:`<circle cx="240" cy="200" r="3" fill="#222"/>`,b:`<path d="M236 201q4 3 8 0" ${N}/>`},
 {id:'apple1',hit:[178,150,14],a:`<circle cx="178" cy="152" r="11" ${W}/><path d="M178 141v-6" ${N}/>${leaf(186,136,-20)}`,b:`<circle cx="178" cy="152" r="11" ${W}/><path d="M178 141v-6" ${N}/>`},
 {id:'apple2',hit:[210,150,14],a:`<circle cx="210" cy="152" r="10" ${W}/><path d="M210 142v-5" ${N}/>`,b:``},
 {id:'mush',hit:[96,238,20],a:`<path d="M92 262v-18h10v18" ${W}/><path d="M78 246q19-30 38 0z" ${W}/><circle cx="90" cy="236" r="3" ${W}/><circle cx="102" cy="232" r="3" ${W}/><circle cx="106" cy="241" r="2.5" ${W}/>`,b:`<path d="M92 262v-18h10v18" ${W}/><path d="M78 246q19-30 38 0z" ${W}/><circle cx="90" cy="236" r="3" ${W}/><circle cx="106" cy="241" r="2.5" ${W}/>`},
 {id:'mush2',hit:[128,254,12],a:`<path d="M126 262v-8h5v8" ${W}/><path d="M119 255q9-14 18 0z" ${W}/>`,b:``},
 {id:'hollow',hit:[42,150,14],a:`<ellipse cx="42" cy="150" rx="7" ry="11" ${W}/><ellipse cx="42" cy="152" rx="3" ry="6" fill="#222"/>`,b:``},
 {id:'bird',hit:[112,66,18],a:`<path d="M100 76q0-16 14-16q10 0 12 8l8 2-8 3q-2 10-14 10z" ${W}/><circle cx="118" cy="66" r="1.8" fill="#222"/><path d="M106 72q6 4 10 0" ${N}/>`,b:`<path d="M100 76q0-16 14-16q10 0 12 8l8 2-8 3q-2 10-14 10z" ${W}/><circle cx="118" cy="66" r="1.8" fill="#222"/>`},
 {id:'sun',hit:[350,40,28],a:sunR(10),b:sunR(7)},
 {id:'cloud',hit:[230,44,28],a:`<path d="M206 56q-12 0-12-10t14-10q4-14 22-14q14 0 18 12q16-2 18 10q8 4 2 12z" ${W}/>`,b:`<path d="M214 56q-10 0-10-8t12-8q4-12 18-12q12 0 15 10q12 0 12 9q4 5 1 9z" ${W}/>`},
 {id:'leaves',hit:[300,80,30],a:leaf(280,64,30)+leaf(312,96,-20)+leaf(322,60,60),b:leaf(280,64,30)+leaf(322,60,60)},
 {id:'acorn',hit:[250,256,12],a:`<ellipse cx="250" cy="258" rx="6" ry="8" ${W}/><path d="M243 253q7-10 14 0z" ${W}/><path d="M246 251l8 0" ${N}/>`,b:`<ellipse cx="250" cy="258" rx="6" ry="8" ${W}/><path d="M243 253q7-10 14 0z" ${W}/>`},
 {id:'snail',hit:[366,252,14],a:`<path d="M352 262h28q4 0 4-6" ${N}/><circle cx="364" cy="252" r="9" ${W}/><path d="M364 252m-4 0a4 4 0 1 1 4 4" ${N}/>`,b:`<path d="M352 262h28q4 0 4-6" ${N}/><circle cx="364" cy="252" r="9" ${W}/>`},
 {id:'fence',hit:[340,230,16],a:`<path d="M330 262v-64l5-6 5 6v64" ${W}/>`,b:``},
 {id:'spot',hit:[180,222,12],a:``,b:`<circle cx="180" cy="222" r="5" ${W}/>`}
 ]}})());
