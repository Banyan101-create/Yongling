/* Keeps the last good copy of the page itself. The network gets a short head start; if it dawdles, the copy opens at once and is refreshed behind it. */
const C='yl-page',KEY=new URL('./',self.location).pathname;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.mode!=='navigate'||new URL(q.url).pathname!==KEY)return;
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(KEY),was=old?await old.clone().text():null;let shown=false;
  const fresh=fetch(q).then(async r=>{if(!r.ok||r.redirected)return r;const t=await r.clone().text();if(t.length>9e3&&t.indexOf('</html>')>0){await c.put(KEY,new Response(t,{headers:{'content-type':'text/html; charset=utf-8'}}));if(shown&&t!==was)for(const k of await self.clients.matchAll())k.postMessage('new')}return r});
  if(!old)return fresh;e.waitUntil(fresh.catch(()=>{}));
  const quick=await Promise.race([fresh.catch(()=>null),new Promise(y=>setTimeout(y,900,null))]);if(quick&&quick.ok)return quick;shown=true;return old})())});
