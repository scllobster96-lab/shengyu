// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3cd09f9f667421'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DgAx_07P.js":"2b511ce7a7ae5b92287b6be969553ed995f8ab3ccb40ae6464973f9c0a3b77fb","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-u8EKmgAI.js":"d3d8b3c38806e210e2923dea2b1838fbb696e264c3cfa727dcf569ead6b503fd","assets/EarCards-D9rt0DDn.js":"c16d7bf388c0293e19ca1e9debcc68d4fdfe659ed34cb67c08742863246752d5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DHn3-r8r.js":"9d811b9e3c995229f65725edbf2aaecaa3eb390c230c8e22fb9d1131204a22ec","assets/FindRecording-CdFjt4wt.js":"525821f90a96bd64a2f891cf424fb5dcb39621e7ffab1b02c09436f6b85d9cda","assets/ImportDesk-CzXM7Ngv.js":"cf1db878894b072e7ca5dee47cc56fc68c4648e9dd4335195d20122f0c2dbedc","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-483jP0a9.js":"d8d49ffeae280f654c022f432efbc9e3e3bb50b37e090f0271da5f6cfec307b3","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DA7xm8dS.js":"4f9bc755ab9bb3abf75b841272d8761bfc12c03a961e2f53124ca93cd262c7a8","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CTc0bYyk.js":"b201766bb7a392741483bad22425fba54d63e557e05bd6620203590ae75caafc","assets/ReadChecks-DY9xMzm9.js":"d08947c5c5077ed4e0cdfacc9fd7495ebec64adf22dceb5ae77c3e5eec04ba5a","assets/ReadQueue-CD93ObPv.js":"d066dbed644dcd688aaf40cc2e85fd8c5e66e252c3993895272c63091dffd354","assets/Room-Bb1Px0tj.js":"8c174b10d2ef0e649329627fef3ad1375d59aabe48376938077ac5b2454966a9","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Sample-CSNWEqdE.js":"7bec48dc4dcb67ed7c26816b7506e9e795d72653d3909b9edfb7cc1665e916b1","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-Qg1J6RGj.js":"62078329ab486cd92740106aa84fcc6ca5d93e9c85b4eb14c43c7bb8fe9a4aef","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Dm4Ahv4j.js":"3640e0e8e043268c1e36259dabd5cc64cbf5d6dc73d7664bf47f366c19434d97","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage--vKkG4Ew.js":"64b78de72fcc5102ae1b8738129e2a62fee5332d6ecec285b14cc0bb989d24d1","assets/arrow-up-Bnkmt9GV.js":"d3ee9d5eb6cadad69dc89d5a202eb0070cd11478994f8e44919e5ca66a337441","assets/audio-Cs9Efqsb.js":"f50d7860e33e30977792d070372dc303655f749e7d10aa1313b0a8827bcbbc58","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-CzBRYqA4.js":"0eff3563805e787b38c7527712b6b7ca1995bcff87ad0e30dde71e3b9074ffc9","assets/backup-BGfB4rU1.js":"0e7c4717682ac1bf7ff898593950db5a6a890f35c7af36b9f00394138c0cdc36","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-C-vzgMiO.js":"14e016433b6c46ea29857a2e6bca74acff4adf0e74032633061aa3806b3ebfe6","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-CovlN4C1.js":"ee3ee4924681c46443df4087161eeffb29bd1542fd159d92287f6b03552606a0","assets/copy-DAVDhIpq.js":"d27982ed66b7de089bae194faa63d8f62ddf53f2ca5cecf591292ddf6641b13a","assets/external-link-BmFzecS3.js":"7c57c6640b07f889e6dc24b9b019ea36c39d524909d5c42e95ad5ba92f05c0d7","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-C2bgYhQY.js":"5eea4395aca20e65f95182abd76c36c881ccb2b555d81e602fd4f956b20f0b23","assets/finder-DZxFs0s8.js":"6e9a9d3cb6fb7a9f6dfff5ffc8a9756e94d18b238feac98559ca147e413d9949","assets/harmonyPlan-mXXM1nQP.js":"eacba73b3012ef3eec89045c6542d2ce3a28ba508672d765489e8e2879131781","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-D4yWemf9.js":"288d1e574e9b8a688c047b530d906b9a12768eaf031cc1fb8cabff4233cd57d3","assets/jsQR-9_at6ipJ.js":"ae19c524d0507584e8e5b08cdef1ac958d39fec686da2029de9c02da6870826e","assets/linkCandidates-1HywaGS2.js":"0743015058841193aa5a9e8961b6e99a64359d9ecb9476a95b688e7c71f41abe","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C0iWjlBL.js":"17f4d894d9726ec6986a222905dcef282830129ef3bcf7c918bba031ead6b400","assets/pen-line-XonnWJ8p.js":"214d497df07860f7f516492b6b2fdb626a638c6d23dc3eca3d472f6c2fa20952","assets/portable-Bn4WPcs9.js":"3703e96832ff9366bcc8a2d754b7dd7c770b1aa76da6114c866731f1282fdb6e","assets/printPage-BSmq6nSf.js":"ac102f3ff8e9db9b36053ca7b32edaf8189ecaf19e7a6923e6bf730c9a8b05cb","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CB06cXs-.js":"7afe16814b365df660c3103d7035a4eff1f6e88683de51a20357437544943a6d","assets/redo-2-C22_omk-.js":"050126ace30d4454c00a785215a22969e17bfa6d0991dede9a477e6a7009e057","assets/repeat-2-DetZtPX8.js":"392cf7e97fbea301b46de3662974eac86f809c96dbad5b4920c90412da202c1a","assets/scan-line-DCecUPDZ.js":"577abb0a42cac5a97f10790601e187b177250ee744e4d5f7412d5aac5303cd5a","assets/submissions-B2ZA1RGJ.js":"19dd2b10a7920985dc9a97d1e5dd04f9a5794d54c5ea56768e3f96791679df0f","assets/zoom-out-96hkRPCd.js":"877b7feae8964025149c063f27587f06adc89271b11c8a6391a4bcf2847ceee2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d3dd8865f451abf3af632c0c59ebf1fc8d2d157ffb7f71a085abddeb1a8dbde8","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
