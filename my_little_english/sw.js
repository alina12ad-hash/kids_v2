const CACHE="mle-v13";
const TOPICS={
animals:["cat","dog","bear","rabbit","lion","elephant","fox","monkey"],
fruits:["apple","banana","orange","pear","strawberry","grapes","cherry","watermelon"],
vegetables:["carrot","tomato","cucumber","potato","onion","pepper","corn","broccoli"],
toys:["ball","doll","teddy-bear","car","blocks","kite","train","puzzle"],
family:["mother","father","sister","brother","baby","grandmother","grandfather","family"],
home:["house","room","kitchen","bed","table","chair","window","door"],
colors:["red","blue","yellow","green","orange","purple","pink","black"],
numbers:["one","two","three","four","five","six","seven","eight"]};
const FILES=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./assets/topics/colors.webp","./assets/topics/numbers.webp","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/apple-touch-icon.png"].concat(Object.entries(TOPICS).flatMap(([t,ws])=>ws.map(w=>`./assets/${t}/${w}.webp`)));
self.addEventListener("install",event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)))});
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET")return;
 const store=res=>{if(res&&res.status===200&&new URL(req.url).origin===location.origin){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res};
 if(req.mode==="navigate"){event.respondWith(fetch(req).then(store).catch(()=>caches.match(req).then(r=>r||caches.match("./index.html"))));return}
 event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(store).catch(()=>caches.match("./index.html"))));
});

