// Page: newest version when online, saved copy when offline. Everything else: saved copy first.
// Bump the number when an icon, a font or the manifest changes.
const SHELL='emta-shell-2';
addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','apple-touch-icon.png','fonts/cairo-500-arabic.woff2','fonts/cairo-500-latin.woff2','fonts/cairo-700-arabic.woff2','fonts/cairo-700-latin.woff2','fonts/cairo-900-arabic.woff2','fonts/cairo-900-latin.woff2','fonts/fonts.css','fonts/jetbrainsmono-700-latin.woff2'])));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('emta-shell-')&&x!==SHELL).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(SHELL).then(k=>k.put('./',c)))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(q,{ignoreVary:true}).then(r=>r||fetch(q)));
});
