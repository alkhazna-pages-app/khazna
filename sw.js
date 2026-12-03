const V='alkhazna-v103';
const OCRC='alkhazna-ocr';
const OCRH=['cdn.jsdelivr.net','tessdata.projectnaptha.com','unpkg.com'];
const FILES=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf('alkhazna-v')===0&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.search.indexOf('nc=')>-1){e.respondWith(fetch(e.request));return}
 if(OCRH.indexOf(u.hostname)>-1){
  e.respondWith(caches.open(OCRC).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(fr=>{if(fr&&(fr.ok||fr.type==='opaque'))c.put(e.request,fr.clone());return fr}))));
  return;
 }
 if(e.request.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/')){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put('./index.html',cp))}return r}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))));
});
