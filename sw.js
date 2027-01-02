const C='cam-'+'202701021606';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cam-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const k=e.request.mode==='navigate'?'./':e.request;
e.respondWith(caches.open(C).then(c=>c.match(k).then(h=>{const n=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n})))});
