/* ژورنال روزانه — کار بدون اینترنت */
const CACHE='mona-journal-v24';
const FILES=['./','index.html','copy.fa.js','manifest.webmanifest','fonts/vazirmatn-arabic-wght-normal.woff2','fonts/vazirmatn-latin-wght-normal.woff2','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  /* صفحه: اول شبکه (برای گرفتن نسخه‌ی تازه)، اگر نبود از حافظه */
  if(r.mode==='navigate'||/\.js$/.test(new URL(r.url).pathname)&&!/sw\.js$/.test(r.url)){const key=r.mode==='navigate'?'index.html':r;e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(key,c));return res}).catch(()=>caches.match(key,{ignoreSearch:true})));return}
  if(false){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))});
