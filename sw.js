const P='dersdar-',C=P+'v5',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
/* Yalnızca kendi (dersdar-) eski önbelleklerini siler; aynı alandaki diğer uygulamalara dokunmaz */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const net=r=>fetch(r).then(x=>{if(x&&x.status===200){const c=x.clone();caches.open(C).then(k=>k.put(r,c))}return x});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    /* Sayfa: önce ağ (en fazla 4 sn), olmazsa önbellek */
    e.respondWith(Promise.race([net(r),new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html'))));
  }else{
    /* Diğer dosyalar: önbellekten hemen ver, arkada güncelle */
    e.respondWith(caches.match(r).then(hit=>{const f=net(r).catch(()=>hit);return hit||f}));
  }
});
