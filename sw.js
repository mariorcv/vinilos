const C="vinilos-v1",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("vinilos-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
  const own=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!own&&!font)return;
  const net=()=>fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)));}return x;});
  e.respondWith(own?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("./"))):caches.match(r).then(x=>x||net()));
});
