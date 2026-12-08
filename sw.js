// Old root service worker retired: the planner now lives in /planner/ and Money Matters in /money/.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("planner-")&&k!=="planner-v7").map(k=>caches.delete(k)))).then(()=>self.registration.unregister()))});
