const C='vnp-app-6';const F=["./", "index.html", "manifest.webmanifest", "sop/index.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('/')){e.respondWith(fetch(r,{cache:'no-store'}).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put('index.html',c));return n;}).catch(()=>caches.match('index.html')));return;}
  if(r.url.includes('/sop/')){const net=()=>fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c));}return n;});
    e.respondWith(r.url.endsWith('.json')?net().catch(()=>caches.match(r)):caches.match(r).then(x=>x||net()));return;}
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
