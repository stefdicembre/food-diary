// Keeps the app's own files on the phone so it opens with no signal. Holds no diary data.
const V='food-diary-5b30ec27b3',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png','figtree-latin-wght-normal.woff2','gabarito-latin-wght-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('food-diary-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
