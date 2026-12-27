// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'2f18b654ce84e2'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CSFrUT7t.js":"529d84e2a2590e8f6384447cf1fe7042111b5a23597891b7be1df81692bb37dc","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-C7pKaJBd.js":"f7ec8824a46db6af2145ac8e8379ff1ee4a7820579c70eb7bf2ef61587c8fd3b","assets/EarCards-Ca3MFG19.css":"8e41fe5cd741735d6b4409012d85e59cac8d8138bbaf4a665f464d5b2208e82c","assets/EarCards-D-2nNv3d.js":"72f73a10518e78153cbf6bca2b059444adaac550845652bac526f0b4ec605bc2","assets/Edit-D90ELVp8.js":"26ea6c1517dbfb6eb7dfc4644e962b44b2523fe55b26bba65e2b4fe45aa92fa0","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-BxjVcN8L.js":"8054e2c8ad9abc3560a30af676d5f1ebde6436ad2c5d1ba70cf2ec43cc3d0a69","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-fcWFg7Mg.js":"c8555d20b8aaa0f6ee33fbbedbb6e988eee69dfa6b6486bf9f75d552138dc768","assets/ReadChecks-DvWf2m9c.js":"25444a6a8a5d3572541f87d473062c5932d5c33d4697970eaf7dc653d1570cc9","assets/ReadQueue-BFAZuye9.js":"f30606745284e91da301d7728368c92872e4f9a75bd2f601e57c700370d251b6","assets/Room-CdihxhWH.js":"b8e2e32c64b49cb88453b12f1520fb068ad50001cfabc0df0e22eb4a96eb6ed6","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-BJWcD609.js":"667a1c2673dd047680e8b602a06386c8289ce536e538ae0e643c75e02f7658b9","assets/SheetStudy-C9yb4ZYE.js":"a6915c71d1d8c42bd192d97f0db5840adafcf05813ee4bd36118e3463a0d65fe","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BxsltWx2.js":"19c6f7094b0b9d1f95b173a1227634a57abc2569b2458373a003c1b9c7dbd0e2","assets/arrow-up-0CFemPoR.js":"9f021d1d5ce6b575da4ffdadfc26a96d2762a743c63a885f096329fca0792ec0","assets/audition-DPD3OttE.js":"cdeb0ee10acee46db9df067bbbc82fa6812267635e348b1e7f8aac4bf00c498d","assets/backup-B-ElxKM-.js":"a8df9869a7c9e3e952b7a232523ed841667c8d7373db1323c2e0ab9fa666b69a","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DVvDADlt.js":"37940c0f2d9dab9dd433ee316bfdd28b1d70bce30fa2411b266466557799add5","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-COZxB7U5.js":"f61470cc5b5e849b4b54d46e9fa84917b1e008465d050d7a93c6ba76fb431749","assets/external-link-D2ayh3jL.js":"d62676501d61a2cb948a2df2358047c86a97600655e76bc6aa34b40044abc925","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-Di8nM_7W.js":"a7832c54d7fbdd366649f51d0321f333b6495a2b60fcc71700ccbf82f199acc0","assets/finder-K0m2zp1N.js":"f572b3e2b8fbaab73a9c8d2a9ff6dd6c88359b0ffa447b5594be9de8eab8c360","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-g0eDbds8.js":"1b9aaa4ee2477cd4d3cb69a0c7973a191b6818a271d3ada031c7f43144d067d0","assets/jsQR-CkM_hDi3.js":"97c0053a8aa379f9825430b34b212941104f18a155d47da3f7f9c997236b82e0","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-83gIrOO3.js":"4e41bc8ed8e929dd131edc23930329283ea8822bfd0c0cdae1ab652e4a73e440","assets/pen-line-CaGRmcuE.js":"9ca7947827a3cdcc9d95b7a91d4d8e970b13d6eafb69301d1708c8defb44a0ed","assets/printPage-7w1qzy56.js":"5166cfa282e1b1388a76a2a414b2eb37d9da73154c3a6fb6f3b4329d2c349d29","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-X-eN-Ocz.js":"8822c31e670231104b1e02ed3ede1267538c0731ae5db9dadf75f8904a0451bd","assets/redo-2-D7jfeN4-.js":"7c0540173b7904d8db1f72256dec2dff0350cc61c64510257cb2a642eea06ecb","assets/repeat-2-zxUXDYdR.js":"0833129be9d4b58ef86f923ad0b8791cfef81c15a7673bf7647f3eb7b8509650","assets/scan-line-zBOQnMDl.js":"e9495ae70f61b4f2e4b2ee7113a10caf77f667cc1020934cb4735c169ebbdab6","assets/zoom-out-Dl-kJ2VE.js":"529bf5ee7acc173e3eb0a052430bd3d63f89ec1498fad1f04b109dabf535c906","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"da4357c6d3d8012301d684da5af8b70370820b2409f805a89cca6e9def804173","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
