const P='alkhazna-v';
const V='alkhazna-v147';
const OCRC='alkhazna-ocr';
const OCRH=['cdn.jsdelivr.net','tessdata.projectnaptha.com','unpkg.com'];
const FILES=['./','./index.html','./manifest.webmanifest'];
const MDB='alkhazna-shell',MST='s';
function mopen(){return new Promise(function(res,rej){try{var r=indexedDB.open(MDB,1);r.onupgradeneeded=function(){try{r.result.createObjectStore(MST)}catch(e){}};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}}catch(e){rej(e)}})}
function mPut(k,v){return mopen().then(function(d){return new Promise(function(res,rej){try{var t=d.transaction(MST,'readwrite');t.objectStore(MST).put(v,k);t.oncomplete=function(){d.close();res(1)};t.onerror=function(){d.close();rej(t.error)}}catch(e){try{d.close()}catch(x){};rej(e)}})}).catch(function(){})}
function mGet(k){return mopen().then(function(d){return new Promise(function(res,rej){try{var q=d.transaction(MST,'readonly').objectStore(MST).get(k);q.onsuccess=function(){var v=q.result;d.close();res(v)};q.onerror=function(){d.close();rej(q.error)}}catch(e){try{d.close()}catch(x){};rej(e)}})}).catch(function(){return null})}
function mirror(){return Promise.all([['index.html','text/html; charset=utf-8'],['manifest.webmanifest','application/manifest+json']].map(function(x){return fetch(new Request('./'+x[0],{cache:'reload'})).then(function(r){return r&&r.ok?r.text():null}).then(function(t){return t?mPut(x[0],t):null}).catch(function(){})}))}
function shell(){return mGet('index.html').then(function(t){if(t)return new Response(t,{status:200,headers:{'Content-Type':'text/html; charset=utf-8'}});return new Response('<!doctype html><meta charset="utf-8"><div dir="rtl" style="font:18px system-ui;padding:24px">الخزنة محتاجة نت مرة واحدة عشان تفتح من غير اتصال. بياناتك على الجهاز زي ما هي.</div>',{status:200,headers:{'Content-Type':'text/html; charset=utf-8'}})}).catch(function(){return new Response('offline',{status:503})})}
function ensure(){return caches.open(V).then(function(c){return Promise.all(FILES.map(function(f){return c.match(f,{ignoreSearch:true}).then(function(m){return m||fetch(new Request(f,{cache:'reload'})).then(function(r){if(r&&r.ok)return c.put(f,r)}).catch(function(){})})}))})}
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES.map(function(f){return new Request(f,{cache:'reload'})}))}).catch(function(){}).then(function(){return mirror()}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf(P)===0&&k!==V&&k!==OCRC}).map(function(k){return caches.delete(k)}))}).then(function(){return ensure()}).then(function(){return mirror()}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var u=new URL(e.request.url);
 if(OCRH.indexOf(u.hostname)>-1){e.respondWith(caches.open(OCRC).then(function(c){return c.match(e.request).then(function(r){return r||fetch(e.request).then(function(fr){if(fr&&(fr.ok||fr.type==='opaque'))c.put(e.request,fr.clone());return fr})})}));return}
 var SP=new URL(self.registration.scope).pathname;if(u.pathname.indexOf(SP)!==0)return;
 var ownNav=(u.pathname===SP||u.pathname===SP.replace(/\/$/,'')||u.pathname===SP+'index.html');
 if(e.request.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/')){
  if(!ownNav)return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(r){if(r&&r.ok){try{var a=r.clone(),b=r.clone();caches.open(V).then(function(c){return c.put('./index.html',a)}).catch(function(){});b.text().then(function(t){if(t)return mPut('index.html',t)}).catch(function(){})}catch(x){}}return r}).catch(function(){return caches.match('./index.html',{ignoreSearch:true}).then(function(m){return m||shell()})}));
  return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||fetch(e.request).catch(function(){if(u.pathname.endsWith('manifest.webmanifest'))return mGet('manifest.webmanifest').then(function(t){return t?new Response(t,{status:200,headers:{'Content-Type':'application/manifest+json'}}):caches.match('./index.html',{ignoreSearch:true})});return caches.match('./index.html',{ignoreSearch:true})})}));
});

// redeploy nudge 137
