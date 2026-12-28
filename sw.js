// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'9fae439f7e67de'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cf51rcUm.js":"95ebc18dc802daf123e3563ff2d1411ad3721cff3eb4a7aa60f6002b26694bcc","assets/Catalog-CIIQsai4.js":"ff043382e5b08eeda1ae0d024de91b488673a3f56b1afb4c919f0889bde0400b","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-C3jpJh5D.js":"1c30e882e9d153fdd0b34ead86d5be708607763e9a3e21574ae2728b71636873","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CkFLsroh.js":"9e2eda3ff2cf9e950bb3cb38699df574d10f74f4132e714608761998e1f27107","assets/FindRecording-ieIgSLTu.js":"59ed3f5e3fc308833a05cebb860dc68634b729770500add6e1350b02b4be176d","assets/Library-BatCyKJ1.js":"650fb7bb2e41949338a46e885ba3344141b7ccc33e6ae647b09ee900e33f1db1","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-BuqTFEuJ.js":"d4d1dd2bd937a41233f0d42a5224e24baabc161ba107edfeaa30fbbff87f23b6","assets/Manager-DBbJRKla.css":"ad718b5db96fe542b45804ca18e9847125714d2ff3ee8c410bcacef53ce3ccca","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-BX_b86_2.js":"60f5efb29856d9b6fdf968c8a82576082ba7f34e50bbf9e0046e759df99baf1f","assets/ReadChecks-26lRekzh.js":"a3ef89d1e437f9d0845fc7f08e4147c9db997195c831c72182406b41976285ef","assets/ReadQueue-fX52PcJN.js":"a5b0b4e3d2f0bf556bd1896c028f5e2e8ad32ae13363386432893d9936004b09","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-DFcvgqI2.js":"302959d3994b5d74295f381881813b5c11390c7f5d66613ca65046044f22cd07","assets/SelectRecording-DqU7SfV9.js":"565c7669c9b08941b3ba4cabc807b928437b56412a8ee21fcc84720245e51abb","assets/SheetStudy-B5hfCFoO.js":"22d04e05cf087129906235bc1ca3734001b35dc85903953d77daf0a2dcb9074b","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DqhXuK4L.js":"f7f428df83f4f62fb7a56e97961b57efa49853304407b10b1652aca81af9869f","assets/arrow-up-Cu8R50Yq.js":"5e7e90fe34ca508d4fc3b7bbddbdfc79c52a7412d4a85b02b6f145cfe3fc31da","assets/audio-G3UrURGy.js":"1369231d1af8fa4ed7caf528f02b86a8c3b99b8f9b61bc8f89db38b5474c2edc","assets/audition-B1vju7IW.js":"e63593e9760259664f21ab53ea753b8bee764eeaadf4194132e0c3aefb170d75","assets/backup-C6Y0V7wg.js":"ae3818221c32273887e067a6cf30cb5b1994c3366a7260cba3c06064b5b2177a","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-_T7NB9ie.js":"822a28db4f9ae02b31522996e040c1004a92155e96d177c3cd7703dce2bd9bfb","assets/circle-check-C9ChiPaA.js":"0af8801bb40530f37333dd0f97d6c20384584ad6fb3d295533831ceee774e032","assets/copy-CR5b7lQs.js":"78ebd599be073f51b7a19ff6482e998cd7b18e02ac2b59048296d703783e303d","assets/external-link-C1ubs-bl.js":"4ad1bb6704bda78b82524eabfa7fbb073b60bf24d167f538ddf3c3507951aea1","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CT7c5Ijl.js":"97c1aae0229bf07e24cbf5301c6ad158c9bbefc263118600101f4aeace714516","assets/finder-ChJ5x_O1.js":"d19449dc7cb56b4da6df6beae5715cb85d69a8a4a91878e2ee551313804749ca","assets/harmonyPlan-D68Tu2rZ.js":"7c35385dcad14674513b2ed89e8621e16aa4314098cde4be75bdc220e6953d36","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-AD4Trnlg.js":"75e9fcb6560c432bea9a26db9178ffcf8eeae699b8cdf36312430ea05604bf6b","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-CkalW0F7.js":"fbab630ef98093d483ba395e2beadd284998146e1cbc5d0024258f95b0e01ba2","assets/linkCandidates-DNt1BI48.js":"bd36a995c4d4a2a3a78635315529b4598f4f40f7f14083c4290abd129a0dce04","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DR1MTYn4.js":"490811be64235a3ac8d4740394b0ca1500934c705b9ec137a9487186e5e2a524","assets/pen-line-C8qHf9Q5.js":"75cac37b7ca45d896359f20067d0f83de5432b6dd1bf033bdcb5a19761deb864","assets/portable-BZqHaZBz.js":"615c8ee108b519a13e1b017d42991ea12cf649adc9c5c9c8bf6a2fdd7a722d82","assets/printPage-C6IvORUC.js":"97f68999b2bf785b526022cad77a342eecb9507d17c7f23867310f579c206a81","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-Ce5InaNq.js":"14cba1409c2d968a2d32605c265cb14171bb1e850f62ca5e1bb447f909195d7d","assets/repeat-2-BV28Rb-s.js":"62d3a86e5344b297f52ea80045d86124d2f692b9328973e6ce924199618c0b58","assets/scan-line-D2O7R9zY.js":"fdbe36faa63984cd079b41fe676cd0ebb9f190d15f3e5511b82d0165db8b663b","assets/zoom-out-CFX0Q-Nf.js":"3cf39d20c0dbe4c68ecd093297bc4c837adae4b4db8427e398dccbd9d827ed05","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c35ba05d49be0eab75befc6f5a58f8080ca7118a23d6abd5982b6a5110314227","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
