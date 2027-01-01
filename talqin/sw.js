// Keeps the app and the Quran text available offline. Written by build.mjs.
const V='talqin-4b2187c9ce',F=["./","app.css","app.js","manifest.webmanifest","data/surahs.json","data/ref-v6-45.json","data/en.json","data/bn.json","fonts/digital-khatt-v2.woff2","fonts/figtree-latin-wght-normal.woff2","fonts/figtree-latin-ext-wght-normal.woff2","ort/ort-wasm-simd-threaded.mjs","ort/ort-wasm-simd-threaded.wasm","icons/icon-192.png","icons/icon-512.png"]
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('talqin-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))})
