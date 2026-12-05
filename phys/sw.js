const V='phys-v2';
const FONT_CSS='https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;900&display=swap';
const CORE=['./','index.html','manifest.webmanifest','me.jpg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(V);await c.addAll(CORE);
 try{const r=await fetch(FONT_CSS);const css=await r.clone().text();await c.put(FONT_CSS,r);
  const urls=[...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);
  await Promise.all(urls.map(u=>fetch(u).then(x=>x.ok&&c.put(u,x)).catch(()=>{})))}catch(_){}
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin){
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>h||fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(q,cp));return r})));return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(q,cp));return r}).catch(()=>new Response('',{status:504}))))}});
