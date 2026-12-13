const CACHE='shengyu-shell-1b4734f54ed818'
const FILES=["art/cover-0.webp","art/cover-1.webp","art/cover-2.webp","art/cover-3.webp","art/scene-0.webp","art/scene-1.webp","art/scene-2.webp","art/scene-3.webp","art/start-375.png","art/start-390.png","art/start-393.png","art/start-402.png","art/start-414.png","art/start-428.png","art/start-430.png","art/start-440.png","assets/SignalsmithStretch-Bav8mAzD.mjs","assets/capture-EWwuIU83.js","assets/index-4_I0xdMD.js","assets/index-D9FCf8pY.css","assets/measure.worker-BX9e_sts.js","assets/probe-XcdoPzFL.js","icon-180.png","icon-192.png","icon-512.png","index.html","licenses.txt","manifest.webmanifest","mark.svg"]
const scope=self.registration.scope
const paths=new Set(FILES.map(name=>new URL(name,scope).pathname))
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  await cache.addAll(FILES.map(path=>new Request(new URL(path,scope),{cache:'reload'})))
})()))
self.addEventListener('message',e=>{if(e.data==='APPLY_UPDATE')self.skipWaiting()})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith('shengyu-shell-')&&k!==CACHE).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(scope))return
  const home=url.pathname===new URL(scope).pathname||url.pathname===new URL('index.html',scope).pathname
  if(!home&&!paths.has(url.pathname))return
  const path=home?new URL('index.html',scope).href:url.origin+url.pathname
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const result=await cache.match(path)
    if(result)return result
    const response=await fetch(path)
    if(response.ok)await cache.put(path,response.clone())
    return response
  }))
})
