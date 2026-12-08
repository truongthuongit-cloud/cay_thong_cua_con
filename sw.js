/* Lưu trang trên máy để mở được khi không có mạng.
   Khi có mạng: luôn lấy bản mới nhất rồi cập nhật bản lưu. Khi mất mạng: dùng bản đã lưu. */
const CACHE='cay-thong-v1';
const CORE=[
  '/be-trai/','/be-gai/','/app.js','/app.css','/audio/index.json',
  '/be-trai/manifest.webmanifest','/be-gai/manifest.webmanifest',
  '/img/icon-trai-192.png','/img/icon-gai-192.png'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

function save(req,res){
  if(res&&res.status===200&&(res.type==='basic'||res.type==='opaque'||res.type==='cors')){
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(req,copy)).catch(()=>{});
  }
  return res;
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);

  if(url.origin===location.origin){
    /* file giọng mẫu: đã lưu thì dùng luôn */
    if(url.pathname.startsWith('/audio/')&&!url.pathname.endsWith('.json')&&!req.headers.has('range')){
      e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>save(req,r))));
      return;
    }
    e.respondWith(
      fetch(req).then(r=>save(req,r)).catch(()=>
        caches.match(req,{ignoreSearch:true}).then(m=>{
          if(m)return m;
          if(req.mode==='navigate'){
            const p=url.pathname==='/'?'/be-trai/':(url.pathname.endsWith('/')?url.pathname:url.pathname+'/');
            return caches.match(p).then(x=>x||Response.error());
          }
          return Response.error();
        })
      )
    );
    return;
  }

  /* font chữ Google: dùng bản lưu ngay, cập nhật ngầm */
  if(url.hostname==='fonts.googleapis.com'||url.hostname==='fonts.gstatic.com'){
    e.respondWith(caches.match(req).then(m=>{
      const net=fetch(req).then(r=>save(req,r)).catch(()=>m);
      return m||net;
    }));
  }
});
