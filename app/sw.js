var C='mzakra-v5';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(k){return k.addAll(['./','./index.html'])}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(function(x){var c=x.clone();caches.open(C).then(function(k){k.put('./index.html',c)});return x}).catch(function(){return caches.match('./index.html')}));return}
});
