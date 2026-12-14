// The app moved to /littlespring/. This replaces the old offline copy: it removes itself,
// then sends any open window to the new address.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate('https://bastion797.github.io/littlespring/'+(new URL(c.url).hash||''));
})()));
