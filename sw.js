const C='doses-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'./index.html':r;
  const net=fetch(r).then(res=>{if(res.ok)return caches.open(C).then(c=>c.put(key,res.clone())).then(()=>res);return res}).catch(()=>null);
  e.waitUntil(net);
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>hit||net.then(res=>res||new Response('Offline and not cached yet',{status:503}))));
});
