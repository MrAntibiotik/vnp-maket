const C='vnp-app-8';const F=["./", "index.html", "manifest.webmanifest", "sop/index.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon-180.png"];
let tc=0;function trim(t){if(++tc%50)return;t.keys().then(k=>{for(let i=0;i<k.length-1500;i++)t.delete(k[i]);});}
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&!x.startsWith('vnp-tiles')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus();}return self.clients.openWindow('./');}))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'||r.url.endsWith('.html')||r.url.endsWith('/')){e.respondWith(fetch(r,{cache:'no-store'}).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put('index.html',c));return n;}).catch(()=>caches.match('index.html')));return;}
  if(r.url.startsWith('https://tile.openstreetmap.org/')){const u=r.url.split('?')[0];
    if(r.url.includes('?vnp=1')){e.respondWith(fetch(u,{mode:'cors',credentials:'omit'}));return;}
    e.respondWith(caches.match(u).then(x=>x||fetch(u,{mode:'cors',credentials:'omit'}).catch(()=>fetch(r)).then(n=>{if(n.ok){const c=n.clone();caches.open('vnp-tiles-tmp').then(t=>t.put(u,c).then(()=>trim(t)));}return n;})));return;}
  if(r.url.includes('/sop/')){const net=()=>fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c));}return n;});
    e.respondWith(r.url.endsWith('.json')?net().catch(()=>caches.match(r)):caches.match(r).then(x=>x||net()));return;}
  e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
