const CACHE="amora-static-v7-santa-flight";
const ASSETS=["./","./index.html","./category.html","./product.html","./cart.html","./wishlist.html","./search.html","./gift-finder.html","./reviews.html","./assets/css/style.css","./assets/css/festive-motion.css","./assets/js/data.js","./assets/js/app.js","./assets/js/festive-motion.js","./manifest.webmanifest","./favicon.svg","./assets/images/hero/holiday-2027-720.webp","./assets/images/hero/holiday-2027-1200.webp"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("amora-static-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(req,copy)));}return response;}).catch(async()=>{const cached=await caches.match(req)||await caches.match(req,{ignoreSearch:true});if(cached)return cached;if(req.mode==="navigate")return caches.match("./index.html");return Response.error();}));
});
