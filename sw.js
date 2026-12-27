// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'ccc7b683454d4f'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-V9sHBW74.js":"eccde11898bbef865ee252cc08d99877fae0e5e4c6a91240c201d6f38505859f","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-DyhIVdcU.js":"7100260be630dcfa0360b0d43e4d993603c6fe37fba997c6db4816cf693457cb","assets/EarCards-CsckYj7L.js":"8f3b9a3699513c565718c86b6113bc9c584bfb8920b2303273f5a2a6a5f292f5","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-GXhQR4dD.js":"4115c279915dd85e6d3e46099e05e9fc8ef22e5a51777fe0903eb40c97f4b6f6","assets/FindRecording-n6qD8-As.js":"59c829343b2c69515aee62b21113787877e5b988dedb42f5bce9ef2f93a1f07c","assets/Library-CXmv9-SW.js":"27b099f7b2b1dbee8cf37c8622e91a925070f3a0fb3828eb285fef585c53642a","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DYK3vJyp.js":"1aa44889179de602d2aee7de6e9379b3f682673f991b5844435daa02005b9681","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-DpwcbgMt.js":"6239fbed55f7beb3ed3c734b8df814a205cf8de89e5e6bdb4df79e3753f43810","assets/Room-BQ0HUUXp.js":"3e0174e480b18277263cab3457ff6ea4adf513e692d1ee98800c41bc4da97a57","assets/SelectRecording-DfTV_5V0.js":"258f77d50ccc12948602cc81c3224f645c6cca7f8905723e42a24d23c21cc289","assets/SheetStudy-CiAwyw7N.js":"c7ef28d12124793cab13a63cd378dd52f1c09a944e9b1ee0a99afbf65330b6ea","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-b6AA5IFc.js":"119d50c3b11ce29847469988eca62d1ddabbb57b149372ef57bc11b1ed8e3053","assets/Storage-DH2JUkVC.js":"311b798d0d693c20d5493afba161877b428a045acd9c67c16f467ba2395fcc23","assets/arrow-up-C0aIGpXO.js":"f8fe15fb598cff6abbd2efc856405bd3fbdd2b9a86618a2779fa2bdad468ca1b","assets/audition-BrDanAJQ.js":"9748ae64f152fcf7204e60976af424bc275a9fd6e826ec65b4ba141500a7b228","assets/backup-xu0NyKID.js":"c546d6fe14343b042a6812d78be5d073984f925869f2b1dba215a45e8b50f422","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-B6HoOEld.js":"c939b6fcac13e59862cf1ce0ea5e1d468ad0c07f2564a0ac87bd9904c3ac7cd5","assets/external-link-Ciog1i4t.js":"a3490783af41e98cc918d07392a27bdea4db9a71338991c2faf7408bc99baa23","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CqzHDC7v.js":"d05191f5cd288880b18c5f92cfac441d97b7ae081a73a88a5658289c37a81c89","assets/finder-SGoTYta1.js":"436c5b0a191a9a281db665ef28de40d5adf31bd12d0fa64789b39ff04565806f","assets/index-BNhVGYXv.js":"c7949210e6060a61f9793a48680e9d7403261e7c9e2e1ee6652b2de34d338934","assets/index-CavvH-c0.css":"2519e60f1363499bdba090f8e8432f4e6b7e429d34ad2f1b999689389dfe1cfa","assets/jsQR-xyGsx0l8.js":"0e29ad725d6059bfa23c8a69e9f7a49c870811ce5f82c07cee69711f2235e892","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BrSlLY5J.js":"da8d3b1eaee55db3da4f79647b36893ba611184acdde5bbf0da5590891dab791","assets/printPage-uosNDXEC.js":"a07125c5fd9610520744bf0bb3cb3e577fc56f12236ea2598c4e44fc68627db9","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-BqqK0P87.js":"ef3f25ab2a4a7458deb3ae5cf84ca0956c8a46ea076697bc8fb4f54a35022480","assets/redo-2-DADXiRPt.js":"8451f73b9dc897e13265d590ff7cf20b16bc6db894f82cc7c804c391b0ef0b35","assets/repeat-2-2MV3emyy.js":"55a3287b792acc37ce54f00b3ef097e89c65ae7e389dc1b3ba8bbcabfe16f0cd","assets/zoom-out-BaX3ExNP.js":"83102da5eaac138e48e07cbf09b0fa0fa4df2283e4a47f92e61a68b57a7ceebe","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5584b13c83224cd58bbdc93005997b87dbc0ea3c7339f5b6cf160dd615d76eaa","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
const paths=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,SCOPE).href,hash]))
const cap=4*1024*1024
async function verified(url,response){
  if(!response||response.redirected||response.url!==url||response.status!==200||
      Number(response.headers.get('Content-Length'))>cap||!response.body)throw Error('static response')
  const clone=response.clone()
  const reader=clone.body.getReader()
  const chunks=[]
  let length=0
  try{
    while(true){
      const {done,value}=await reader.read()
      if(done)break
      length+=value.byteLength
      if(length>cap){void reader.cancel().catch(()=>{});throw Error('static size')}
      chunks.push(value)
    }
  }finally{reader.releaseLock()}
  const data=new Uint8Array(length)
  let pos=0
  for(const chunk of chunks){data.set(chunk,pos);pos+=chunk.length}
  const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),x=>x.toString(16).padStart(2,'0')).join('')
  if(sum!==paths.get(url))throw Error('mixed or corrupt release')
  return response
}
async function checked(url){
  const response=await fetch(new Request(url,{cache:'reload',credentials:'omit',redirect:'error',mode:'same-origin'}))
  return verified(url,response)
}
async function eachAsset(work){
  const todo=[...paths.keys()]
  let failure
  await Promise.all(Array.from({length:4},async()=>{
    try{while(!failure&&todo.length)await work(todo.pop())}catch(e){failure=e}
  }))
  if(failure)throw failure
}
async function asset(cache,url){
  const cached=await cache.match(url)
  if(cached){
    try{return await verified(url,cached)}
    catch{await cache.delete(url)}
  }
  const response=await checked(url)
  await cache.put(url,response.clone())
  return response
}

self.addEventListener('install',event=>event.waitUntil((async()=>{
  // Do not activate a shell with missing or mixed files. Let all of the
  // concurrent writes settle before dropping a failed candidate.
  const cache=await caches.open(CACHE)
  try{await eachAsset(async url=>cache.put(url,await checked(url)))}
  catch(e){await caches.delete(CACHE);throw e}
})()))
async function status(main,repair){
  const cache=await caches.open(CACHE)
  const match=typeof main==='string'&&paths.has(main)
  try{
    if(repair)await eachAsset(url=>asset(cache,url))
    const keys=new Set((await cache.keys()).map(r=>r.url))
    return {match,complete:[...paths.keys()].every(url=>keys.has(url)),version:CACHE.slice(PREFIX.length)}
  }catch{return {match,complete:false}}
}
self.addEventListener('message',e=>{
  if(!e.source?.url?.startsWith(SCOPE.href))return
  if(e.data==='APPLY_UPDATE')e.waitUntil(self.skipWaiting())
  if(e.data?.type==='SHELL_STATUS'&&e.ports[0]){
    const reply=e.ports[0]
    e.waitUntil(status(e.data.main,e.data.repair===true).then(result=>reply.postMessage(result)))
  }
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
  event.respondWith(caches.open(CACHE).then(cache=>asset(cache,path)))
})
