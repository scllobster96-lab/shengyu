// Serve only the exact build manifest. Never cache an API response, private file or ticket.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7e0531ed765183'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"d2353441622184b4f68e771b6cb20e6aeda90ef128a9450ed7780098994df144","art/start-390.png":"ce1f3102c98429bb0596e89c275b490c2de0450b0fab5d1b4014b417e1c40376","art/start-393.png":"3d7e20d0d454f021c1ae9926d7f780ada9be67bfc3a7fbfe7c68b1ec8a10014c","art/start-402.png":"41cf09c3468116c747fbc4d46edd733b313e7a15dd2a3e851d9fe347370dd2a1","art/start-414.png":"5465f4369cc3443396811817cc86d01c87539b3c197b5dbe29eda4646142640e","art/start-428.png":"d0f9f37a305756c06fb48680a454ddad1c7fc6cc5c3bd0ad8f4cabea808b414e","art/start-430.png":"933b527c23a2b6c4ec489a634559b5e60f1b984918c45ff419cbad115a7bd3d4","art/start-440.png":"8705b6cdea9b3fd059e325123eafe594d881f22b41bdfd2e890e07025d25f927","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/capture-0EP6gWcF.js":"e299ce58e598a88edb854612ca1787d86788e1a73069ff6c481eaffaabfe5036","assets/index-2c_L1Vxj.js":"b7e8e6d63fed6932bfed8cad5dfda54c48310fec475925bbe7b836532fcfba37","assets/index-CVXi25nv.css":"f3e09848c43aa5f11e35bac9c07268fbe7d42255522e70a90d20db7233ffd62d","assets/jsQR-CAToMdHQ.js":"58384f2e67350191431c2ee72e905f30f6f6847ecea152b7d2914413220b6e4d","assets/measure.worker-Cth7_I3s.js":"b6fd4f140b60437212988f646200aa7685c0863d0cf11f00f576f1b49e4b71b7","assets/probe-XcdoPzFL.js":"a4cada759632e0f09716a19b1aaf2c2dcf4e4db9b2f84fa8d56f17001b331b4b","icon-180.png":"51ac144739a14fec02f5a9a3cb57c24a9791817141ec683a0b16697056304a41","icon-192.png":"936a370aa18f1f82541ea6af764baa06a517cd83a7c8798fe56ff3ceddc09d7f","icon-512.png":"7eff685b7c920809e6da1a8b5c333181e2ad00dc54f146d6c1924876c43c5f37","index.html":"4029ccd6798dbd3988d4ef262c61d62998d067dead403dd56f4105a0146b0943","licenses.txt":"9270b54a74ff976e64943a8769d5648395aac3aeaaedf6648bbf3d9b2d035cbf","manifest.webmanifest":"110b805fca28b3d80c00aaf917a317b43932aaf6155a45ead8db44dbda737716","mark.svg":"deb4c2435fc7c23eb293a003a4486f0815482e7321b86b847d9b4a42c1a084d9"}
const paths=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,SCOPE).href,hash]))
async function checked(url){
  const response=await fetch(new Request(url,{cache:'reload',credentials:'omit',redirect:'error',mode:'same-origin'}))
  if(!response.ok||response.redirected||response.url!==url||response.status!==200)throw Error('static fetch')
  const data=await response.clone().arrayBuffer()
  if(data.byteLength>4*1024*1024)throw Error('static size')
  const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
  if(sum!==paths.get(url))throw Error('mixed or corrupt release')
  return response
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  const todo=[...paths.keys()]
  // Bound concurrent validation on small devices. Activation requires the whole release.
  await Promise.all(Array.from({length:4},async()=>{
    while(todo.length){const url=todo.pop();await cache.put(url,await checked(url))}
  }))
})()))
self.addEventListener('message',e=>{
  if(e.data==='APPLY_UPDATE'&&e.source?.url?.startsWith(SCOPE.href))e.waitUntil(self.skipWaiting())
})
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>(k.startsWith(PREFIX)||/^shengyu-shell-[a-f0-9]{14}$/.test(k))&&k!==CACHE).map(k=>caches.delete(k)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url)
  if(req.method!=='GET'||url.origin!==SCOPE.origin||!url.href.startsWith(SCOPE.href)||req.headers.has('authorization')||req.headers.has('X-Studio-Token'))return
  const home=url.pathname===SCOPE.pathname||url.pathname===new URL('index.html',SCOPE).pathname
  const path=home?new URL('index.html',SCOPE).href:url.origin+url.pathname
  if(!paths.has(path))return
  event.respondWith(caches.open(CACHE).then(async cache=>{
    const result=await cache.match(path)
    if(result)return result
    const response=await checked(path)
    await cache.put(path,response.clone())
    return response
  }))
})
