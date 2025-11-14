
const CACHE='casoque-v1';
const FILES=[
 '/detective_que_pia_pis/',
 '/detective_que_pia_pis/index.html'
];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));
});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
