/* Guide characters (original art, redrawn 2026-12-22: rounder shapes, soft shading) */
let ART_N=0;
/* each copy gets its own gradient ids, so a hidden copy can never blank out a visible one */
const ownIds=s=>{const n=++ART_N;return s.replace(/id="(\w+)"/g,`id="$1_${n}"`).replace(/url\(#(\w+)\)/g,`url(#$1_${n})`).replace(/href="#(\w+)"/g,`href="#$1_${n}"`)};
const GUIDE=(()=>{
 const lin=(id,stops,v='0 0 0 1')=>{const [a,b,c,d]=v.split(' ');return `<linearGradient id="${id}" x1="${a}" y1="${b}" x2="${c}" y2="${d}">${stops.map(([o,c,p=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join('')}</linearGradient>`};
 const rad=(id,stops,at='.5 .5 .5')=>{const [x,y,r]=at.split(' ');return `<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}">${stops.map(([o,c,p=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join('')}</radialGradient>`};
 const ln=(d,c,w,o=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${o}"/>`;
 const mir=s=>`<g transform="translate(300 0) scale(-1 1)">${s}</g>`;
 const both=s=>s+mir(s);
 /* shared by the two girls */
 const skin=rad('skin',[[0,'#FFF0E4'],[.65,'#FFE0CD'],[1,'#FBC9B0']],'.45 .4 .65')+rad('blush',[[0,'#FF7F9E',.6],[1,'#FF7F9E',0]]);
 const HEAD='M91 124C91 82 118 62 150 62C182 62 209 82 209 124C209 156 192 175 169 185Q150 192 131 185C108 175 91 156 91 124Z';
 const eyeL=(lash)=>`<ellipse cx="123" cy="139" rx="15" ry="18" fill="#fff"/><ellipse cx="125" cy="140" rx="12" ry="16" fill="url(#iris)"/><ellipse cx="125" cy="140" rx="6" ry="9" fill="#1E1638"/><ellipse cx="125" cy="150" rx="7.5" ry="4" fill="#fff" opacity=".28"/>`
  +`<path d="M106 137C107 121 117 117 125 118C134 119 139 126 140 135C134 126 128 124 122 124C114 124 109 129 106 137Z" fill="${lash}"/>`+ln('M108 130l-7-5M112 124l-5-7',lash,3);
 const eyes=lash=>both(eyeL(lash))+[0,50].map(x=>`<circle cx="${129+x}" cy="132" r="5" fill="#fff"/><circle cx="${120+x}" cy="147" r="2.4" fill="#fff"/>`).join('');
 const cheeks=both(`<ellipse cx="108" cy="163" rx="15" ry="10" fill="url(#blush)"/>`);
 const smile=`<path d="M136 164Q150 169 164 164Q162 180 150 180Q138 180 136 164Z" fill="#A92F56"/><path d="M141 174Q150 168 159 174Q156 180 150 180Q144 180 141 174Z" fill="#FF8FA8"/><path d="M139 165.500Q150 169.5 161 165.500L160 169Q150 172 140 169Z" fill="#fff"/>`+ln('M147 156Q150 158.5 153 156','#E79C82',2.4);
 const flake=(x,y,r,o=1,w=2)=>`<g transform="translate(${x} ${y})" stroke="#fff" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${o}">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 ${-r}V${r}M${-r*.3} ${-r*.85}L0 ${-r*.55}L${r*.3} ${-r*.85}M${-r*.3} ${r*.85}L0 ${r*.55}L${r*.3} ${r*.85}"/>`).join('')}</g>`;
 const spark=(x,y,r,c='#FFE66D')=>`<path transform="translate(${x} ${y})" d="M0 ${-r}Q${r*.15} ${-r*.15} ${r} 0Q${r*.15} ${r*.15} 0 ${r}Q${-r*.15} ${r*.15} ${-r} 0Q${-r*.15} ${-r*.15} 0 ${-r}Z" fill="${c}"/>`;
 const STARP='M0-25Q4-25 6-19L9-10Q10-8 13-8L22-7Q30-5 24 1L17 7Q15 9 16 12L18 21Q18 28 11 25L3 20Q0 18-3 20L-11 25Q-18 28-18 21L-16 12Q-15 9-17 7L-24 1Q-30-5-22-7L-13-8Q-10-8-9-10L-6-19Q-4-25 0-25Z';
 const wrap=(defs,body)=>`<svg aria-hidden="true" viewBox="0 0 300 400"><defs>${defs}</defs>${body}</svg>`;

 const neve=wrap(skin
  +lin('gown',[[0,'#A9D6FF'],[.55,'#D3ECFF'],[1,'#8FC3FA']])+lin('over',[[0,'#8FA6FF',.95],[1,'#C9DCFF',.75]])+lin('cape',[[0,'#EDE4FF',.95],[1,'#BBA8FF',.75]])
  +lin('hair',[[0,'#FFFFFF'],[.55,'#EDEBFF'],[1,'#C3C2F5']],'.2 0 .7 1')+rad('bun',[[0,'#FFFFFF'],[.6,'#EDEBFF'],[1,'#C3C2F5']],'.38 .32 .7')+lin('bod',[[0,'#9AA8FF'],[1,'#6F7CEB']])
  +lin('iris',[[0,'#2E3C9E'],[.5,'#4C86EE'],[1,'#8FE3FF']])+lin('ice',[[0,'#FFFFFF'],[1,'#8FD0FF']])+rad('glow',[[0,'#FFFFFF',.95],[1,'#BFE9FF',0]]),
  `<path d="M120 206C86 246 66 318 30 380Q48 394 68 386Q90 398 112 388L188 388Q210 398 232 386Q252 394 270 380C234 318 214 246 180 206Z" fill="url(#cape)"/>`
  +ln('M104 240C88 290 74 338 58 380M196 240C212 290 226 338 242 380','#fff',2.5,.5)
  /* long wavy hair behind */
  +both(`<path d="M104 86C72 108 82 150 76 184C72 212 58 226 66 252C72 270 92 272 98 260C112 268 126 254 124 232L134 150Z" fill="url(#hair)"/>`+ln('M92 140C96 180 78 206 82 246M106 176C110 206 98 226 102 250','#A9A8E8',2.5,.6))
  /* gown */
  +`<path d="M126 238C114 284 88 332 66 374Q78 392 96 382Q112 398 131 387Q150 400 169 387Q188 398 204 382Q222 392 234 374C212 332 186 284 174 238Z" fill="url(#gown)"/>`
  +ln('M142 262C138 304 130 346 122 380M158 262C162 304 170 346 178 380','#7FB4F0',2.5,.45)
  +both(`<path d="M126 238C106 268 84 312 66 374Q74 384 84 384C104 344 130 300 148 246Z" fill="url(#over)"/>`+ln('M84 384C104 344 130 300 148 246','#fff',3,.9))
  +[[150,300,3],[143,330,2.4],[160,346,3],[134,362,2.4],[150,372,2.6],[104,330,2.4],[196,330,2.4],[90,362,2.8],[210,362,2.8],[118,296,2],[182,296,2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".95"/>`).join('')
  /* neck and bodice */
  +`<path d="M140 178h20C160 194 164 200 176 204Q150 222 124 204C136 200 140 194 140 178Z" fill="#FBD0B9"/>`+`<path d="M140 184Q150 194 160 184L160 190Q150 200 140 190Z" fill="#EFAF94" opacity=".6"/>`
  +`<path d="M121 206Q134 200 150 210Q166 200 179 206C184 222 176 234 176 244Q150 254 124 244C124 234 116 222 121 206Z" fill="url(#bod)"/>`+ln('M122 207Q135 201 150 211Q165 201 178 207','#fff',3)
  +ln('M124 243Q150 253 176 243','#fff',4.5)+`<circle cx="150" cy="225" r="8.5" fill="#fff" opacity=".25"/>`+flake(150,225,7,1,1.8)
  /* arms: one holds the skirt, one holds the wand */
  +ln('M116 216C104 232 100 244 100 256','#FFDCC8',13)+`<ellipse cx="100" cy="260" rx="8.5" ry="9.5" fill="#FFDCC8"/>`+ln('M97 262l1 6M102 262l0 6','#EFAF94',1.6)
  +ln('M184 216C200 226 212 220 219 206','#FFDCC8',13)
  +ln('M217 214L233 160','#fff',5.5)+ln('M217 214L233 160','#A8B4FF',2.5)
  +`<ellipse cx="221" cy="202" rx="9.5" ry="9" fill="#FFDCC8"/>`+ln('M215 200q6-3 11 0M215 205q5-2 10 0','#EFAF94',1.6)
  +both(`<path d="M124 202C104 196 94 212 100 226Q112 234 126 226C130 216 130 208 124 202Z" fill="url(#over)"/>`+ln('M100 226Q112 234 126 226','#fff',3)+ln('M112 206Q106 214 108 224M121 208Q117 216 118 225','#fff',1.8,.6))
  +`<circle cx="237" cy="146" r="32" fill="url(#glow)"/>`+`<circle cx="237" cy="146" r="15" fill="#8DBBFF"/>`+flake(237,146,12,1,2.6)
  /* head */
  +both(`<circle cx="99" cy="72" r="25" fill="url(#bun)"/>`+ln('M84 70C86 56 104 52 112 62C118 72 108 84 98 80C92 77 94 68 101 69','#A9A8E8',2.5,.7))
  +both(`<ellipse cx="91" cy="142" rx="8" ry="11" fill="#FBD0B9"/>`)
  +`<path d="${HEAD}" fill="url(#skin)"/><path d="M93 136C94 120 100 112 108 110C128 108 142 98 150 86C158 98 172 108 192 110C200 112 206 120 207 136C200 100 176 112 150 78C124 112 100 100 93 136Z" fill="#E9A98F" opacity=".4"/>`
  +cheeks+eyes('#4A3F86')+both(ln('M112 110Q122 104 134 108','#B9AEE6',3.4))+smile
  /* front hair: parted fringe and two soft locks */
  +`<path d="M88 146C72 76 112 46 150 46C188 46 228 76 212 146C210 124 204 112 194 104C176 104 160 96 150 80C140 96 124 104 106 104C96 112 90 124 88 146Z" fill="url(#hair)"/>`
  +both(`<path d="M92 118C78 142 90 164 82 194C98 190 106 168 102 148C100 134 98 124 92 118Z" fill="url(#hair)"/>`+ln('M140 60C126 72 112 80 100 98M150 80C138 92 124 98 110 99','#A9A8E8',2.2,.55))
  +ln('M106 82C112 68 122 60 134 56','#fff',7,.9)
  /* tiara */
  +`<path d="M116 66Q120 50 124 50Q129 52 133 60Q140 34 150 28Q160 34 167 60Q171 52 176 50Q180 50 184 66Q150 52 116 66Z" fill="url(#ice)" stroke="#7DB2F2" stroke-width="2.2" stroke-linejoin="round"/>`
  +`<circle cx="150" cy="47" r="5.5" fill="#8B7BFF"/><circle cx="148.5" cy="45.5" r="1.7" fill="#fff"/><circle cx="124" cy="50" r="3" fill="#fff"/><circle cx="176" cy="50" r="3" fill="#fff"/><circle cx="150" cy="28" r="3.6" fill="#fff"/>`
  +flake(38,70,11,.9)+flake(34,214,8,.8)+flake(268,64,8,.8)+flake(272,232,10,.9)+flake(56,140,5,.7,1.5)+flake(256,300,6,.7,1.5));

 const leg=`<path d="M121 292C121 318 124 332 124 348L145 348C146 332 147 316 147 292Z" fill="#FFDCC8"/><path d="M118 336Q133 329 148 336C147 350 149 358 149 372Q149 384 138 384L110 384Q98 384 100 374Q103 364 118 360C121 352 119 344 118 336Z" fill="url(#boot)"/>`+`<path d="M100 374Q124 380 149 372Q150 386 138 386L110 386Q98 386 100 374Z" fill="#FF5FAE"/>`+ln('M119 339Q133 333 147 339','#FF5FAE',4)+ln('M126 350L142 354M126 358L142 361','#C9BCF7',2.4);
 const luma=wrap(skin
  +lin('hair',[[0,'#FF7DBE'],[.5,'#E84BB4'],[1,'#7A4BF0']],'.2 0 .7 1')+lin('tail',[[0,'#FF6DB6'],[.45,'#C44FDB'],[1,'#5C6BFF']],'.3 0 .6 1')+lin('jk',[[0,'#5A45B8'],[1,'#33257A']])
  +lin('sk',[[0,'#FF86C6'],[1,'#F0409A']])+lin('boot',[[0,'#FFFFFF'],[1,'#DDD5FF']])+lin('iris',[[0,'#4A1A8C'],[.5,'#A04BFF'],[1,'#FF9BE6']])+lin('st',[[0,'#E9FFFF'],[1,'#4FDCF5']])+rad('glow',[[0,'#8FF8FF',.85],[1,'#7DF9FF',0]]),
  /* ponytail */
  `<path d="M188 86C208 34 272 42 280 104C286 154 252 178 262 218C266 236 280 242 284 238C282 268 244 276 226 248C206 216 226 176 222 146C218 116 204 100 188 86Z" fill="url(#tail)"/>`
  +ln('M212 70C246 66 262 100 254 132C248 160 236 184 242 222M206 84C236 90 242 124 238 150','#FFB3E0',3,.7)
  /* legs */
  +both(leg)
  /* skirt: two soft layers */
  +`<path d="M118 256C108 282 98 300 90 314Q102 326 115 317Q130 330 150 319Q170 330 185 317Q198 326 210 314C202 300 192 282 182 256Z" fill="#7A5BF0"/>`
  +`<path d="M119 250C110 274 100 290 94 302Q105 314 117 305Q132 317 150 307Q168 317 183 305Q195 314 206 302C200 290 190 274 181 250Z" fill="url(#sk)"/>`
  +ln('M128 262C124 280 120 292 117 303M150 264V304M172 262C176 280 180 292 183 303','#D42D86',2.6,.55)
  /* neck and top */
  +`<path d="M140 178h20C160 194 164 199 174 203L150 214L126 203C136 199 140 194 140 178Z" fill="#FBD0B9"/><path d="M140 184Q150 194 160 184L160 190Q150 200 140 190Z" fill="#EFAF94" opacity=".6"/>`
  +`<path d="M126 204Q150 218 174 204C180 224 178 240 180 254Q150 264 120 254C122 240 120 224 126 204Z" fill="#fff"/><g transform="translate(150 234) scale(.42)"><path d="${STARP}" fill="#FFC93C"/></g>`
  +ln('M120 253Q150 263 180 253','#FFC93C',5)
  /* arm on hip */
  +ln('M182 214C214 222 216 244 190 252','url(#jk)',19)+`<circle cx="186" cy="253" r="8" fill="#FFDCC8"/>`
  /* wand arm */
  +ln('M118 214C94 226 78 214 77 188','url(#jk)',19)+ln('M68 187Q77 191 86 187','#7DF9FF',4)
  /* jacket */
  +both(`<path d="M128 200C108 202 104 214 107 230C109 242 111 250 114 258Q123 262 131 257C136 238 132 220 140 206Z" fill="url(#jk)"/>`+ln('M114 256Q123 260 131 255','#7DF9FF',3.5)+`<path d="M128 199Q136 200 141 206Q136 220 128 226Q120 214 128 199Z" fill="#7762D6"/>`)
  +`<circle cx="117" cy="236" r="3.5" fill="#FFC93C"/>`
  /* wand */
  +`<circle cx="58" cy="110" r="44" fill="url(#glow)"/>`+ln('M80 194L63 128','#fff',6.5)+ln('M80 194L63 128','#C9A8FF',3)
  +`<g transform="translate(58 108) rotate(-12)"><path d="${STARP}" fill="url(#st)" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M-9-6Q-6-14 0-16" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>`
  +`<ellipse cx="75" cy="174" rx="9.5" ry="9.5" fill="#FFDCC8"/>`+ln('M69 171q6-3 12 0M69 176q6-3 12 0','#EFAF94',1.7)
  /* head */
  +both(`<ellipse cx="91" cy="142" rx="8" ry="11" fill="#FBD0B9"/>`)
  +`<path d="${HEAD}" fill="url(#skin)"/><path d="M93 130C98 108 124 124 150 118C176 122 202 108 207 130C200 116 180 130 150 126C120 132 100 116 93 130Z" fill="#E9A98F" opacity=".45"/>`
  +cheeks+eyes('#3A1C55')+both(ln('M111 112Q121 105 134 109','#B0408F',3.6))+smile
  +both(spark(91,160,7,'#FFD34D'))
  /* front hair: side-swept fringe */
  +`<path d="M88 148C70 76 112 42 154 42C200 42 228 80 212 148C210 128 206 114 196 102C190 110 182 114 172 116C177 108 178 100 175 93C158 114 130 122 107 116C96 124 90 134 88 148Z" fill="url(#hair)"/>`
  +both(`<path d="M91 122C76 148 88 176 78 204C96 200 108 176 103 150C101 136 97 128 91 122Z" fill="url(#hair)"/>`)
  +ln('M168 58C152 84 128 98 106 104M182 66C186 78 186 90 180 104','#A836B8',2.6,.45)+ln('M104 84C112 66 128 56 146 53','#FFD1EA',7,.85)
  /* hair tie */
  +`<g transform="translate(200 78) rotate(14) scale(.72)"><path d="${STARP}" fill="#FFC93C" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>`
  +spark(30,52,12)+spark(34,236,9)+spark(266,316,11)+spark(112,26,7)+spark(22,164,6,'#7DF9FF')+spark(256,24,8,'#7DF9FF'));

 const biscuit=wrap(rad('fur',[[0,'#FFC987'],[.6,'#F7AC5C'],[1,'#E58F3C']],'.42 .3 .75')+rad('cream',[[0,'#FFFFFF'],[.7,'#FFF6E8'],[1,'#F6DFC0']],'.45 .35 .7')+lin('ear',[[0,'#EE9A48'],[1,'#F7AC5C']])+lin('ban',[[0,'#3FD0BE'],[1,'#1B9C8E']])
  +lin('iris',[[0,'#3A1F12'],[1,'#A4642F']])+rad('blush',[[0,'#FF7F8E',.55],[1,'#FF7F8E',0]]),
  /* tail */
  `<path d="M206 336C242 342 268 314 262 282C260 268 246 266 242 278C238 296 226 304 206 304Z" fill="url(#fur)"/><path d="M262 282C260 268 246 266 242 278C241 284 239 288 236 292Q244 288 248 296Q254 288 262 296Q263 289 262 282Z" fill="url(#cream)"/>`
  /* body */
  +`<path d="M106 214C84 250 74 298 82 340C88 374 212 374 218 340C226 298 216 250 194 214Z" fill="url(#fur)"/>`
  +both(`<path d="M92 304C70 312 62 344 74 366Q92 380 116 372C122 348 116 312 92 304Z" fill="url(#fur)"/><path d="M62 366C60 352 78 348 92 352C108 354 114 364 112 374Q110 386 88 386Q64 386 62 366Z" fill="url(#cream)"/>`+ln('M80 372v8M92 372v9','#D9B98F',2.6))
  /* front leg */
  +`<path d="M112 270C104 304 108 340 112 362L142 362C146 334 146 300 140 274Z" fill="url(#fur)"/><path d="M106 372C104 354 116 350 127 350C140 350 150 356 148 372Q146 386 127 386Q108 386 106 372Z" fill="url(#cream)"/>`+ln('M121 372v9M133 372v9','#D9B98F',2.6)
  /* waving paw */
  +`<path d="M184 262C204 264 220 246 226 218L254 226C250 264 222 300 188 298Z" fill="url(#fur)"/><path d="M220 226C208 208 222 184 240 186C260 184 270 208 256 228Q238 240 220 226Z" fill="url(#cream)"/>`
  +`<ellipse cx="239" cy="215" rx="8.5" ry="7" fill="#FFB3BF"/><circle cx="226" cy="204" r="4" fill="#FFB3BF"/><circle cx="238" cy="198" r="4.2" fill="#FFB3BF"/><circle cx="250" cy="203" r="4" fill="#FFB3BF"/>`
  /* chest fluff */
  +`<path d="M114 236C104 256 104 280 112 298Q122 294 128 310Q138 304 150 322Q162 304 172 310Q178 294 188 298C196 280 196 256 186 236Z" fill="url(#cream)"/>`
  /* bandana */
  +`<path d="M98 214Q150 244 202 214Q208 226 200 236Q184 246 172 248Q160 272 150 278Q140 272 128 248Q116 246 100 236Q92 226 98 214Z" fill="url(#ban)"/>`+ln('M104 234Q150 260 196 234','#fff',2.6,.55)
  +[[118,236],[182,236],[136,246],[164,246],[150,262]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2" fill="#fff"/>`).join('')
  /* ears */
  +both(`<path d="M80 138C56 100 50 52 66 34C76 24 122 58 132 98Z" fill="url(#ear)"/><path d="M86 122C70 94 66 62 74 52C82 48 108 72 116 98Z" fill="#FFC2CC"/>`+ln('M84 110Q92 102 88 92M94 106Q100 98 96 88','#FFE9DC',3.5,.9))
  /* fluffy head */
  +`<path d="M150 82C156 74 168 76 170 84C204 90 226 114 230 146C242 154 242 166 234 172C240 184 232 194 222 195C210 218 182 230 150 230C118 230 90 218 78 195C68 194 60 184 66 172C58 166 58 154 70 146C74 114 96 90 130 84C132 76 144 74 150 82Z" fill="url(#fur)"/>`
  +`<path d="M150 84C140 98 146 122 134 140C108 150 84 164 78 190C90 218 118 230 150 230C182 230 210 218 222 190C216 164 192 150 166 140C154 122 160 98 150 84Z" fill="url(#cream)"/>`
  +both(`<ellipse cx="92" cy="188" rx="15" ry="10" fill="url(#blush)"/><ellipse cx="114" cy="150" rx="15.5" ry="18" fill="url(#iris)"/><ellipse cx="114" cy="151" rx="8.5" ry="11" fill="#1C0F0A"/>`+ln('M100 140Q106 130 118 132','#5B3317',3)+ln('M104 118Q112 112 122 116','#FFE3BF',6))
  +[0,72].map(x=>`<circle cx="${119+x}" cy="143" r="5.6" fill="#fff"/><circle cx="${109+x}" cy="159" r="2.7" fill="#fff"/>`).join('')
  +`<path d="M134 190Q150 198 166 190Q166 216 150 216Q134 216 134 190Z" fill="#8E2F45"/><path d="M140 204Q150 196 160 204Q160 224 150 224Q140 224 140 204Z" fill="#FF8296"/>`+ln('M150 203v12','#E8607A',2)
  +ln('M150 180V190M128 187Q138 198 150 190Q162 198 172 187','#4A2A1C',3.6)
  +`<path d="M134 170Q136 163 150 163Q164 163 166 170Q164 182 150 184Q136 182 134 170Z" fill="#33201C"/><ellipse cx="145" cy="168" rx="6" ry="2.6" fill="#fff" opacity=".65"/>`);
 const g=(name,raw)=>({name,get svg(){return ownIds(raw)}});
 return {neve:g('Princess Neve',neve),luma:g('Luma',luma),biscuit:g('Biscuit',biscuit)};
})();
