const V='phys-v3';
const CORE=['me.jpg','icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin){
  if(q.mode==='navigate'){e.respondWith(fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(h=>{const n=fetch(q).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(q,cp))}return r}).catch(()=>h);return h||n}));return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(q,cp));return r}).catch(()=>new Response('',{status:504}))))}});
