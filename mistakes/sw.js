// 安裝時把整個網頁存進手機；打開時先交出存好的那一份，斷網也能用。有新版時下次打開就會換上。
const VER='47a5290391',C='app-mistakes';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch('index.html?'+VER,{cache:'no-store'});if(!r.ok)throw Error(r.status);const t=await r.text();
 if(!t.includes('app-build:'+VER)||!t.trimEnd().endsWith('</html>'))throw Error('incomplete');
 await(await caches.open(C)).put('shell',new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
 e.respondWith((async()=>await(await caches.open(C)).match('shell')||fetch(e.request))())});
