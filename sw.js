// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0e92d8dbbffaac'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-m1BvkuzD.js":"4ba24b396c890e2c38d7357c6eaae25dd1702b300e8c32ebe68655b245279a8c","assets/Catalog-CuYuPsFj.css":"96bd6bd0989e7c37f1ad6668694f561c4551d6fe82bb9f19cae167727adece50","assets/Catalog-DML624o3.js":"863f527a59178f9696ff3b08e3271866c998722edc3ebeb6889fb73743365b9a","assets/CopyReview-CPNk7Sq_.js":"1cf57b84cd676add150cbd43a0aa8ad83b1700e4debf7786713e470253c115bd","assets/EarCards-BqsFy8G0.js":"f3f35d8aa69374040a2af27fff72daa7cf98aedfcc177d0a777ba29f8a139522","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CbqYQwV5.js":"ed345d01db13e8ce292c975e3b118ac92f813c8730e209e517833b81f95a0c5a","assets/FindRecording-D-fGbnZ5.js":"066ca12341132b3207fbac1d1cce949c94a69ef9d2ce484f4e3a4f1414674630","assets/HealthDesk-CrjDOezY.js":"1afd0cd8cb4c6459c9641d3d944fef6aaa1c7b66dccf37a15a0514b736cdce2f","assets/ImportDesk-B3oHwyX2.js":"6110b768a8607e73e38e25107a8949dee7f22daf1ace32f12c5373283f3c6186","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-BGXCu2PG.js":"9c9c41d2a27457021af09586685c804cce687057e0ae78a9d20f94e2b9794043","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-CAx6RY5X.js":"0e4188cf9d6de3fd58c56ceb17325e8a977e4a389c9c9116e996e6f0f358e18b","assets/Manager-DVXfMWmi.css":"52dfd31164e6aa88588197be4ae9b287aeb759ced71cd5d36b95b98cc68b84c7","assets/PageDecisionPanel-C_5UMIYZ.js":"839751c8893a55989b1dc15dccc946a8312d3bd459bcb7216b3c1fbc4a71a707","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-CbQHxZ0m.js":"0871b55aa7287a60a4b4cb0c6f2b60b4d4df6f719ca82522434562a0eebe975a","assets/PairDesk-CsZ3yjvi.css":"cd2bfef11c27fb3c6dc09f92f792590e6fb0910e90011b604ba3a8a66d640104","assets/ReadChecks-D3KL9UK5.js":"60750b5974babfabb8e8f62f6a42c7a75b53fd84de9394143c0a5bc454270e30","assets/ReadQueue-soyXYEQV.js":"a7818a9b8735112737d997f470d4a5b02ad4a91a30c3881594c8e3577f0f8d63","assets/RecipeHistory-DVL0_BFQ.js":"ef0706bede507ca9b96eed50ab948af64fa88110afd4790e84c22c7af4f79874","assets/Room-BgRfEsQ7.js":"bd0724f0b579c9ebb617f01b6688110f8c7935d44a761bf8cc5030a3fcfe969c","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DIBe0hLm.js":"430cfd73ce8b392f8a8644ef465811feaa60bd22c8dcf13211ca47c4fdc27d66","assets/SelectRecording-C5W60XTa.js":"30499783efff777e031702a33e190346be5e86f5a3f0b0271047fcef6ee92b67","assets/SelectRecording-DvMYZYEw.css":"857d69f94b9851ebe5be35bdd116eadea5e2b561f7890204b3be66abba015e75","assets/SheetStudy-BgupdD6n.js":"24f09389b0303f8643d1fe5bf9b83b8d4f955cdb0b3fe03fd76dab3c90e26674","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourceAudit-D0LBLPCD.js":"b608345dda62a312bf636448bf734575edfc74d315ce5fccd006a39272b224f5","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/SourcePicture-Cz386VFg.js":"1793c9103891cefeaee49502d83d8d04c871ac39de9019d9f998984751a3b434","assets/Storage-BeX5-AP_.js":"9d4edcba627d3a8c38f9107542c15be8f80140fd0a94fac59f68bdc8c454eb05","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-Bjn92tmt.js":"734ab611e1c5686bf6a5cb7d7e8a173b608f42ecd251eef7f873cf9dbb273d80","assets/TrimBooks-DIbsCHbq.js":"aa3446bbd58c2da9ea7216c0ec7eb8c530f16ed863ee2cb918dc9ca57aa2ca91","assets/arrow-up-DMrDQnK1.js":"5df61ce22a228684582de77ce5df4cd00e913a90a8d357997e1dfcbda8605d81","assets/audio-Y7SNpswL.js":"950cff9811f6b452f6f1eb32033271e2022cd03ffe3f5ac0cd5dcaf215f4fc4f","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BWUwqtDa.js":"55b135169986ee1baa69e54f765fba1a8c82d41cae3c5ad647439593b3632e34","assets/available-rv8YLwNj.js":"0714407e373898d95ff1bc105b07f29e3cc6b6cd7aa4b4d89f4069e5b82dd10d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-4ELsqex6.css":"e4307e1661d42a65b2e9a797de4ae23355dd4ce7c6c961be80a78f98b3fd0293","assets/checks-DfaJs0RC.js":"9bb394e243af297e75e77e6a38f20ee7cf988bcb938cb194ccd237892b25172d","assets/chevron-up-DVmWihX0.js":"e2e51a2767f9aa13205a335426f106fc448cf37c5f89e32d674dfb52220a2411","assets/circle-check-CkntN_Jp.js":"f2ae98fd5dc05c4d391edb28f326a90047a1faf70a4ebb4e14453e13396c7252","assets/copy-DZ4u8FO1.js":"da56f6917c8c608ee36509fb4b9815240dff2616badd85a59df7f20d1b29cac4","assets/external-link-BCwIefVF.js":"c9c2bcdb717e9c5f081310587871c93bec5274e53432c5aacbd6ba965130dfff","assets/eye-off-v-SKUbce.js":"bb91d20da3d614479327880996f97c3a5a16f3a905e5c0ea9bb472c2beeb434c","assets/groupBooks-CZH8Ov1d.css":"6fa853a97dc84d9112a4da3de095fb262329aa21a08c9daf141c41f91056135f","assets/harmonyPlan-B27iQZ-m.css":"0a6a8cb1ff47ebe4be606853a5ab5baddc171ed86a4af635a54db29bd887caa6","assets/harmonyPlan-Bs_v-gM-.js":"7a3b6ad71d7e40cdd1eabb0d446a9369bfe2ed56225ede0f482178a2b5e51eaf","assets/index-56UJojjo.js":"011972d3e5e72636121cf03114a1a0c59e52149b847a12dea6d7f432154b53fe","assets/index-D2wuPQVM.css":"e485b2e2579831b6618cb68ed02e8cddae840b47f4ff42371a49f872c1f6367e","assets/jsQR-Dt0xlwLM.js":"7e22fe341fed534bbe9d386cf9003554d7fc716409e3ca02aeb1b649baeaf4eb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Tww4nfwA.js":"22252936894174758cbfee4049908c3ae7042198a65b0b544c2875705c95d693","assets/pairing-NSrqEzlX.js":"dd3b0cad69c36e852a8b53ee38b8fba856f762b80236a201f9bedf8f899d39fd","assets/pen-line-BeqcrOvj.js":"789a265caf2b6feff3e576ab31450e54e66325878faa588fb450df255c651104","assets/portable-CSLLiL6K.js":"c04e981df1dd54afb896c9a1c6d6882287a4bc96f2f55aee7bd0a434e968d8d0","assets/printPage-D_apge6J.js":"f5eb98c99a7f473f462dec9a8123f08934adc6495450bbc0a2ac006c12bae8a1","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-HSaaKtCz.js":"754bb1d7861074ee8c103b02b5f1e282b69b7e5f1b8b2faf4678b6e257892fe3","assets/repeat-2-_Tu2EEGj.js":"a842ecb9838a2cee97267f78be1f807cf663cf8beaca65b895bcc87c15d2af28","assets/rolldownRuntime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","assets/sourceAudit-CdWgj99M.css":"7dcfba10ac66df6d6f54984092536434e21472cab4828fb2addfc0e9638d4516","assets/submissions-BE9Tnw4K.js":"dd1a6178e16bc2d09dccd63015fe491a127993a3dbcdf5526238f721ab6ad5be","assets/zoom-out-Bf-xBx0Q.js":"18c3f7afadafdc88af0624ac08f7190715184c1b9b00ddef1d07beba8d77433d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"6745488587ff7094af609a22b66e07bf81f8b48003ef04dd8370d2e741e8556e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
