// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'1e0d6a5ee91e4d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D4XMXCVp.js":"5e23a2e9d064040513d18cc588807295c499c37dc2d9bb34a152d81a1a02bf7c","assets/Catalog-CuydG9_u.js":"53c6b6e54bc0c10627ac4f5cee95c4b1a970438467c63e204a67e4bf6419115a","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-B67nNrxz.js":"350d84ade831d46799e00e8111f34edf7364e46b1b4191c73b85c945a67779a1","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-C5xYNyuU.js":"0ccf6dd4fc93528473bcd0c1bea0ce1a1162741fb2b8e3db3c9355d0a69774e4","assets/FindRecording-CbLQLVWm.js":"6a7b5dbb90f21932a32246626966bcd4da0b1da3038e94c3ba0dc42a6d0223bc","assets/Library-BL_vzqiB.js":"d14cb9aea8c313fdc56ec156dcf06c4cf43038c30b58c52f35316b8bf7fb7cf7","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-DBbJRKla.css":"ad718b5db96fe542b45804ca18e9847125714d2ff3ee8c410bcacef53ce3ccca","assets/Manager-Yq3SuYtq.js":"28e73371dc519d738543f3c425a9b3c2f81728bddabc8303ed70b9a2ee02b99b","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-qsldzUkx.js":"6be4697dd68564289cc03bcd0e98ff36570dc3852f2db171d8c39e64a71b5f8b","assets/ReadChecks-5gdWM8t-.js":"8ca96362ee9221a5cb09362f075474f90f72a455d3809f8d7bc35a2ef0272d63","assets/ReadQueue-B0zHsEG4.js":"67554b748e77e08b7e47bbc9345779817126604282dd3957326d3af634793b02","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-brtikA8-.js":"ceb36e878bcd6a11e2c4df785e4918e465bdcf2c878c2772f6e0dd630c569915","assets/SelectRecording-CzNGcinO.js":"f77c731bd7b6bbf119f1da235b7861be7397f07d9c11c5f813b1cb14c0e3bfac","assets/SheetStudy-B-9x_Ip_.js":"78d697a3e7cfd511af772e3e49815dd8747d7d89c14172ada21071a13597e04b","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CGq8p6Xa.js":"dcb84f5b0850b014f8f0d7a6ebe398171d86099e9e485bfc0a9da822dfa86d9a","assets/arrow-up-COzr_slR.js":"10a6979bce00e73e19bc635111b6a06e70585513e9f2a05709d01eedf338d4ed","assets/audio-Dy1nMTHr.js":"f454844971239a18cf79565f41f682e65717eb03c6e8751d5a7d803b8346261b","assets/audition-BlmHOCzM.js":"b182f23e5ddb648cf18b3db19c51fceb2000b28decaafe351a1f740a3cb42a3a","assets/backup-4Wt3KZRz.js":"9d1f8ad312430a43111eb342b008f11aa38913b3dc12bc0db51814fb0a49c7ad","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BGkkxpRi.js":"4e020afb98f65bb36c72f75675dd7b50637491b1d18149b502690da64dfd6d94","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-D7Q3Avt8.js":"ea082e23fc3cbeb06b4ff91148668eb28c8fe96a1c26e447020fe60a1d991d48","assets/copy-Dg7pFAmT.js":"1a501368de7a10ddea5bdf266b1b84c9d8288b014110eedaf62595bcb10af917","assets/external-link-Du6CJWdn.js":"c8438f82a51d12c0028af1da7b44758eb6e856f28fefbf5ecc9d88d1d2a2057a","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-Ctn2Eaty.js":"464b6242b0366929a4e0c3f937cef8cfcc09abecf4944fab894be77e03812c85","assets/finder-D036zaXQ.js":"8b676c8367688ee8928fe77b6b627be85ba587b6b61ebf2c2ee203759cbef18d","assets/harmonyPlan-ei-tsoQd.js":"e2d95cb44c0de96530bf9bb894030b2ffcdafe696bd04ed81fb79d5121fe891b","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-CAgEyJbD.js":"461058a13556c5143096dbdfa10119849f5f2185afe03ae4fb89e03240ef6c49","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-JwSn-rOX.js":"55757b1dd108c9c957c962a1544e796cd3395399930a795dd3b293132eddd078","assets/linkCandidates-C26-CryM.js":"06b56bcf56a516de1aaa1f3f639034730a6074c5058f56c93d2929924943d91c","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DC54ATVN.js":"dd13fb5620ab7e31c5ea43beea42e8271142132db4456172ad9fabd88e305827","assets/pen-line-BOUGTH03.js":"c44abe24e569b3c03bff9d0677fbabe71981c6fda578e8fdc0fa433fae3669ff","assets/portable-Doy1Vjtl.js":"48edf3854fc5150f9fec80b5868fad17f05b06885771c360c34d71a11cbf894f","assets/printPage-Be6eICY2.js":"26d4b26b004d2d9188587b6dc860bb30b8416b0b57675ca853f4875c7dc7c65d","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-gdANXVMS.js":"6a531e8ea7b6ccc864a55166cf9a92d3a794733e83cf68a2da67e3bd643b4fe8","assets/repeat-2-C59x_pjv.js":"4a4047444f75acd3ad4b31118d9a61b54573baddc2974956f26a519982582149","assets/scan-line-CsF2sM0A.js":"196b9f7212965bdd4190f0a87a0c3adc8d33e60f13a523419c926b8857faba0f","assets/zoom-out-DtrBL-9-.js":"ed678b593bbb2a006bcb12f092cf9c2527676f3cb102cccd53e4c625fa2817ef","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b24868052a20370af3987428eb9f5f3213dcb904385b1bacdb3232aaf5a37b9a","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
