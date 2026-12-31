// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'be829394d0097c'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BJyZOO6p.js":"a7784335c34b6ea162357544aafc63d68e503c4b2df81a9d8adf96b7782d1893","assets/Catalog-CNOLZ1sG.css":"b9fce75efa13c3cc8098c12bcab6baf40a88e86f0117976b6a0229160700adc5","assets/Catalog-DGWTd7U1.js":"cb24868bacdc85ecd207e0e91b4ad0afbb938e3523301f495b3199c758ca1ecb","assets/CopyReview-EeRRc0vr.js":"1afa279f1991c5b6bb08be8d70ea3fa5bd2768cd870fb28154948710f4bacf25","assets/EarCards-CHIPVbNV.js":"cc57e1113e501896b047e5a1d6aac519419f45aff481a21a0e59659b8043d272","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-ClbRhS2W.js":"0d9e89426014970cd2e351167f76650b60ba09c6aa4efb80c057ed659b52db01","assets/FindRecording-INDh5giK.js":"c25fe9923761e5a2efb46c0ca0b62952d5508bee43b469d4df683dd1bd0ff4fa","assets/HealthDesk-CmO_0NXz.js":"68e0fcb467dda41b038d0c4cd3e3c98ad7b62ee222115aa14e937d5948bef055","assets/ImportDesk-B2eM6pLJ.js":"468a83acdc9c99d557c377ac4338be86e2346eb562123b527b7049fbbd81de60","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CgM83eXg.js":"2654962fef4d0440fe896ebe684d4d180b5949fa1cf93c531edef7f9637cf6e5","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B7zYtDlW.js":"2ad664ed9f294184cc607a410fbe99082ace58ad9a4cbb91cb0212a2277004c2","assets/Manager-DVXfMWmi.css":"52dfd31164e6aa88588197be4ae9b287aeb759ced71cd5d36b95b98cc68b84c7","assets/PageDecisionPanel-ChfXe8G7.css":"b522cb7254866779740d992399b88c5d938f578b731e54464ccb708353d64255","assets/PageDecisionPanel-Cq7rbhpm.js":"62cd51665d46dbacf88ff7ab15fc2e528a4d99e945f3bb830af26c376ffb2ade","assets/PairDesk-CsZ3yjvi.css":"cd2bfef11c27fb3c6dc09f92f792590e6fb0910e90011b604ba3a8a66d640104","assets/PairDesk-Dhv9GyBq.js":"17c8dedc5cca3127baf00ab435715725f82008cb388176128efa0693f99fd132","assets/ReadChecks-BUnmR94L.js":"8cb2a5e718b31c126e9fcb96dfad600bdb0010dd88dfb318e746c63af446d650","assets/ReadQueue-B3FQTScn.js":"0a4e69f0bc898d494281c5ba381fda6a4d2e93a8bdd8cfb044a547e32e568061","assets/RecipeHistory-9kVFRYV5.js":"fbec2a39fdb669c8245eea934054eb78a92b67a75eed7ab023935c5f5b38fbef","assets/Room-C4mElvF2.js":"566f20574a2d06cf3d1604394ca2407fd8a1a53c1a79a8d307c6a238791cf384","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-psHrkcMO.js":"4181d36275fb80659da343f42ab7892ef33df0fa84f2e7f06f30617bd18d7bed","assets/SelectRecording-BWvjte8w.js":"5d176967077eb22d102c61430c4efb25f30a689e1ac0fb7c427f565eb3250edd","assets/SelectRecording-DvMYZYEw.css":"857d69f94b9851ebe5be35bdd116eadea5e2b561f7890204b3be66abba015e75","assets/SheetStudy-BMa7jfYJ.js":"56da11651922c1745091668eb78a8804ef765fa2c936e87e35d55e92cc033adb","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourceAudit-DSuc0BpV.js":"9c350187c94badc7d9e600658cdd0e96725bdd186bea163e0954f787b56549e4","assets/SourcePicture-BxB0KVdi.js":"7b1937688724a3a7a42272542ac6c2a6cfdfec322da3b1559b101a07a7c363dd","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/Storage-B1SWEuaP.js":"ff5d9e13d17bf8adfc81eadcabf40b5e7d53b53a37cf30fbf73d09b7b65262f3","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-DbG-YmHd.js":"030b0353a2318a7354c2eeb34682a71564a56157099ab1ba0cb976ebb7b333b1","assets/TrimBooks-1TC4rjky.js":"ca1645dc6f43bcd66945d057f44e8e5ce7d4d21dfd7545748356c290b205e6e5","assets/arrow-up-C6JgxKYS.js":"725290e4ea4401fd794a3894579cfe00cb5b628bf2c03f6f8ce0322ff849fd66","assets/audio-_ij8vtJ1.js":"5ba136380fb5896d91d5770dd4dadccdda9dd86ae6f9da7c91096ade459a0d99","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-_lUOb6__.js":"5c59b8f5e71dd5e6a40996829aa07672d420c8920a1e26a629b8a806db40b61a","assets/available-CYjAPY0C.js":"53edbed58fb12fbce9f5e035a170eba839fa5d3303d3eba615d10c21f681ef67","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-4ELsqex6.css":"e4307e1661d42a65b2e9a797de4ae23355dd4ce7c6c961be80a78f98b3fd0293","assets/checks-D5FASNB8.js":"f430da683e2ab816763d7c992334a88358aa6f03caf9c63aaa045553b6f4dd28","assets/chevron-up-C3xS8Byv.js":"4b71f375a9d11ec850e1e3a8d55065083d3b40db530426220849f7357772046c","assets/circle-check-BKWyARTW.js":"8080871a5a2c47a17c2b176334f65a8b796d74a632ab08c1702e80d280b0c74c","assets/copy-D3FnzX_B.js":"a86550be777ca487d81b42dabc7b77e06d58ddf3c8b393942bc2e7860cabf82d","assets/external-link-CSXVs4GI.js":"546e24fb201436c7a668a95cb0c0620997989f5cea3ad83a0492f887205dcf98","assets/eye-off-BRH8VMB_.js":"0b6790f7238a85848fc089dd4a82dbc1b528907e86ca3d032a421658692b7047","assets/groupBooks-CZH8Ov1d.css":"6fa853a97dc84d9112a4da3de095fb262329aa21a08c9daf141c41f91056135f","assets/harmonyPlan-B27iQZ-m.css":"0a6a8cb1ff47ebe4be606853a5ab5baddc171ed86a4af635a54db29bd887caa6","assets/harmonyPlan-zE-JVkgl.js":"ef63c847f6fb12dd43f8eae7e969af37cef2f11de48fc0d392b3b5047ceb94cf","assets/index-CjkwZ4XJ.js":"aec3e556679b6be13baae3bac246a1e575f995dccb7bd7c41093062cd3f90afb","assets/index-D2wuPQVM.css":"e485b2e2579831b6618cb68ed02e8cddae840b47f4ff42371a49f872c1f6367e","assets/jsQR-Dt0xlwLM.js":"7e22fe341fed534bbe9d386cf9003554d7fc716409e3ca02aeb1b649baeaf4eb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-xKBj6KVp.js":"89230b8120f80b5133151e83b7cd85e982570f340d378d498141a5c771fe4a06","assets/pairing-Dr18PdFC.js":"738bd9ce72dc64181558b1283d2693410222ddc99ac1f2c050d04aec1273bc5d","assets/pen-line-B3ymkfk-.js":"feafdb106a5810c41685dbcbc57858f4fbc5215cd5f6f544630c632a9c54cb7b","assets/portable-CY_yZ_Ey.js":"aeba30e59f735f27d8609ba38be024a1a1a61f75669992b032d27fb4a5b5cd24","assets/printPage-Co_0dPYC.js":"7b6987c7f1b2da6cc10d17765652c20ac749dcc673f11e21e5947638a4ce75af","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-C1zbLaXo.js":"33f59a9717f757ed59dbc61d887afd2f6be008009d0efbd4e3ca88a4f26325ca","assets/repeat-2-DezShw3j.js":"595ce6b55619ecd7a1e148c4bc9c27255e040e982d15ba565f3e57fce18dcb1b","assets/rolldownRuntime-BLXQ4ufn.js":"a48dc314a578fa826f7bf2a99d74dd7a1459021e1a723eaf44bf290ec0e676d6","assets/sourceAudit-CdWgj99M.css":"7dcfba10ac66df6d6f54984092536434e21472cab4828fb2addfc0e9638d4516","assets/submissions-B9tyVNag.js":"e33858c60a3b16e95a0d082ddbd73e4360d1da88aa92b41545f9da3e17a9511c","assets/zoom-out-Z_lx1_RU.js":"4d6b4c6cb4aa2bc7d5f591297a839b07bbc17a99dfc5462b1b2ec31a3685e3bd","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"7977dbcf813951fbfd9776e6f708bfe06d186d85e2c7a64ef74553ac07b3a64b","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
