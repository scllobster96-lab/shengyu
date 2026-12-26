// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'8a9696a32b46eb'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-3xCgZ0tr.js":"5b84e10852a232915e91d4faa759adbc0dd55783aad65bee38fffd029b53ef9c","assets/Catalog-3XhJz2lK.js":"45f2f13d8f99e98547c0017375faad027e4c7a8f8ffef091a41ea5f131ad675f","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-DKLq3nsf.js":"3700c6b79b4af258bebe1cc5ed046db9091c927e7553ad8cff5895b0e02981d4","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-DH3dLxGW.js":"fabd1cfb47d8daa11ff4dfb402dfcc7d5bbdd208f66087f06c8bd815efec889e","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/FindRecording-63UPAF5z.js":"acbd6b62498f8a1b853fabfc3efd0548989a4b20ed454ce6386576db63474c96","assets/FindRecording-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/Library-Dc1ZZ9yg.js":"2f0c1aaa0f3b6e6ef6d39fc15654cb771bc18c273cecdce8fca5ffa6061319e8","assets/ReadQueue-DqWTvs1T.js":"514e49051af941d3ff01957c4cc6ad6373f1e10af2424a78feb9dd3118763d3f","assets/Room-DFXcQ4Dw.js":"88be41bd38c3fb00e8b7782dbfa7cc7a951cd1745fc305d9e5743714fc39d6f4","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-j5H6RdQ_.js":"37f4fc578aea7f866754720adbfa601976484f9671aadec6b93260c4adc34308","assets/Shelf-Cc3mmkJ_.js":"f65b0934e395543a22695df46afa6bf616921ed43b071648b4effbe37ff53f89","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-Dy3-MPhh.js":"b05f2bd8ea9656db0e64e5e104fcd1683b004d4c04367d15bca7dca4ccd68abf","assets/Storage-BaJK433q.js":"d0295686a5fd47349c7235cb89f4a9897ffe6c72119cbe846dbfeaff6bc18597","assets/WorkChoices-0rNFX6hX.js":"86ba239956920b3c5f72c60b6b06e516b67d1f9a87dd0f0d0f904af53e13c189","assets/audition-CpAB7G7f.js":"5bd335fba47718001b717b4b36f0b98b1805a0ef8860af268f2a879b7942acbe","assets/backup-B_o4UQVK.js":"fbb381a91229215f7235a56d2721082b74a6de928f91dc9b4291393980fc6a87","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-CkA4X-PE.js":"cb05ed532db254298a005eff5b477a94f7e563a81eec83dbae2211e3d31aaef0","assets/guitar-CclgPQW1.js":"c3f8ef56ca6de09f501b89b71b53866370e01fa561244de1af035019ce8aa38e","assets/guitar-D5kiybIp.js":"68105636996ac7740f1b2f98eeac221d203312870c56fa31d2eca3d81e8dfddc","assets/guitar-HZ8uJnJO.css":"422bece97781d9c9bb5704cc95c6f762b0aed2aa088a5e32b540f1e18d2b142a","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/index-DtcopfbH.js":"368489220bbc62726b6fffd7c3f0ca5bd4e9ff6fae0a920acf9dea2ae25b8c26","assets/intake-Cp4QPi_P.js":"fd5f9b0d892bde88147e316e1078b0fc219ea21ba829cfe27d6c1569c5c0a366","assets/jsQR-CJbkS6C-.js":"270adff0c8291c71635f17ebdcc4e6fc397f877cb2e7d0d99c96b04845e6d36b","assets/library-YXg94jIN.js":"f1a8befaa4db398f54b005f1ef0c1c6f73a8e53a6144d6f95ed3a00a10e0f517","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Be_YrZRn.js":"966c46cca3f0349c8f3e3741603d95b61f72d76ed0c77a0863788e42ce0ef221","assets/printPage-CiG-UPyy.js":"849c48e97ed34083a50c2705436472ae929b9ec51f5c2a6694b2c7be20d341fa","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-HIkHduV1.js":"f04f5228621b1423851b53165e7f2f42d5ae2e2cb69ff2d41d0846cbcd2944b3","assets/repeat-2-CotypflK.js":"c453a7e3faf40e56e92daa280eb4d6c6aea9cebbda840ac05ba7e4842b26c5ad","assets/star-D0zcISu1.js":"8f3745c7f8fb210137549cf5961946398dc2afea2a0f63363d2124e712e386f6","assets/zoom-out-BEwnT1KZ.js":"a2c95a22326f257373943812f5911245c36265459992af57f91fc4beed00a4e2","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b8967ea0e346715148082c66174d0b035a2107d43c696ae064504defcdf43425","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
