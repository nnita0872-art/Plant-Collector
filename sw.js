const C='plantdagboek-v39',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
/* removes every older cache, including the piles of index.html?v=... copies older versions kept */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>caches.open(C)).then(c=>c.keys().then(ks=>Promise.all(ks.filter(q=>new URL(q.url).search).map(q=>c.delete(q))))));self.clients.claim()});
/* network first; only the app's own files are kept (one copy each), version checks and photos are never stored */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin||u.searchParams.has('v')||r.headers.has('range'))return;
 const nav=r.mode==='navigate',key=nav?'index.html':(u.pathname.split('/').pop()||'index.html');if(!nav&&!F.includes(key))return;
 e.respondWith(fetch(r).then(res=>{if(res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp)).catch(()=>{})}return res})
  .catch(()=>caches.match(key).then(x=>x||caches.match('index.html'))))});
