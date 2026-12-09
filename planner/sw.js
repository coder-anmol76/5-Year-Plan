const CACHE="planner-v10";
const SHELL=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","../supabase.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.host.endsWith("supabase.co"))return;
  if(u.origin===location.origin){
    // network first for the app (so updates arrive), cache fallback offline
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./index.html"))));
  }else if(u.host.includes("fonts.g")){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})));
  }
});

self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={title:"Planner",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"Planner",{body:d.body||"",tag:d.tag||"planner",renotify:true,requireInteraction:true,icon:"icon-192.png",badge:"icon-192.png",vibrate:[300,120,300,120,300],data:{url:d.url||"./"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.includes("/planner/")&&"focus" in c)return c.focus()}return clients.openWindow("./")}))});
