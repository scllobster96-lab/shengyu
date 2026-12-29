// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7c588cda99d782'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BM-cgCFG.js":"44e24ae00422077aa2eded62c925b33f1fd703a00897c4508fc272add25255d2","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-na8BWllS.js":"ce89aefc14602f66c67c994230517c4db4c7e064ce2ba4d5b0f7909be9530777","assets/EarCards-Ct6AsbU6.js":"3fe066dcf0aa4adf184730c932ab60b8c0b7f974dff3f61004a38667d3209fd2","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DcSfFMAi.js":"303fc1272dab485a827f135c2cf838d24dcefcdd5fba92569d9b687e0c753efa","assets/FindRecording-QzzIDDXY.js":"05e6569a706ba60777d945c5157a92628740ef1fd8984462f599b96fda187f21","assets/ImportDesk-Bmz_h2k0.js":"04034c0a6fae7e48ad2a41c7b16e5e7dca87ecc9100da2930dc79e07d4f6d1c1","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-R3PJitIZ.js":"14724122ca2e1b6935ef1a47c85dd88e6e52097550b483053563fc955f002539","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-zs0W9KeI.js":"87a95180bbcea80907667a91814fc068acbaa0c42e0463e466aa9a1f14f64941","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-ngEiPG9L.js":"eeae8d9a0b53f2a1852f4f22972f1890ef08dc64e99b4b34a6fca30367511283","assets/ReadChecks-C4qVP0v-.js":"e67d5b137e5154ae2db867b1ec647cac272873c7afe23dcf97436f7254c4aab1","assets/ReadQueue-BjPxETiu.js":"e05dfd04b21a908d64e6eb4b9d52c4ec6400ae9c679ff028bb8be8b2b405cd02","assets/Room-B7_dDwnM.css":"45594cef7d53eaee10c2cd7b0751407a577f137d22a8f687590907cabb09c74d","assets/Room-B8YJq8lo.js":"1b5b169e915f765f3842593467e858b8651dd29aad2e36e894719f66c589a6c8","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-zBaR74Js.js":"999f927ec390ed1070eba00b05dcda2671e2dd47397d384c11076a8dd1e44330","assets/SelectRecording-BssVnCwj.js":"228aef385ab67d14939535a7517ae7b4453a2e2c204d6df659c007113f044c1a","assets/SheetStudy-BjNwyWnO.js":"f01095ba1f1740e2ae97db99278eb675facca78beae5b0336876dcfabb2e3a28","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-i2UHSPps.js":"1e0c6f4d408062dbfc59f408d16096da01aa8a7404801b2198a1c03003fc8860","assets/arrow-up-IaXiEMeh.js":"ccc8c91a0705ea66d3cdd26f71299f37aa8a7d45546e5c6084afeb3bd8381c1e","assets/audio-B58eRgem.js":"f9236472ad33364bcf32f1fb7e28310fc9ff3e0b0fdb77651ab5344c2d65e3e1","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Bjnb_HCF.js":"f372c9f19ddb7ff1c656d08b875565bcdb70f85b212098fef2efa57d0a3a003e","assets/backup-Cg-GJJNd.js":"64e250ce7268d793aabc03e3ed3a94dfd7145096cf6267e804cc31ab147802c4","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-0jYJaEbq.js":"976aeb7dbfd2be6789efebdfa84dfd9b9d8bf12ef6554a7e3c2f50dc801bfa68","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-Cv0UTM1V.js":"ddb1bb340afd8966fa10dec6fcee1d3071f7dc3d12d1f641726f910f843329c8","assets/copy-cubc5USp.js":"740537a64908354199a6b6c0e5c6cd1d8e6efc0da0fe37a9b1f54bd8bfec6a63","assets/external-link-sK9skcxL.js":"aa162a425370657cff53c13f8838dea7a53c46fbb58d9a4881ec87c364f3898f","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-DK13orqi.js":"db57660d82b86584850a1e37c5ef93b9faabc94dd7f1ab38090637fdd6b9ff36","assets/finder-rHBWjnOz.js":"3055571c4bf75966973e6b4553930d80e00cb0857cb4085b82e57c5a0dfdbde6","assets/harmonyPlan-BKvJ7jzM.js":"f0c9b40253a07244d9921b45233b05fc405897def21dba6ca993e266056019bd","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-D9mmuEQT.js":"c46bb35d6ede09c3a5ee1c52edf8e27f59481ef326f64153c5710213429263ab","assets/jsQR-BKHcoAX5.js":"353570ba15d0df29d8a2b36b85b0b8dda7fd518606c149e297b6ccfb4e07e21c","assets/linkCandidates-DVs4uNcG.js":"dfd06d3b37a89611cb086375659759237c1db9e038b57cf60f5d37b5916b1aac","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-MrxqxpWF.js":"f2e10d4a6808504ed1cb5ac8169123bb6357c1d28759da75166558c2d0a5b48f","assets/pairing-D1NMDD-E.js":"186bdd910fcd582a4b792ce697d93717ac3daf42ab836b42d3391d766b9b25e4","assets/pen-line-CSof_-3U.js":"63fca317668153cd602644dd9bfceda4338d22d7df24c81ffc4ee93023944dee","assets/portable-GXNd-x_e.js":"debbf199ee99ece726606df3656f8206b9c94c6e3bd1d0959d8dacd329ac77d6","assets/printPage-qjlkmyMs.js":"602f821414b4693061f4c7f4fbd7ca4fa0607bdd43d63aebfad7ff8452dc8689","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CiFnABhu.js":"ea7eac1ba4b428c1c6c2295ee3866edb744f813ec6b5d73d1324938f6f72974d","assets/redo-2-KjA1aPxp.js":"c3faf03234df73f71f7b1125e0a9fb12795c62dff7e4de3c20791fbb14981c43","assets/repeat-2-BisGiYxP.js":"3c612c9107e5a0398dceeaf4dd2daaec3bfdd15d29e25a469221d74b4c3007c5","assets/scan-line-DXWmbQm5.js":"814e9654c086429521c4e120467800f7a8837f520086963347bd2b9eb0b7b263","assets/submissions-s4IJzdA3.js":"57455a49cf8954b932f677ddf20afb658e121cacc07bbe4eda2025eaa278c0fe","assets/zoom-out-BhOOSOsw.js":"80fa0f4edfe44cc03f190c22ff493ab29fb0747facb8d1deda6aa67459ffb26d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"035174cbf92609c47fc38b7d096ea88f2d908ee3051868942e7f10fa94d0e928","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
