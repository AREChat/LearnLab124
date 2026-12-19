// 自動で作られます（node tools/build-fe-quest.js）。直接は 直さないでください。
const C='feq-v10-861c6ac9';
const PRE=["./","index.html","dist/core.js?v=8047861b","dist/b.js?v=dd737f8b","manifest.webmanifest","icon-192.png","icon-512.png","voice/end.mp3","voice/lv.mp3","voice/ng1.mp3","voice/ng2.mp3","voice/ng3.mp3","voice/ok1.mp3","voice/ok2.mp3","voice/ok3.mp3","voice/perfect.mp3","voice/start.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.indexOf('feq-')===0).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const T=ms=>new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);if(u.origin!==location.origin)return;
  const page=q.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
  if(page){ // 画面は、ネット優先（3秒まって だめなら 控え）→ 更新がすぐ届く
    e.respondWith((async()=>{const hit=await caches.match(q,{ignoreSearch:true});
      try{const r=await (hit?Promise.race([fetch(q),T(3000)]):fetch(q));if(r&&r.status===200){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r}
      catch(err){if(hit)return hit;throw err}})());return}
  // dist（ハッシュつき）・音・画像は、控え先（速い）。なければ ネットから取って 控える
  e.respondWith(caches.match(q).then(hit=>hit||fetch(q).then(r=>{if(r&&r.status===200&&r.type==='basic'){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r})));
});
