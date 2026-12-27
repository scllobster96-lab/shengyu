// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'1bef27cc9ab3a1'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BNnT2GyJ.js":"8455af455991d2ca8e2768b5cc44cdf93fb29dafec4863d176ae246dc6e21b42","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CbpS7R5C.js":"e03736cf8448b11a7bd3f6b0732a51eb7ae8dfa390313a993f330b0be684df75","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-jo4yFA1t.js":"9b19cc62ae80643fcf413096e87239db60dd28e8eced57bb083aa3ad860e641b","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-D5C32Q77.js":"f20d6dc4f36edb279cd7cd788edcad55352d56c8bde517758f0341fe9766fd52","assets/FindRecording-DhQbv-d8.js":"151b5ed9a80cc1aa8d2f851494d407b77e3be9b07e1a46e16262ddf7196bbc90","assets/Library-DEXVqSw3.js":"78fdbd2226918e76b09f05433861ee6386e0d42489f490d64478ac1cc760494e","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DkS4UvyH.js":"83c1cc059cd0ceda69205412c35c98d4371cbb264468af16297b212cc88e6314","assets/ReadQueue-C720mziG.js":"3fd0e280528858b8ce5e9f2af4059d786fb4f98022ef245121686c3da224b65d","assets/Room-BEEKsR8x.js":"88e30ad8f712e488627d77cde54cb326a9b56430a549a34bfe7f07176d53398e","assets/SelectRecording-D-9M7g4E.js":"45d779252ec341bce0a97a40c6e221d4bec44c41109b5fde315a1b947ef97efc","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Z_qNCSD8.js":"da2b3eb65763d711ac0b11e6e8c99de508d1650019d65c47dee76c75ad142b33","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Drlgr-hO.js":"5ad1601c74fd983a581243698d762c86c9eaa65cd378280ae3d017aec1d04565","assets/arrow-up-Bi1oP-f4.js":"aaa17a9708eb8703fc6e4a434cfd4e3d20414641da643be371b54a9f59059cbc","assets/audition-Cin__WEW.js":"898295dd5546416ae1e38d56b7c700b4f607e18b2ff07492646f16024ba66546","assets/backup-DCTomLqQ.js":"affc60339b48adce3a70070c101095abb465992f5dc448b2f5c1692c8ccfef72","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-C92bPXeo.js":"4ac4018eca2ac02c3f6a598940abb4a257bb38bb59a35b331c7b7198547aacfc","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-3A3n1exw.js":"9994372aeaf84d49555b7ca31c0ae7a2c3fa4eee92a9d57f8c054d1d37a2c7ad","assets/external-link-CXRvkO2i.js":"ec3c62e6cc9612b18a8713bfc895a20de34b57ec6fc3a64a9fa9455c1eb4aaac","assets/finder-BAVaek-h.js":"443b8ac91c8c2619b6b2bb1da36d697fab7b61753596ab6d5a440fa8a2ff2d0f","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-C98l77YJ.js":"2005d9e6df3ee879be3c603f808dafc4203b8f048149469fbef755c51a33c061","assets/index-CDMGJ19k.js":"a4ed1d109490832147d0656926c956e267ff210fce2574c46ea64c775d5d8efa","assets/index-QPSdfnU0.css":"72dd0dc84acf2fe7a9f069f7651a43b79729ec9d0cdcf13b909594d4085e7977","assets/jsQR-DL2AFyen.js":"85acba39922ac8e9324441b90d8e9b691d5ca100dbec02a6de100fee048d9b61","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-yleSOulT.js":"4bc4cb64b80a87cffe841b31e7a7b48fa0231e1795e72fa8f875ef585e493398","assets/printPage-BNu8y7rh.js":"0b10352e4661fe6be0d075254932eae2554f6718a54d1bf83d35ff3ecd465bba","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-CHAJBY27.js":"e57cd59eca2b336f1618e2caa1ddaceb7ee740e4bf44e66398fd150427a0454d","assets/redo-2-BmGe0mCF.js":"5c9504e69d28cfa111ec8d04c887d7b1f94b3ca2ae52d36530891fc223115cc8","assets/repeat-2-frLd7MCM.js":"bb4e936e36ee91e5614db3ebaddac503b2906a6efe67cc1fe24577cf1009b569","assets/zoom-out-DlbyDcuG.js":"0ca6025d98c862164dee32884be7e7ad94a3dd1ad3e70015fbd693cd8335a1e8","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d9246ecc9658bfd9ebbe8583a87d313b440172a193f721d59837e91da47bb7ab","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
