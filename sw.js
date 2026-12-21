const C="nova-v2";const FILES=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "maskable-512.png", "apple-touch-icon.png", "inter-latin-400-normal.woff2", "inter-latin-500-normal.woff2", "inter-latin-600-normal.woff2", "readex-pro-arabic-400-normal.woff2", "readex-pro-arabic-500-normal.woff2", "readex-pro-arabic-600-normal.woff2", "readex-pro-latin-400-normal.woff2", "readex-pro-latin-500-normal.woff2", "readex-pro-latin-600-normal.woff2", "space-grotesk-latin-500-normal.woff2", "space-grotesk-latin-600-normal.woff2", "space-grotesk-latin-700-normal.woff2", "config.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{const r=await Promise.race([fetch(e.request),new Promise((_,j)=>setTimeout(()=>j(0),3500))]);if(r&&r.ok)c.put(e.request,r.clone());return r}
    catch(_){return (await c.match(e.request,{ignoreSearch:true}))||(await c.match("index.html"))}
  })())});
