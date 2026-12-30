// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'bbb9ccb8c1bd13'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BjovVdAI.js":"6844faf49ea8b76f65e1e206a2395137bf177387be4b1ba60baac7c2abd3d906","assets/Catalog-9-7JOuem.js":"20f8965c109ae5d7d443f4b071075794061bdcabb10f4fa79451b2ae33428282","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BKeeWfIS.js":"9b158771ef3edcd07b6b68ed345407c34783492638186075779ef7439ab8b80e","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-B6Gn7tUF.js":"c2469f7be5e6a2ce1dbc29712936478609bb54f9fcafdb12571721c1fcfa90d1","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-DbdkONZV.js":"9e9b8d2466d7699dd6b41fda4e6a2fb353680519b2c0689a416211d91e17b699","assets/HealthDesk-CCw0bQl5.js":"09a4db5b987a08b048d2624229c07b8ec6ac3a3deaa98a786c3e76ba9eaf07d4","assets/ImportDesk-BkgJQheQ.js":"51f6b09d334651d86aa7f3a68d619dac2634a7bab8719510099884dfb02adc6e","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-DI0Hvrid.js":"e86ee8a73c5c75ebcb7328e11203e4afac0a11b5f856c92f87a4fa1cffee1de4","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-CgX4bAQh.js":"317d92db199e45bcb9a6c2187c8aed536a5ff854c8af3a30f25a2b374dd68256","assets/Manager-SYrSQ5b3.css":"5ec9a8e11422a1ef14369036375b073f25cd34d9ef69ca464553c97e2cf5d83e","assets/PageDecisionPanel-Dtk-kkHP.js":"b5fec2e3f5533b309c904bb4d644701f6a6d132da95a830dbd2a630cd9930fe5","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-BbtDR8pW.js":"eb98595375c2645ce66a9c7d53ca6f79c99381feca0f8249040715d01c25a29a","assets/ReadChecks-CbwdzaxG.js":"3860ecea68239fe1950f6e049190a9976a38d3bd7b48ad613155dc25180bce42","assets/ReadQueue-BH6z31TQ.js":"8a56a432b04e29c35e6570eb1ab1a7f48f52bbc621f837649de399fa9702a210","assets/RecipeHistory-Bo8EulCw.js":"c3a3cf9f21d8b2857993110ba0704aac3af62051e3a0b9d0bfc1b032db2844f0","assets/Room-BwCslqgB.js":"da0a711a01581e69b3bdccf80299c1b26cf42d16c0d01b35b193020144024d8a","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-BWjMNE0B.js":"a9a70f122b869952a061b047d2bb9b47787da6907d03d3352fb96406bd37b96c","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-Ba5iHOUD.js":"aea072d7e538d0d98b807d4fbf88d713a028165a41b064722c90e4f8a85cfb68","assets/SheetStudy-BvHNDVWQ.js":"091b7d184899fe509df7fba1a0700d248df4c7bb3df9ca0dfbeb38170ba19d39","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-6nULp3mM.js":"88afdf9a96262b2ac45320310471c44120ddb92d5607405c8c92efdd811b53e3","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/Storage-CLhBZcS6.js":"b134440003e5b887588fd5b35ec9cd1e2eb14fe5697fa9470a7651cebea58d60","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-DJvDt8Cl.js":"04b2f4c2cb7af55596f29359b44431891949da5dcf7a223a968978636fc4afa3","assets/TrimBooks-who6ML7C.js":"312a6413919379d8737b52cf12f9708a02782037b0477f9d334ff473ddcb172c","assets/arrow-up-CsmTJzsn.js":"445c4303d096b28f0b514e9ffa0d4e8992559b11ea4827e20d538824f718fe2b","assets/audio-CSthvqv9.js":"042defb308a1d467bb3ce6c2d1888be7ec05e8cc9a7817ba9ef81d8acf7df31c","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-C8BlPY7Q.js":"642889c1851cdab6a323a753c734ee111c7a0befefef8025416e17f0921fee48","assets/available-CX4iU8IR.js":"8df4b92a0c4c21838ef4382a2471ba7333b61cadf2da36a0522628649ba5a98f","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-Bowa8M2f.js":"d72e05839993ce0ecee5c0681218f9604120d5ab27811258343e8df11c27d363","assets/checks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/circle-check-BgwVO0fh.js":"a6532cfa7bd4201d2fedc79a0e9b98affe0345a7334e6aafcc6c7e171ded1dd6","assets/copy-C3nx-jEy.js":"3d67be65f6eabb479f1bafe21a42b5721dacf0585728dfc787adb9c6148560f6","assets/external-link-BJjwcvsP.js":"85f12da7416a728edf07416cff1368cb06cefcbcb77622ab9314792601590db7","assets/eye-off-DCzZclYs.js":"d0e24512baad518702cf481805534661c5a826dc7c4edce1fe1de1c3e15aa70f","assets/file-image-NE-1VVJ8.js":"ee32d1ef207bdb020bd8e2e859748e19e7f95d7e29e24c30ccb5917ea0e2c4a4","assets/finder-DuA-emap.js":"b92cc0ef6c7a3f54cb27ed98439396475ec7001a88ca6f21543878d0648d68ae","assets/finder-fgfIHKK-.css":"5c72bf2d99e17c4d494f1cea62b373863b704ba6a1c237b83adf52b54dd2f1e4","assets/harmonyPlan-3C51PsyD.js":"f4eccbed47e0b0757c6513a949a1b4556a49a5b67b5ab7380f43ff9a9b905d78","assets/harmonyPlan-DY0HxAn2.css":"2ec1f2b922aa175493f85c13712efb9664ca38a3f3a237c889922e01b78add23","assets/index--CVSqefE.css":"964162c3b6d02e3b3ede94aff022e2a61145786bef44488483353fe63da8db97","assets/index-B8Ka7cYu.js":"1d2cf711c034b16b5b0ea09a67bc957507acb126cca33c8eb87c2aad7e966a47","assets/jsQR-BGLi4V9G.js":"5c1bd78b5bc7f8912d69c47e1d0a8a30bb0cdd9a432baca2b2d61519c14b6007","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D9WdX-cT.js":"7e7ce094c89feaaa80152488f73cd6a329c92f713fb3fa203272937b736d3498","assets/pairing-Cm7C3Har.js":"6abac9a445cbd9c1de253312e9ef1fed5e8c7ce4c8b188d1e1f9bd32dd5153ed","assets/pen-line-BPshbhS_.js":"be72291bf307a3d5b1ae8a0bc4ae6d16ea15e8bf6af809aa5afb76418553b451","assets/portable-DVlywE9N.js":"da3905f43f13e3cc53c2f881ed7f7ecdf44c408852719e80d341cf986b8092d9","assets/printPage-CRUxj1re.js":"8b80ae38b6f8369ac09cd31db8c2b9d128f566f077147ebaaadcbd76a5cf4c77","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-DYJEwfhs.js":"e04636f8ab965278acc76f7d9ec25926d0d8f30c27f288e11a42ce67243d7015","assets/redo-2-D2ca3Ds3.js":"3d1444fd3f9cd97ce83281f4ac04e79ec00e612cd0950b9b1d68e938531ecfb5","assets/repeat-2-CtxT42HZ.js":"149b70f4216178ae9de9a679423c0c2d6d55d531ff0f8cbbbaebc38b130e111a","assets/submissions-BKfA7Qc_.js":"d4c1ecfce9258ce87f3aee9cd5a84db2b35385c64da2a0d35ed3e17dc0c16f47","assets/zoom-out-B3L-_4g8.js":"d5ee426ac0a770fe7c0a9a2006a57cac54dd1b28dafd539e740670f50102f70c","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"22f6ec91f85c1bed0d0bacf0278b2cb136a434a4e09c07bedaeaf654ad76a372","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
