const N='s2s-v3',A=['./','index.html','boutique.html','data.js','manifest.json','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(N).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=N).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin)return;
const r0=u.pathname.endsWith('/data.js')?new Request(q,{cache:'no-store'}):q;
e.respondWith(fetch(r0).then(r=>{if(r.ok){const c=r.clone();caches.open(N).then(x=>x.put(q,c))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||(q.mode=='navigate'?caches.match('index.html'):0)||Response.error())))});
