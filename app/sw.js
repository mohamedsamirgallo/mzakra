var C='mzakra-v3';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'||/index\.html$/.test(r.url)){
    e.respondWith(fetch(r).then(function(x){var c=x.clone();caches.open(C).then(function(k){k.put(r,c)});return x}).catch(function(){return caches.match(r)}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){if(x.ok&&!/\.m4a$/.test(r.url)){var c=x.clone();caches.open(C).then(function(k){k.put(r,c)})}return x})}))
});
