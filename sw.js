// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'050c628e7eaedf'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Catalog-BiEpsqb7.css":"bd920840d99bb8e27589a99baa5e1544c560f4ac9d6c0e96f26e1fca6c1efe38","assets/Catalog-CXTgIU2S.js":"d8721cfad543780133ebf9981bf6e0466b5ab6b28c3f1dc5658d0773a0dcb6ce","assets/EarCards-C5VeXYNY.js":"d52fc39ef0ab5e59d23c521bfa51484b4ba5371ce9a6e5bb115ce850ceeaf05a","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-B85ezfhr.css":"65541f0a3ac0a6d7d95ec4d606314a183c165cfd8c80f5d309e157b8d1abb593","assets/Edit-ByFkDUxf.js":"59cea88518aa00593c7545b7264f4536acb55acaaf1b8a5c4a5bfb524bb3c86f","assets/Room-DC1LKoxa.js":"08fd6e30c743448c9ca35e0dba96b5ccb0a3a4207436bc221d212b156eb60fd1","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-q3BG1s1A.js":"080114a5e024f70649ee1d09954920bfcdd0f1eae7bc91b203dccaabc5395fe4","assets/Shelf-ChIjRgyU.js":"086584deb68e3e5bd0a35aa2912731965c4120e0e32de068055eeebcebaa8e60","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CPSPUHyS.js":"33970f148882c734235b89b3cdfe5e84c123136874e35e5e270bd65efd27805c","assets/arrow-up-DGwn2z3J.js":"67f207663d3a633866531085cdc276ed5612222ed8bf21b098422047ee30b7e6","assets/audition-hINCWFN2.js":"2fa0d45ad79307e0f615084d476a72a652d30073d9337299a4c7332e075f756f","assets/backup-DxlF2JeS.js":"27eb06d178126846ef0dd5c23f055626f83888e268a0be448316e1092d899eab","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/guitar-DlT6LHnU.css":"d3b193651af02c4da6c984171e6a81d62d280d16c9383708bde3e6307e10288c","assets/guitar-DuI2whii.js":"52fda90b3188245bfffd7ae11a1bdb86c643673b47b112bfb173333b8fde6f0a","assets/guitar-HpMwZbCx.js":"4aa63e6c5cfe467ebfa780a70eb7e2f2d2ae266fc26970940cc01922e64b34d0","assets/index-B9y0GjWN.js":"61341e8556bf7818192bb17ccac4ca5acb23afd28d40f30dae2b94ef9b581ee8","assets/index-YiuT9neF.css":"50cddf9c409b814581090dc2e56a07955f161b40863aaeb7c98df3c4fe763e2e","assets/intake-DEfiHNyS.js":"1dbd37412e33822d89b5f8f338366c9b2be728027587caf7acc390d2b5b1c8dd","assets/jsQR-WFYGmlvi.js":"b08a04e63785da47dd68942fe4b32512345be377aca894f08e94e5dcc7128ca5","assets/library-Cv5GXBpF.js":"2bf8c9b64c838eb223b5041d29097ae31db7cc3c6f4c78366d26545f7b41d7e6","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-Bu3AZ-Z9.js":"ae041c0b5d046f58ba0100c6a6d5f4f30764651066dd42b43839e9c92fe3b795","assets/repeat-2-BL_k5DX9.js":"56472786609ac33d1eaef631aa0e84b8bf1fdd03e71be9642837dc28a9983c05","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"8bcad893d1f76d0a972767cdd221f555ccdf4dfecce32006893c4417bf4e0c84","licenses.txt":"82e4a6f1fc14ecaffcccbe4bfba56755736e15345d5e0780ae04e87f7fafaef1","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
