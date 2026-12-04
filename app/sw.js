var C='mzakra-v91';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);if(u.origin!==self.location.origin)return;
  if(r.mode==='navigate'||/\/app\/(index\.html)?$/.test(u.pathname)){
    e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put('index',cp)})}return res}).catch(function(){return caches.match('index').then(function(m){return m||Response.error()})}));
    return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&res.ok&&res.status===200){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)})}return res})}));
});
