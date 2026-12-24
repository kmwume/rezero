// 온라인이면 최신 파일, 아니면 저장해 둔 파일 사용. API 요청은 건드리지 않음
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('rz1').then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)));
});
