// Network first (so updates arrive), cache as offline fallback.
const CACHE='cozy-v14',AUDIO='cozy-audio-3';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./fonts/fredoka.woff2','./js/art.js','./js/mascots.js','./js/games.js','./js/scenes.js','./js/stories.js','./js/app.js','./audio/index.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==AUDIO).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),same=url.origin===location.origin;
  // recorded voice clips never change: cache first, keep them for offline
  if(same&&/\/audio\/.+\.mp3$/.test(url.pathname)){e.respondWith(caches.open(AUDIO).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{if(res.ok)c.put(e.request,res.clone());return res}))));return}
  e.respondWith((same?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
