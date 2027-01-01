// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'e3ebbb3aca3516'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-4h2vZXxV.js":"9d03f6e87103dc51f3d0e295fba8c463c2f406653f70553ef213faf6c8cec8ed","assets/Catalog-CTTDsLZS.js":"8e5bff84ec7691d6b63636dda122a386f19235e9a354041e9add69e698fc5cb0","assets/Catalog-Cmu3qnsn.css":"56b0e2ef23a102a8662f5de7bc2870131126e50c4acce0298d942174229762e3","assets/EarCards-BYJfZNVu.js":"3e559329bbfbabf513def205eefecc0342bdbc6de8197f3b91422086a56aeae0","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-ClvrZHGx.js":"6efc9f124aca1f66c523eed57bda35f920b291e5b231495e87c49e6e59165ceb","assets/FindRecording-Bk8h-9ze.js":"35dd270643e7ba9bccf74426aabba970672a90b5cca36ac370001dda6116c685","assets/FindRecording-Cc8xnK0C.css":"4a8b5f94f9d3158dbb3a6a0f1731851e03eb0a6c264b5ec027759d2013d7e19f","assets/HealthDesk-BLofr7ry.js":"609c66d90ab2440f1cf82c788f250b27241c51bfb4e94c19710920a1dcb41a3c","assets/ImportDesk-CjVTl3Fw.js":"3afe0a3475392d4248cb54c4bb9a207fbf3ecce9bdc6707170e2a027635b7f66","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/LeadPages-BkDB6GVI.js":"7b21a12cd1860113ff80ecca507c972b234314cf1e08f74bb26848eb0c723a30","assets/LeadPages-D8qx9KlD.css":"ff714986d3c5db41c655ffe5ca66cdc3bbbbec216c08d5bc87934c928125f494","assets/Library-BDFaRche.js":"f3d1a0da79fade6e9d36498dc839dabd47ea316bee6bca17c11833f5c7f2852a","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-SFmau0nt.js":"9950cdfd31c96ad965b9dde6185f852299ee894d64196416941483a933bc9841","assets/Manager-jBttw7RB.css":"8b76d41c4984b97d459d95553d931d49827e3265e314807842cb45652e670e14","assets/PageDecisionPanel-BH0j9fYQ.js":"a530ac1d143e119c9f9e498dabcd2a1db3553af3fe37d4d83426ed047fa0f6c5","assets/PageDecisionPanel-sFxcfWbX.css":"1a2d28193935c4963b50e6f2a5c9d755aa6e6c61b90f685f67bbb9ecf298b4be","assets/PairDesk-DaiKOyhS.css":"3a15b74b88f01a153cf72f22fc85335ff6be1b63efbf806cacd067a80955b4e8","assets/PairDesk-hNzbwBgY.js":"a44dc7106d06f903214549a4599df5330c9aba0be3749cebdde86c18e18df291","assets/ReadChecks-DuzgyHPm.js":"b06ed4fb091152187cbce076c3aa051bd0d040b18b3ef1e2f5edd8f0f0fadb29","assets/ReadQueue-B7TDUpb2.js":"cff340f5966acd6ea5233a2ee5c46c867e84347493e187d5483eae9a87cce517","assets/ReadQueue-SD0MD6Hx.css":"ab3f4140e7c9feb82b524f06d255a5fdd2cb58d731d3af8fe4e3986ad4562921","assets/RestoreDesk-DoE58HMC.js":"2c96542fd96a9c0df6e336b80659ab755b5d4ae6dfb9e5300d1ec5d813b6de19","assets/Room-BkVlZdBh.js":"110fe14ec6057a94320130304c9e0e75208284bad34fd4f05f4d299ef86e4645","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-Dfxnx_sl.js":"b41ccc60eb8837ed6735b08ffc069d4de130edcfce3208b24a16283634234d80","assets/SelectRecording-LmsvTBYW.js":"6c282eae99dac2ea28f1a818eb61ed9f041ad4350e4455c84befdcd0f8b98a4e","assets/SheetStudy-CeBxOATy.js":"07456a55f3d55e21b9c9641688c3f059aa3e400dadf1c129c5617158bd69b4af","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourceAudit-vcnnsXKa.js":"06dc9f4249db3b8ab53f35954143a238276de3245ad46ea4f7343863c14f9276","assets/SourceClock-l3A_ICtQ.js":"a94c45295a19613997043145b452b28edf5e5b80d981232195a769bc6a6fb508","assets/SourcePicture-Ba4yzEme.js":"a3384af8c50cb07094bbcbd16061ecf355428c8e56a87e8b5a92757c5495e66b","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/Storage-BTG_KsIK.css":"ef3a54000c204f96aa7a9aaeee6fb46f96b7ae668b9e758f2a505ddbd59c4dfa","assets/Storage-Bahdk8lA.js":"9fe48275271639a3e7071b027a642f80c0d700592f6048e9eaf76ac8845927f8","assets/StudioHub-C7RTaU8O.js":"98a9b2e508d0534da7cfdb09233e167e804a330a43763c6dbbab9a854669f80f","assets/StudioHub-DygeCB1o.css":"9d71e6c88c07590aa22cfed4b39630e99290de2ca744806ed5112fc2b066440b","assets/TrimDesk-BRv5IEXS.js":"ca53f307fd1ccda29fa3a59d78c36390eac8fc3c4d34289c7a3ea7bee937521d","assets/TrimDesk-CtdiSvK2.css":"e191d0d23c6811faa4915fa9d675410185c60688bb96f5920bf550f4194c1336","assets/WorkSources-ChUmasUv.css":"96058edc864aa9a6de59941cbd059526f1dfa826c3c5ab300498fcd8b2c8da49","assets/WorkSources-cfwFylHk.js":"a62bea6b80a4092fe1c5893073636deba835d0d156c14d3cbfc4b6009abb938c","assets/archiveArrowUp-BH3Cahut.js":"feca2447c23c62e97219824afc9c8e1d4103c1ae871de521b45fc7b978c7ec6b","assets/arrow-up-CmAlT-un.js":"f7cc8f32aecb12c3fb0c96274476c257e4642e0f234f2bac892f1219210c7c02","assets/audio-CetK2V2B.js":"4f217e9a25142f66873d4dcbcc95fad88debcc0af880a14eaf96d3095ca89b1d","assets/audioSession-BxvqaQ2Q.js":"a72bbba5695985f4df83c8eb55da9536a5598ff65860872bee789eba232e6df7","assets/audition-CCjefYTc.js":"454adb1c2d5b923687b5f59ca385f8df9ee756d2cf879ef41527ea72af5e90aa","assets/available-D2LAswmC.js":"99e573013f2550f6c38b1fedfd470e28b414a1925013aa5c0f313834a4ef6e21","assets/bookDirectory-DldjxcL5.js":"da59b6b2c240f2f17cebe60c1972922a6ee75d97849cd11fbbf1deb5ada33cc7","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-4ELsqex6.css":"e4307e1661d42a65b2e9a797de4ae23355dd4ce7c6c961be80a78f98b3fd0293","assets/chevron-up-J8T4yAV8.js":"0392ae4bd9ed1579201b8382db093dd49d168fa0e9eb80c151055c88af69b964","assets/circle-check-DpjDBl93.js":"5246786b20046182994d01e3e4446dd9c0c3146a4d72f603852623d55b855ed0","assets/copy-CEYaEyLa.js":"fca30b9ce6cfe679fa73c742ae86957563ee49fdc70822aaddc6ff27aba04b82","assets/external-link-C76XCcKl.js":"172d04caf7fcfc7d664bb4b2405f2fce0ba09cb7faf192db699ba90deab834b6","assets/eye-off-D-cw209x.js":"7dc994c3d6b506086fa37d03cffd86f454716e31424d16bf00cdcf2e276d090a","assets/finder-DGm7QPQ6.js":"6eca115b5fb71895d3e7e04fdc4a16da048f0caa1d89ed0fafa3376724ee4cfe","assets/finder-DvMYZYEw.css":"857d69f94b9851ebe5be35bdd116eadea5e2b561f7890204b3be66abba015e75","assets/groupBooks-CZH8Ov1d.css":"6fa853a97dc84d9112a4da3de095fb262329aa21a08c9daf141c41f91056135f","assets/harmonyPlan-B27iQZ-m.css":"0a6a8cb1ff47ebe4be606853a5ab5baddc171ed86a4af635a54db29bd887caa6","assets/harmonyPlan-D_KHH8vG.js":"1915bc68336a66339a3315f12b4120c1b77d5d7d69c82b71e962bafb988977d1","assets/index-CFFKgHW0.css":"1944883a1a8d5530c9606ffa88514d8d72f63c972afad25b6f3cf9598cb21ba8","assets/index-CXJX7Ukl.js":"1d6a8cf7f97be9d39a2a65f7a5348edd4ef7e032ba3de5bf91eede4feb6b2c4d","assets/jsQR-Dt0xlwLM.js":"7e22fe341fed534bbe9d386cf9003554d7fc716409e3ca02aeb1b649baeaf4eb","assets/lockKeyhole-B_TsGIlg.js":"cfecb9d9c8d964e3b79dd8e55fcc5a59d9d6c2aca46b090a11b1ed6d714b4e39","assets/maximize-2-Fq7N-Apf.js":"65d1eb9045a26f522d1d16c55e984f32ee8c786afbe795f9e6529fda0dc50a5f","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-dbRpzEhe.js":"55950e8a15f8c33a1c9939af6044eb1d7edb0bc6967ce367aa16302fb5dd5a90","assets/pairing-DJSKFgBv.js":"d5ba80a5412f61e726f2fea338ff4bf97022884560ebe6e6aa29b2ba6f80b026","assets/pen-line-ST460X43.js":"7337589c59907570df5430b57b52560644de3ee24811bbbd8f856b49cd2d1170","assets/photoReceipt-ClUd8BBR.js":"84e6cbb3d31389c08492ac61cf6c945ec23d295be499e28dde9b9a7c16c7f467","assets/portable-BAqs2wwn.js":"129c59ddffcdbf5d3d6622f6bd099c9fdc10dd41e20ca5e4114563803469801f","assets/printPage-C-L9cMr1.js":"7e2dcf8c387a84d921267581be81c8a0a577291ed9429464f0f46b30fbc3a4bf","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-zXG4EPTS.js":"ba1978f3850fdac3eb0e4800fa24f1589957168dccecc107ff6f2ca7a3117ba2","assets/redo-2-CIFVBhoU.js":"f39f9def488933dfd00bc4e38ccc66cf7ee71d86c0dd4a4679f4d8cf1ca9905b","assets/repeat-2-BwZd0cyZ.js":"01403ec507f924ccc0e5cdc255ebc6fa5c7c907a5cfcab657aae4be4fc6737b2","assets/rolldownRuntime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","assets/sourceAudit-D6mxYBcH.css":"24b84762ca0e11c086f531e8a45d4b72e45ae8305eb0355acbb16cfc1e6858b6","assets/star-DNP2YVFw.js":"7b1d95b3da70df8ded8e810a05592e1f77acdd2baf4c42ce58443f9dad55b648","assets/submissions-C4UXe0WX.js":"a2eebddf799b4a4d101d5e1cfe4b715314a5cce0c4b5fb03c1e7637f53168791","assets/trimDisplay-CzJXKYNB.js":"49fae0d51407f239281786282129dad472ddaaa71943fa0165f0a8f1c2d70bc7","assets/zoom-out-DuZeLSuf.js":"e82221d3a18433cfef522156c6b28ae920d4cf6afeb85a196d7b2c039834c49d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b1d3d7e77c4212b412df3476a1e12933d298ae525761237ab970db91b4b84592","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
// Incomplete first installations live outside the active shell namespace.
const resume='shengyu-resume-'+encodeURIComponent(SCOPE.pathname)
const paths=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,SCOPE).href,hash]))
const cap=4*1024*1024
async function verified(url,response,inspect=false){
  if(!response||response.redirected||response.url!==url||response.status!==200||
      Number(response.headers.get('Content-Length'))>cap||!response.body)throw Error('static response')
  const clone=inspect?response:response.clone()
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
  // Reuse normal HTTP cache entries only when the exact build digest agrees.
  // A fresh request handles stale (including still-fresh index.html) responses.
  const request=cache=>fetch(new Request(url,{cache,credentials:'omit',redirect:'error',mode:'same-origin'}))
  const response=await request('force-cache')
  // A rollout can temporarily cache a missing file. Revalidate a negative
  // cache entry just once, while respecting throttles and server outages.
  if(response.status!==200&&response.status!==404&&response.status!==410)throw Error('static response')
  try{return await verified(url,response)}
  catch{return verified(url,await request('reload'))}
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

async function prepare(cache){
  const keys=await caches.keys()
  const prior=keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE&&/^[a-f0-9]{14}$/.test(k.slice(PREFIX.length)))
  if(keys.includes(resume))prior.push(resume)
  // This registration's own public files only. Never use the global match
  // API, nor copy any response merely because it has the same path.
  const sources=await Promise.all(prior.map(k=>caches.open(k)))
  await eachAsset(async url=>{
    for(const source of sources){
      const file=await source.match(url)
      if(!file)continue
      try{await verified(url,file)}catch{continue}
      await cache.put(url,file)
      return
    }
    await cache.put(url,await checked(url))
  })
}
async function saveProgress(cache){
  // Only a first install can lack a live shell. Keep at most one partial
  // set in this scope, never serve it, and reverify on every reuse.
  const partial=await caches.open(resume)
  for(const req of await partial.keys())if(!paths.has(req.url))await partial.delete(req)
  await eachAsset(async url=>{
    const file=await cache.match(url)
    if(file)await partial.put(url,await verified(url,file))
  })
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE)
  try{await prepare(cache)}
  catch(e){
    if(!self.registration.active)await saveProgress(cache).catch(()=>{})
    await caches.delete(CACHE)
    throw e
  }
  await caches.delete(resume).catch(()=>{})
})()))

let checking,repairing
async function check(repair){
  const cache=await caches.open(CACHE)
  await eachAsset(async url=>{
    if(repair)await asset(cache,url)
    else await verified(url,await cache.match(url),true)
  })
}
async function status(main,repair){
  const match=typeof main==='string'&&paths.has(main)
  try{
    if(repair)repairing??=check(true).finally(()=>{repairing=undefined})
    if(repairing)await repairing
    else await (checking??=check(false).finally(()=>{checking=undefined}))
    return {match,complete:true,version:CACHE.slice(PREFIX.length)}
  }catch{return {match,complete:false,version:CACHE.slice(PREFIX.length)}}
}
self.addEventListener('message',e=>{
  if(!e.source?.url?.startsWith(SCOPE.href))return
  if(e.data==='APPLY_UPDATE'&&e.source.type==='window')e.waitUntil((async()=>{
    const send=value=>e.ports[0]?.postMessage(value)
    try{
      // Activation retires the old manifest. Another open score can still
      // need its old, lazily-loaded modules, particularly while offline.
      const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
      if(windows.some(w=>w.id!==e.source.id&&w.url.startsWith(SCOPE.href))){send('in-use');return}
      await self.skipWaiting()
      send('applying')
    }catch{send('deferred')}
  })())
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
