/* Guarda o app (index.html) no aparelho para abrir sem internet. Só funciona em páginas https. */
const C='rota-brasil-v1';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html'])).catch(()=>{}));
});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    const m=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>null);
    e.waitUntil(net);
    return m||(await net)||(await c.match('index.html'))||Response.error();
  })());
});
