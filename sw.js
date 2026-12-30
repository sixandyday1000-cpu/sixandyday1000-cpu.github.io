// 啟用前先存好整個網頁；打開時交出手機裡存好的那一份。
const VER='1323b0df25',C='lawshell';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),o=await c.match('shell');
 if(o?.headers.get('X-Ver')!==VER){const r=await fetch('index.html?'+VER,{cache:'no-store'});if(!r.ok)throw Error(r.status);const t=await r.text();if(!t.includes("const VER='"+VER+"'")||!t.trimEnd().endsWith('</html>'))throw Error('incomplete');await c.put('shell',new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8','X-Ver':VER}}))}
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// 只管法條首頁；同網址底下的其他 App（/plan/、/mistakes/、/study/）不攔。
self.addEventListener('fetch',e=>{const home=new URL(self.registration.scope).pathname;if(e.request.mode!=='navigate'||![home,home+'index.html'].includes(new URL(e.request.url).pathname))return;
 e.respondWith((async()=>{const r=await(await caches.open(C)).match('shell');if(r)return r;try{return await fetch('./',{cache:'no-cache'})}catch(x){return fetch('./',{cache:'force-cache'})}})())});
