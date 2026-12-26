// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'32261319b06b9f'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BG8Z61uX.js":"8c112f11d10328c9f3ff5824d052b0eca7f747a654f00075fcd71590eb2f11c6","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-DGcgeBMK.js":"ddef8f35ff3d532b14f25996fcab5ef892df53f4217cf316436077c042087251","assets/EarCards-1SZ01etQ.js":"6de3309fe9bde927351dcf3b9143305a3809d0abc8d9c6ab375dcbbce52248b0","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-BMExER8r.js":"fe554b866bd4826deeb8e1346410c5b970c996beaab8dcec6460818e0de33e07","assets/Edit-CJYTPpM2.css":"2b3436943e5cd173274adaf1f1912c2ef641efcee0163b1c9a3e38a0b2a30020","assets/FindRecording-EAobf8PZ.js":"c57635c25e18c8b6e6cd999e3d9e4f51c69761e7fa39d0d88ee6b05f24505fe2","assets/Library-BkGdJ4V0.js":"0e09b9a99788acdcf169b4056e13870d6816f9d067279be1522d947433f64e20","assets/ReadChecks-B_rpn9sC.js":"4764f0306546f2f6fe21f923bb19e731889c1a86e2e6cb148c843df4213da7b1","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-DehpL1BP.js":"f67b2f35a85fde83216639e2be1276632736b038429be9e3f5e9b66d784eab2f","assets/Room-zH5B5e8P.js":"31858a37f4842137d7d14ca9dfa4d8a4b58851fe8d475ee36ff6d11bab15dd1a","assets/SelectRecording-gg2E7Axh.js":"777e154d2ff840cc82813830f663615890aeda0cffcadde30e2c487898e1b580","assets/SheetStudy-BWn9mkr-.js":"2b19ee2d674a9d960dec2f7eff33958f030c65f11d4dfec8289470e1b7a5223c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-5NdjXrVT.js":"ec7172ef5b291c42856753f80fd80e448122e47499f38789749d2c5da00e4775","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/Storage-hIpyycc-.js":"11ec6dedaf2d8ce77fe433ef52c1ef1cc98a5ea81d0c00640573d4f90a140284","assets/audition-C6JVFxKz.js":"952bc4ba0ed4cadcaa9f177342bc5a9fd43d771d4e81f12edacc1fe947fa209a","assets/backup-DIv2sklU.js":"847b449533d36da4fb13e4d08ec9d553fccffb10d2a3eb2375828b5fe0b21f8e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/finder-Ea15CniN.js":"6a5a03a2aae14b8ada58de628eb0c229b057564166be5a352285fa5be13ea4f7","assets/index-By4PVQIe.css":"f8d1e6eca33d1494bb1d8797a812a409310b98fd31ab07d095999fd6126e2dd6","assets/index-DKWi6VJl.js":"16118a8d1f19e27ba6c4a5dffe2e7724839a45dbf1d77fccb50b1c895eb5ffe5","assets/jsQR-D01U_PMe.js":"e426808b29c215569f313329aab7a57c758cfc81efa8dd520927ee5759700f39","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D6W22yN7.js":"75f5bf2111501d571ce0f8722e02fd30a279478299ddb3693724ed3739e97207","assets/printPage-voiJC0_8.js":"8d552b48cee601dc4a60356357583f6ee95dbfaa9a11550aba6f92de9c238b40","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-PDi0bClY.js":"a897c05fb497d3deca6e4731fa903fcd8670f5f6c0946a681f0ce5ff113a3e96","assets/redo-2-C6kA6L1g.js":"1051691a025ec639b6c0aef0d7b692ea2cba5de597dcf105169cbda6dd9b10dd","assets/repeat-2-D7tSwCk3.js":"fa35afee57389794f63ab63561b29b2e1200d19777d335fe68c69380e990ac6d","assets/zoom-out-DfVGmwFO.js":"ce42515a7e8bb1550adc3433a790ffd3378b550c0ddf0f76395d02202bb96b4f","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"f262862757d821671a3808a13eabbe2e324082db24919136b440b07d43f2c386","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
