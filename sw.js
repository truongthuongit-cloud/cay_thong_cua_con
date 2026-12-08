/* Lưu trang trên máy để mở được khi không có mạng.
   Khi có mạng: luôn lấy bản mới nhất rồi cập nhật bản lưu. Khi mất mạng: dùng bản đã lưu. */
const CACHE='cay-thong-v3';
const CORE=[
  '/be-trai/','/be-gai/','/app.js','/app.css','/audio/index.json',
  '/be-trai/manifest.webmanifest','/be-gai/manifest.webmanifest',
  '/img/icon-trai-192.png','/img/icon-gai-192.png'
];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(async c=>{
    await c.addAll(CORE);
    /* tải sẵn mọi file giọng mẫu (liệt kê trong audio/index.json) để mất mạng vẫn nghe được */
    try{
      const list=await fetch('/audio/index.json',{cache:'no-cache'}).then(r=>r.json());
      await c.addAll(list.map(f=>'/audio/'+f));
    }catch(err){}
  }).then(()=>self.skipWaiting()));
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

/* trả một đoạn (206) từ file đã lưu */
async function partial(res,range){
  const buf=await res.arrayBuffer(),n=buf.byteLength;
  const m=/bytes=(\d*)-(\d*)/.exec(range)||[];
  let start=m[1]?+m[1]:0,end=m[2]?Math.min(+m[2],n-1):n-1;
  if(!m[1]&&m[2]){start=Math.max(0,n-+m[2]);end=n-1}
  return new Response(buf.slice(start,end+1),{status:206,headers:{
    'Content-Type':res.headers.get('Content-Type')||'audio/mpeg',
    'Content-Range':`bytes ${start}-${end}/${n}`,
    'Content-Length':String(end-start+1),
    'Accept-Ranges':'bytes'
  }});
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);

  if(url.origin===location.origin){
    /* file giọng mẫu: đã lưu thì dùng luôn (kể cả khi trình duyệt xin từng đoạn) */
    if(url.pathname.startsWith('/audio/')&&!url.pathname.endsWith('.json')){
      const range=req.headers.get('range');
      e.respondWith(caches.match(url.pathname).then(m=>{
        if(!m)return range?fetch(req):fetch(req).then(r=>save(req,r));
        return range?partial(m,range):m;
      }));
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
