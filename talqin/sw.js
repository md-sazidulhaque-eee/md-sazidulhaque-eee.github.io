// Keeps the app and the Quran text available offline. Written by build.mjs.
const V='talqin-c80a81ab05',F=["./","app.css","app.js","manifest.webmanifest","data/surahs.json","data/ref-v6-45.json","data/en.json","data/bn.json","data/tajweed.json","fonts/digital-khatt-v2.woff2","fonts/figtree-latin-wght-normal.woff2","fonts/figtree-latin-ext-wght-normal.woff2","ort/ort-wasm-simd-threaded.mjs","ort/ort-wasm-simd-threaded.wasm","icons/icon-192.png","icons/icon-512.png"]
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('talqin-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
// These headers let the listening model use several processor cores. GitHub Pages cannot send them itself.
const iso=r=>{if(!r||!r.ok||r.type==='opaque')return r;const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','credentialless');h.set('Cross-Origin-Resource-Policy','same-origin');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)).then(iso))})
