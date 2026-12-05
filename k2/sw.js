const V='khazna2-moved-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil((async function(){try{await self.clients.claim()}catch(x){}
var cs=await self.clients.matchAll({type:'window'});
await self.registration.unregister();
cs.forEach(function(c){try{c.navigate('/k2/index.html')}catch(x){}})})())});
