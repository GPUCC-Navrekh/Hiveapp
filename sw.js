const K="hive2";self.addEventListener("install",e=>e.waitUntil(caches.open(K).then(c=>c.addAll(["/","/icon.svg"]))));
self.addEventListener("fetch",e=>{if(e.request.method=="GET")e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener("push",e=>{const d=e.data?e.data.json():{};e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{if(l.some(c=>c.focused))return;
  return self.registration.showNotification(d.title||"Hive",{body:d.body,icon:"/icon.svg",tag:d.chat,data:d})}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("/")))});
