/* الخزنة ١ اتشالت — الـservice worker ده بينضف كاشه بس وبيقفل نفسه.
   مابيمسحش كاش تطبيق الخزنة ٢ (khazna2-*) لأن الاتنين على نفس الدومين. */
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k.indexOf('alkhazna-')===0}).map(function(k){return caches.delete(k)}))
 }).then(function(){return self.registration.unregister()}).then(function(){return self.clients.claim()}).catch(function(){}))});
self.addEventListener('fetch',function(e){});
