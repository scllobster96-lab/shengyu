// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'6a1297982b6ab3'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CjV3G21P.js":"1aa11227052bf2b0a5fbc1b0362d32c0c7299b35b742071d36ed03882cb0cc3d","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-DpcsSfaV.js":"454727c9d2d8314ebe5bb5c83ff7ed938ca4e18c64e88478f5daeba7c5c20e20","assets/EarCards-CTcV7VqJ.js":"9aca9d7a92ea652155000123457c1ee0719e693cbeac4fd95ec543ecce76dec0","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/Edit-Du8Q-qX7.js":"bef48ce95302377b2e201bcb8744bba10d8487440fc8938a1c003736e3eefd0d","assets/ReadQueue-C229NOC5.js":"b5944fea5baf76bf46f4a3e22b279dec2c1eb7a5d38deb4e8d7592b03ac77dcc","assets/Room-C36Fld6n.js":"a9591dad4925380c97f1640be21cc9c6d79e685004bf909978b9f5afa955a050","assets/SheetStudy-C3AkNRnZ.js":"e67bea48773a4d965cbedb14ac32f0d2fdef771558ec8e193fb3b89286cd581a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-BCNrmKxZ.js":"80e6f9b5bb6577dc3aad86bb3ae10beb1d5887b950c04bf00693c1f4a693ced3","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C116eXgP.css":"c7e7f6791da1dbb4e576855121dd98d445fe6edc7dab82aeaa1fd3b731abbd27","assets/SourcePicture-D-R5pMS8.js":"ba30c786e295ab62704d1457f6ee2619d948b5002ec5f313b6b190f352f7c87c","assets/Storage-Zyt-HJUj.js":"99d31105ae074e56be8f9a2b4b3b8e85b4a8135ce14177a5bce6bebf0a9a12b6","assets/audition-BVhcbaL_.js":"52eb820c62917c9274c404ec479d69145967ccd1defe184ce05becf741713e68","assets/backup-DgmMswpW.js":"c9815791251e09d29adec251262a4bde4395114b1141ba4bbc6e0005efd9ca29","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/guitar-BftbL8xM.js":"73447bba524149b32a86e972f46dc160abe5cbf0681e592e4c8f498368da74ae","assets/guitar-DJAFfLRI.js":"05d5d5113bfe7aadc610958859731368aa2cb523ffe85791774bb4691ef617a0","assets/guitar-hqG07UOQ.css":"5286f1789e3d82bef9b77ee527de10a26dc57d50f045f2108b7ff01e77d10a78","assets/index-BNKjcMLR.js":"b78a8482d78a3355590542ae649fb4377eaeafc4b88bc1fbf38b976a0bdaf2f9","assets/index-YiuT9neF.css":"50cddf9c409b814581090dc2e56a07955f161b40863aaeb7c98df3c4fe763e2e","assets/intake-PxOznhIl.js":"cf941737727ed5a2640a31dc25256e39381f6803d3dc58938fc4afa8f29e071d","assets/jsQR-CWI-jkMA.js":"fde91672ca944be14d23fd93ea47771e8b94dc0d68b674bbb77e1cad7c344926","assets/library-By6pDX-A.js":"4bad44b1f5a28185d72ca2326479e12c43bbe024202a7b5b75bc911fc3ffec53","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DYMPqTR-.js":"946178806ea10588314a88e98ac9131ace4589347e0773df50ec630d1a1b461b","assets/printPage-DAGf2CjM.js":"4d96a7f00d22c9c436f5f42c1ad610b79fc4736f07f753ae19812fdddfc4ac95","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-HUItLmEE.js":"4d98c86f50332f562c68182f86f68472f414a698716538b411daa99d33a3f7d2","assets/repeat-2-BeabMqC6.js":"878c158371384fd7214fcbd4d5abfe44c8d1bad3e72152b640adf462f5746006","assets/zoom-out-C2C1FMks.js":"c56409a7666020e0d7ff84927fad1f735b9110d151c45fb9477e580563ee8dff","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"f0b21987bb41ad32c7a21fcecf6fdb86172d6ab50dee030e24d05abf0fde7df0","licenses.txt":"82e4a6f1fc14ecaffcccbe4bfba56755736e15345d5e0780ae04e87f7fafaef1","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
