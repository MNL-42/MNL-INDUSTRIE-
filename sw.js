self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('mnl1').then(c=>c.add('./')))});
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')))});
