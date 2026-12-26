// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'65d464530ffd5e'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BGyxhBH8.js":"c212adae026ef4d76dfd611333efa81df04f19ad08931512f0e04b70e538344a","assets/Catalog-C6IfOyXG.js":"8554167048ba0323c3711b15d9e3c2bea86c60ed069b10e1c8b5deea703d8296","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-C46iKOia.js":"f38ff8c4a5d3640b378ecbeb262bbe46cccfa4fab92150e28fc806ce153f0570","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-C67_Q77s.js":"53271417418ec542e7d83f071d6cb95b7b55514e6e28e7fc63caf48a361c64f8","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/FindRecording-DoYM9p06.js":"1d365024eb686d11f5f0d7bb3d1cf9efade5f544ec9bceb6ba3adab7a5668074","assets/Library-CpAZbC2p.js":"f1da868fb97717ae6a892ad6b35bd8555def768cf53d60bce207f11fbed1c5d7","assets/ReadQueue-DpQ9MWrB.js":"313740494672dd08f7237758a11636b91060590e3cada147c1447be26031486f","assets/Room-b-WIKKsh.js":"35d3cfb54b0b2427ad0fde36113d7dea5eddd792e91067fb341dd0681e58bc61","assets/SelectRecording-C7uHD-r1.js":"8744402467f730e85501f851f9f65811b55a544dfc6072c98f3a36bbc6a197e8","assets/SheetStudy-BRoKuBhV.js":"a32511ba222af44766d719c7072885b5aca8aa5e6df62e245f0a0a2530d8bcf0","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-CJnD4wks.js":"bf14b75fab84b4372dacadd0d59bc181cacd163b1a54a9d87ee0a3a78a44ee3c","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-CJwtOyM-.js":"e4c50a2dbccce288262816e3da386915f735f7968122ce279ef1baf05c541e0f","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/Storage-DfyHGtzy.js":"b83488de730427ba54bc18eaadfdd165208d4740f159cae6493179aa6da9b00e","assets/WorkChoices-CfG7qC6p.js":"d779cc556c37f5579a05aea65e572edc208b62f818f0f720e6c364cc90d70601","assets/audition-DJJkD_75.js":"a3264003c11fc2274010be73e4cd0d3b7e1b845d9083eb6fa3cfd3ee571e07b7","assets/backup-BEaog36h.js":"7d39623816c2b608320f2c57f8bbfa662895598fd9bc3b29f805432f8fe3eddb","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-DZ5L64Du.js":"54fc2ecafc3d7929f77718311dda3a7aff38ccaa33ce1eab03e5a0d156d7fbd6","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/guitar-BAdYagNd.js":"687cb4e1bd56d842a56cf68f5882916b7f8c2bf8e6cfa5de91abfec68521cd10","assets/guitar-BdhTloWg.css":"dfc8ade337606bf5749ac7a057f2b0eff897554daeade7e753a624b003e37193","assets/guitar-CTSZDm1z.js":"c06500b7e6f40cb5cc69162989ffc5be4ba57d066c3094412d86e0042bbc46e5","assets/index-DiRxF0M0.js":"16978ab9b612d5163bbc432d7cfbe134ad77aecae4e9c7edfca2677978883aa9","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/intake-CLWc6D1H.js":"12449e52be5ac51b0d4142df2a793c1a031ded866de96ebc50ef0a08c2e76c0d","assets/jsQR-CqbuALeX.js":"f8784ae85cdf838f27a7fffd68aca99b7a7c6dc6dcd4db1b0fa20b17f1820f23","assets/library-DT5HjBq3.js":"1a6bf7e76a08f478f97f4c3f1e1020d9fd23e9ea69285119b34e02870ca92828","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-pm62SSKF.js":"e34e51035a6a4a3d73f881042a38a465070a50eb849de571d61dfdf6c6213afa","assets/printPage-E1tmvUH4.js":"e94f1100a934a6423212b94e7aa121399e7f703c680fcdb39d3af2c1bd5d0b13","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CUreyPzd.js":"ae3186ac7a9626797496d7c7e8a5112f85b83726879d8ae9ac1296675cbb750d","assets/repeat-2-ZRxevwrw.js":"b657c0b1a209b54656d1f3b400e104160f956497a7a47c0b3ad07f007c887f2e","assets/simplified-BDHTXQPx.js":"1f10f0a4e8177e0608f5f9a166c275801157f7a7acc5bcd40401f2cecec93ea4","assets/star-hBIScZ81.js":"68af89f907b9e1c3b77d2c7b7b636f10327ceade5c03f36a72d029c82d6905e2","assets/zoom-out-uoMm_ZOf.js":"5a72bf3453a4a4633892924501d7e9cc485b045b72f51e239c11150944143a2a","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"429e836c15a15050e62d0490089bdbfb33816608ce7b809989ac8a30294fa04c","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
