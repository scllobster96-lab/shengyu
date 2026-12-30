// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3f38dc26bf3194'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CqbNTsh7.js":"1e58b060486d70207a814531c941ff8677b29854effa03783de26005c8695b2d","assets/Catalog-DLg2f9Ri.js":"1496881fc6afe33634e1097f596356074d3e2d079680f427aefb61225aca4a98","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-CjObB3LS.js":"1da15a1bdb3ea06e587cb1bce24283a51626dfc571d25f157e45fc6dcafae924","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BW4JeIIs.js":"622195107d2d1b5d3b43edb9057b7061d7ad49531fd09ab4b725f8dc6b60b003","assets/FindRecording-qeVSFGnR.js":"fa96990d7e3a4023e89b48dd059220f3dbec32aae0ec58ebe3d8d7ddb86e33fc","assets/HealthDesk-FbJUq8s8.js":"c6f7cf8c8472fb31589282a7a408098d3b5858ef258d574cff4979b803b2ea68","assets/ImportDesk-BU-NiF2s.js":"50c748497e70d1bbb34905490c7f5b49b40b8729b2e677baeb1c40e5c321bf0d","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-KphIW6ji.js":"680d0d459ef00e072a14a0f0f547b909050b22a9fd1323c445785e13df3d12a7","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-BwQHyuxd.css":"ea4cdfb12954077aab4f2c6ff099fe59b9f0ccd0e011fdaebade93b0372e7054","assets/Manager-D49b52qp.js":"2e585f4c4f4b92adf929bba110a026947cfa166b41a71375f7bb0df009e4b55d","assets/PageDecisionPanel-CmXq_9qT.js":"89445b6b738dca113766737c88f5590c5c82279778a4e2611cb1ae8f64f39458","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-BPHQTAGN.js":"2f57295b51addf776209a7ecf1bdbba510154e4ac218b4df9029d1fdf24e42bb","assets/ReadChecks-C4vxguaX.js":"654da01440788f3df3544a0238612bc566aa309c93378fa64f2f4eacc1912d54","assets/ReadQueue-CqGPIMV9.js":"62f9405f90703490a33bf9e89f753ac8a1bb6e880d8c3802ce711706678cf3e8","assets/RecipeHistory-BsoTQkfB.js":"2155fbd1277f6bed1b7b783876d832f4dd09244d27e75341aa238a9aea7790eb","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-Or4BSphc.js":"44eec7b06908e6275f07014ac8e3f16c86698043c60995cd76182ddb39906fac","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DqdZ8P4S.js":"7bdad5b7b3a283d2d295df472a7e385b4a2278bf73249593c1ed3a0283545afa","assets/SelectRecording-CWli2cs-.js":"b547f7c55204d48e5b25d41d43369dc76cd39ab64971b46ec3b2d80dc0808d27","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-pZo2sYwA.js":"f1bb2442dad9248ddb4c338168454652ddd565a2e67b5ad4a164bc403b9abe21","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/SourcePicture-CN_ETDEX.js":"c5166da5aaa72d22953a5b1965699f9dd0af2b4b7b3ff8207c06280c277eabb4","assets/Storage-DVwctQ1h.js":"e35f424be6143a8de4dcf1bf593f7ae7dcc9b3945584f87c12c81a334e340588","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-_D-vAesY.js":"1e6d61951b11c10d643a08bb02e12343ceb3168333b00cec027c1b83f4b9d46e","assets/TrimBooks-DkOjFyuL.js":"e9d8d80fb0901d1f5056923bdc7d1a6f517ab0c807ec93cdcffd7c60e793591d","assets/arrow-up-BawoyB0X.js":"e4d4a42151ac650d262072c8e530b3aa336d6cf2ce69ef3af80c6816ae97ab9f","assets/audio-Dze_FSQf.js":"8f5fd1ea9920a64133e51b263e870a8d817fad659a8424b2a698d2c21adae94c","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-CyYt3bIx.js":"5ef74a85fcf3933c0e2c4c74bddd16a1131a19df2d9235fa772dbb71b1bd2254","assets/available-C0OFJW3Z.js":"e7411a259f8585d7494e3f4cda66b6267dded416bc3949356496845ec3e8d98c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/checks-kPSAKo5O.js":"309b6f19da43bbf1bbd170147f75b0b46c965c18bbe22afde04b35213e19b1f7","assets/circle-check-3yMsNI0d.js":"ef59829d300c599f1c56deba71f432eec07120e54731287ce1646da66d9a138c","assets/copy-DEVdNDl4.js":"e8bbb18df373bb12b91ae868e67a58ef2e48a6e4fe6246645bff1590588b49cc","assets/external-link-BfhwJQPX.js":"f0f826939ab341bac77b79523f2286277f1438f4fb3585403e79935b97b45977","assets/eye-off-C7fb9ZqH.js":"3eb78578a9ef4e6e6efd2c69dc42fc7b89a5d3cb995ddb200501aa045ec64163","assets/finder-B3LchU24.css":"ceb046e16f7ac9a65b1a78420980916c102afaed2b9b465ae690f0d67a669198","assets/finder-BxejBXGU.js":"69add2074de93f37e70e1568c70e1082b1990a6dbc024458c948ed53f1027feb","assets/harmonyPlan-CpyAL6jp.css":"66c4ccf4116d88727657d8dcbbcdbb1cc7e1997f589b53ad7b65af519a80d3ab","assets/harmonyPlan-DMqPZ54i.js":"05a8565226225b8398ab131cf100b8791ff941596c6bbb7a6ea469d20f67e6d4","assets/index-6aCeS0dG.js":"315164e57d8e3a130028c6c21af0a0771d733c1a6cd9d2b9446406de6275c48f","assets/index-CBZ2LOk7.css":"0a578eadaf7e5a864142dda07dbe20827ca3bdcc5c2940f1fd8adee955b0507b","assets/jsQR-Cat866gG.js":"a40b90e06a2a2fc1a35045ceecacb042d810125c21325301b36577639e354941","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-AkrSBtbC.js":"8bd8df55bd92ca4daf564d0ab459aaec10114e241a66656793257d18f262af1f","assets/pairing-IMOcQJZM.js":"89a29ff565f49c0794f073ce3fb428a7494a58fd0ec214fb3558b1bf3698a2ff","assets/pen-line-B2FDFYGV.js":"e9de8602b25817944c4fcd63ba26200c328d8db0d4a8a4e6469f1ff3c2cab2e4","assets/portable-CfnOZLyK.js":"50a2548d6076af2ee28b7e9769890d89e783c3c891df9ad377d06abb1cb2e15c","assets/printPage-D_ub2UeU.js":"f4a841448501a27e3d5c23a0f19b0b54f9462698a9a23cabccc5b86f1e5f7f99","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BP8ImB2m.js":"65bdcabcfe3bd72d83891d1f9d71ecb4f90ed084a872859dc15685f6602eef0b","assets/redo-2-DoAEtFvV.js":"5f325020a4f25b39f351c6817c9bf6ac90e0eb27f6e2b383f476908f04e33e19","assets/repeat-2-C8Lxn2dV.js":"98f3a77357309b02996ea792701b2d089556a292a8ce52ad0089619b7f5e4921","assets/submissions-B2_n0XsA.js":"4fb228d27a08c8caaa67a240ca9794640a6b7b0419058a421dfca5a886718cf4","assets/zoom-out-BTht4Q0w.js":"2e229cf2479bbf836f0432a9fca041a4329452f03ee44fa3cf7b43d02c28a6a8","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"aedbdd81b53743f9d5215ba76758b6a5a7cd8711bdce6eea96d67614368474f8","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
