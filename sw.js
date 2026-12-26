// Página: tenta a rede primeiro (3 s) e cai para a cópia guardada. Demais arquivos: cópia guardada primeiro.
const C='viagem-d5518919',A=['./','manifest.webmanifest','figtree.woff2','gabarito.woff2','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('viagem-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){const u=new URL(r.url).pathname;if(!/\/(index\.html)?$/.test(u))return;e.respondWith((async()=>{const c=await caches.open(C);const rede=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put('./',x.clone());return x});e.waitUntil(rede.catch(()=>{}));const g=await c.match('./');if(!g)return rede;return Promise.race([rede.then(x=>x.ok?x:g),new Promise(z=>setTimeout(()=>z(g),3000))]).catch(()=>g)})());return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(g=>g||fetch(r)))});
