// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'68eac05bdfdcee'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D2BjNtl9.js":"be54a87549a5c3a2f4a4abf7e75e4359c99f65291f12cf0b9ac0ac2c5c05d6b1","assets/Catalog-CuYuPsFj.css":"96bd6bd0989e7c37f1ad6668694f561c4551d6fe82bb9f19cae167727adece50","assets/Catalog-DFtQQpW_.js":"4a20a85ccfae7059bd1018857344b8d145a1f69043b08f53af3615b37f06c49e","assets/CopyReview-adNYxccl.js":"249dcc083842ff171760e9b0ff3fcc8157300b93e8fcd6b159ecce5412c9ef30","assets/EarCards-BdX1ARsP.js":"feb2f5f01f4c8e74e087b837b71e2298fd189a2ab800a33916b0bbff6e968e2a","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-wJVC4VXX.js":"dbf60639842053d6a102f58ba519e2eadc6b16532586d8698c4fab494dbe3972","assets/FindRecording-cDd5C40m.js":"3d3f8a07debd607c45810d5f2ef9f193a4fdcdad146efab8d14ac8007c1c6825","assets/HealthDesk-DqMbZNRa.js":"976434f675816a07c7baf223067749055fffd5d70c641e5882acd99079a72982","assets/ImportDesk-Cy4NCXDy.js":"d6944329db169f1c681eb7bb799373a409a0405d42159b44162abe2f565b1e22","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-C1XH_TC4.js":"b99b2f0633bb700f356f56625a3a034a23ed5b34d48b54424571adcb4b2362fa","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-BSUX2g7X.js":"4cf00c49cb9cb11cb604cf2a0a27b9502cdbe4fe9b8e497e9a4d9e56074574ee","assets/Manager-DVXfMWmi.css":"52dfd31164e6aa88588197be4ae9b287aeb759ced71cd5d36b95b98cc68b84c7","assets/PageDecisionPanel-DyJ3yUg8.js":"87f83cb6457cecb4c8dd590a33bd6a7791e99044d13af46d2931f4f6dc9269d9","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-B9TtV-Bd.js":"f58c29449616914473e8e0549c46be29789994c2173449def4c991a6e93147c6","assets/PairDesk-CsZ3yjvi.css":"cd2bfef11c27fb3c6dc09f92f792590e6fb0910e90011b604ba3a8a66d640104","assets/ReadChecks-CHqzNdaV.js":"0265020da4f952414f57f245b7843a1b35f1444fecb39b835bf4b84adfd86c85","assets/ReadQueue-BNh9lpUz.js":"cea4eff104dfc23ef487969873ffcfa80aa715e7f67574d7141180617f845850","assets/RecipeHistory-_6TNtrEe.js":"32242116e6a41c0ef863e8b2645ce5f8aa92b2e33a54917cd8716fd53c981c1f","assets/Room-BBi3ihdt.js":"f989640eae6d114f4a535b6669e30fe9d2b94db00e9b2e52aa1af3ab56fc6897","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-ClPzhe0D.js":"f942a30cdd7992ae9d9c8047fec43dabae04a5ffe81b584b9ad7271cfcd0f5ce","assets/SelectRecording-BtUZkvYN.js":"71a8daaa29c4fcf546378168352e0e4c8448458b96360b4d2a68b7128adf7a3b","assets/SelectRecording-DvMYZYEw.css":"857d69f94b9851ebe5be35bdd116eadea5e2b561f7890204b3be66abba015e75","assets/SheetStudy-DLFxy2yl.js":"cd63c4faa747f135b71170aab43bee25a6ba76f03dd13826de54f3651455c943","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourceAudit-CHpMsPQr.js":"3fd7db6b751ed54b4f1d9851b802c9e822d9e9f6b70dec2865e1847349a54179","assets/SourcePicture-BSkP5d8E.js":"444ef93eb156860c5b064cef1e3768cb3a1400452b5469fccf16ff386435b4a2","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/Storage-DsoZUyoo.js":"741ac7dfc2a91951e2fb9ed9452bce3768ed7cef98eccd305546a68fbd541eaa","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-BvFua0KT.js":"9a8312b648c1b8e9c039a524134be6f73a886d8327463a0b3c7e5f846d625e33","assets/TrimBooks-Ca5PTJX2.js":"e02094eb6ffce9f6dc881baba04c50fbcec610faad9b98b648f302ed0a0b58b5","assets/arrow-up-CSv2jCUk.js":"a5ec8ccfef7f6ca5b78b883042906f81dd22cde43242dcdcd239903298e915fd","assets/audio-BVeVheJw.js":"9f4c94471bc797edf32314ab3e9f385cf50b3f8dae1bca09224e322726739442","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-D8zmW58m.js":"293037f6dc0c2b9ac297761898a8ec31784c340cce930cc2f9962c3e0a52f3e9","assets/available-CtqPuOkh.js":"ef517ac2e558bbc8e2b560ae2a0018064cb6761ac4a3605cba303e0d38ce0082","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-4ELsqex6.css":"e4307e1661d42a65b2e9a797de4ae23355dd4ce7c6c961be80a78f98b3fd0293","assets/checks-BAHItzhC.js":"c182e0e0bcef670ae14259bebf30a963fd207bc4ca03eeee515a88a1b339740f","assets/chevron-up-Cmu5-WT4.js":"5fd2e82213b2b6db30a09be0ee59a0b1432b154dcc48e1b5a43e36a57f876c60","assets/circle-check-BUiqrIB8.js":"dd44ec41fa4dfa16901c7eced099814d87e73d2b07a55832879800f51c6a3a60","assets/copy-T3yQMsbY.js":"1a7846471055fe86bec9c3fe37f4df972ccd9dbc221ca988c2b3b1419a5d7d24","assets/external-link-CFdyKapj.js":"325ef3fcb5c71068f41a2c565b4aa0f1a1cc34e60ba73524809750381c93267d","assets/eye-off-CIRyjnUJ.js":"2a2156805e8b4e1851f690feb642d91f974597bd05448243b0595648eaf454c2","assets/groupBooks-CZH8Ov1d.css":"6fa853a97dc84d9112a4da3de095fb262329aa21a08c9daf141c41f91056135f","assets/harmonyPlan-B27iQZ-m.css":"0a6a8cb1ff47ebe4be606853a5ab5baddc171ed86a4af635a54db29bd887caa6","assets/harmonyPlan-Cjai0i8Y.js":"e2dd17d67961cc0b6fb6ae804a94b8e1b2286a289722b2345f395c5cf5945fe7","assets/index-BXBnkML0.js":"b70c9e004d0f84f8dc26e2ab448ea5ad7e5c6c5749ec0c751657ccf1d1df37c4","assets/index-D2wuPQVM.css":"e485b2e2579831b6618cb68ed02e8cddae840b47f4ff42371a49f872c1f6367e","assets/jsQR-Dt0xlwLM.js":"7e22fe341fed534bbe9d386cf9003554d7fc716409e3ca02aeb1b649baeaf4eb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CRaOtY0N.js":"a2897e97d9551b1ca26dd6bf571c52b1e718b87bbdbaffd68a35bca3a4c558df","assets/pairing-13fH4Fgo.js":"389ead9dfa4fb69db8e98bd062cb6452846b92bee52c46130dca8a3258e5aeb4","assets/pen-line-CCA_i-Dn.js":"7fe6ede8612c0cf320410cebd5f3d63aef58cd7fb18158678fdb6b54d2d5d4da","assets/portable-LvuwmRhY.js":"439b478334bcb8644f829435430d905b8278b982fa34fbbfe986364673e71abd","assets/printPage-Bg5c8-S8.js":"f839f28de0ed8a6e41d519a7a18657d5a28172f70904355d9e07098f5da98a05","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BwvfuDFx.js":"4ae2d1d15f6508f730ec1503932aedf4b553955d6583c608282bd6aa448bdf27","assets/repeat-2-Cbx92i9N.js":"ed89628588608f4a314f7fc02ab21e1a5843ad594b47ba5e1952712ea1d2e4a2","assets/rolldownRuntime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","assets/sourceAudit-CdWgj99M.css":"7dcfba10ac66df6d6f54984092536434e21472cab4828fb2addfc0e9638d4516","assets/submissions-BW3_EGx7.js":"211b7c61271d1d2663ff88c41f1fc6fe46955f7bd0ff4071433e06b62e3f7d7a","assets/zoom-out-Ty2fWcJ6.js":"5afa293893cc08d188eaf9945d5992216a591a8de370f0f45939723531d54aad","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"e6656b08f57accd4fa5ea266e807d8cbbb4b5d215d8cf334a99c156ac6cf491d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
