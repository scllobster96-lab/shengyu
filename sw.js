// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0ec04335ff25ed'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DLXj-n0-.js":"2cbc09067dfe70ac40e0f97cf4a634af44256df26a3791adc315ddb203c69657","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-DusmFTHH.js":"4ac4a902ae6a9eb7435729c301b76e8535127dbf78f2e5d138509d88aa86f822","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-OORFYWbe.js":"9ff562a12e609f4ac18c58e80acd051bfee3bf95895b168711be246b89c77a31","assets/Edit-7zUDuC2I.js":"c32af572b559b0c503536715ea3d24af2848bdc0f7d61d1ec415d3334b90b368","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/ReadQueue-Cwy_v2T0.js":"90a9bb77c0c883eeee57ef7af8bfd17936ec4af95e78d6b806d2d5b82dfb4366","assets/Room-CWOsU384.js":"7c2c8f569829c03105fcac933925da1fa081249bdbe5b42e3130b66c5656235e","assets/SheetStudy-CbZNaeZu.js":"4f57fe242409f22ccbdbc05e7269a83fe7a2006cec59644a85b4ad0e34b2eb4c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-F2AuExUz.js":"57054d884126c5537676f93048855f8d3405b9d05201f61cdfd092f26faefb85","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C116eXgP.css":"c7e7f6791da1dbb4e576855121dd98d445fe6edc7dab82aeaa1fd3b731abbd27","assets/SourcePicture-D2GG_4SP.js":"fb602597cfc72292de310b46551ab57c942cb2f39856c612ee74ba55793e2445","assets/Storage-Cf4vnyT4.js":"4ee7cbe3d75473971edc99deb752424dccd76c11eaf189863c74e0553cb24ca7","assets/audition-BemEBgQZ.js":"6c02f0d63a5731f6cad928423173bab70727b1c529bb1575df39c927668d6421","assets/backup-rDX0CJv6.js":"6ae73e85de14a9ff5176974b5b8aec543224ecc0a355a89df928108ca5566234","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/guitar-BAHYKyQ_.js":"7cf1c2939e4e39ac738c149e3046f754242922368450d78a41714d8557138f30","assets/guitar-Cz3lm7di.js":"f7cb4c179186688b4c1684045a7fe486b4e191e0d8aeaf6bf5c17af27dc27d53","assets/guitar-hqG07UOQ.css":"5286f1789e3d82bef9b77ee527de10a26dc57d50f045f2108b7ff01e77d10a78","assets/index-YSEg5I30.js":"41366781fafd6c0e3473e456d903b8193f7f6d569fefdc6b8c6a8ae6caa4c7a4","assets/index-YiuT9neF.css":"50cddf9c409b814581090dc2e56a07955f161b40863aaeb7c98df3c4fe763e2e","assets/intake-d09KAPt8.js":"997f5dbd65fea40b79b80002749e49bd17cd36f86ca94529b63001d291ffe00d","assets/jsQR-CLw5Ipcb.js":"cbe0b25ae9d0fa92f8adaf7ff5623af445bd0d7d521cee8e06f57e70465961ae","assets/library-B6YpF019.js":"d8a8fdce8bdead4fd587b7d9082392496f0ebf8fee1690b4982eae95862ffe20","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BVGe7unm.js":"d0faab6a578314a073d0b3ea653c05eff95f9c919442eb8666048aa01fcbbd73","assets/printPage-D7Klx49s.js":"aca44f81c49660849e6261369cdfb029e1d5cd9a9abdbfeee4a56ec689be1b44","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BoAW2MsI.js":"46a47ba3a9cbebcacc9c7229049fe02bfa8682b1b6d5e45177f027f01b648690","assets/repeat-2-C4is0xHe.js":"36c1114c24b84652d4c93b940f3b53c6ca844079f543d0f5ce13f63f17ad28be","assets/zoom-out-L9h5b_rs.js":"c41a1b9834ffaa82c9bcd4847cf7366eaa229362affd04ae656545a75759103d","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c0f3ec44621150742cf72a6147db4d91a6ff2429cd1f386425055f50f9de8c8c","licenses.txt":"82e4a6f1fc14ecaffcccbe4bfba56755736e15345d5e0780ae04e87f7fafaef1","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
