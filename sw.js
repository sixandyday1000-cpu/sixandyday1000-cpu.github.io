// 啟用前先存好整個網頁；打開時交出手機裡存好的那一份。
const VER='5c81fe0792',C='lawshell';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),o=await c.match('shell');
 if(o?.headers.get('X-Ver')!==VER){const r=await fetch('index.html?'+VER,{cache:'no-store'});if(!r.ok)throw Error(r.status);const t=await r.text();if(!t.includes("const VER='"+VER+"'")||!t.trimEnd().endsWith('</html>'))throw Error('incomplete');await c.put('shell',new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8','X-Ver':VER}}))}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
 e.respondWith((async()=>{const r=await(await caches.open(C)).match('shell');if(r)return r;try{return await fetch('./',{cache:'no-cache'})}catch(x){return fetch('./',{cache:'force-cache'})}})())});
