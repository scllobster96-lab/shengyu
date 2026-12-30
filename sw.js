// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'8c7ff77af02c41'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-B0SCbXq3.js":"a8262aa52daa97c33d0d8b368f648ca8d82663864baba5173dba2d817e607a16","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-Yg7hIThp.js":"04ba57b70a8b66c1d33c4ac45c3781c2d8546fe3820cd01e403cb4dea2ff4657","assets/EarCards-B02xxtmu.js":"c5864b7b7748f1d3cf3a8108def2675e88a35118b1440f8e765960b8fb6e59fc","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DqAHEcwt.js":"7f156fbe4c50716e8d13f60523176803df59ed250852c178d5c3bf1c3bdb1b04","assets/FindRecording-OJ8kh_nB.js":"8528366ce75f4c78388c2cc179b330347dac47808b96b63e7e0b00ea6f2d54a2","assets/HealthDesk-C5SA2bWk.js":"a42b38921c92ea443e8e10ad54e163077b5c797c7923e2a347327400e774414a","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DjJOP-Vy.js":"a1203e70a43391bd59c66a1d582c63849040acf6cc2799d2a9d98c1a36d96a03","assets/Library-9CUndbLs.js":"fdaa582b9710011219d6aba23dbff916b49cc134d20494b4861eed299bf2f0c6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-DUPQNAcZ.css":"8eb83af9043a04053aed9b4e2d516e87893f5c56fd9c648eb49d4b39182bd986","assets/Manager-PmhUgB-z.js":"b2292e81e4d57745883a0b6bab262ae40441e525a0de030d8d6afeb2b51a0858","assets/PairDesk-BoobdCe1.js":"5259ce42be28e8f9d6046cb1087887b1d273f040009d67a3ce5dc48ab9edf242","assets/ReadChecks-BukxSII6.js":"aad1015ca7656cc5a4f06f57fe9a1bd3df5b1e112163176a22796c9745fd475e","assets/ReadQueue-CkLXHYs2.js":"a46bb669a7e02aa1cccd232fb79bf6e0ac0bafaf2eedf2ddbbb8231203bd0c52","assets/RecipeHistory-DSsJY2Db.js":"4e7aa48e09767dbeb3dd670ed1a9524f5418c16daeb8742ddc0c7c994ed00adf","assets/Room-BnibJMMO.js":"05c2099055b5f2e89092fdcfc9033d3260e82b67883a322df39f57003518fb6c","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-BWyCU9Dv.js":"d817a107cda4639305e50e2e758cedb2310b77b54596b031ccb388f0a01dcd61","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-DegEgClc.js":"6e86a298c8305f7d90bff0b7ea2821720d62338fa9841e92c81189e47c7bf7fe","assets/SheetStudy-BeBeAaVb.js":"125beb0e2e7340b2b7c3f2f74d8162362468889e3082d7228be5de00bb0f5881","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-D-Q6MuMc.js":"f8bfa3ac6dc1b044a8a976674702f885c538636afe25ad78726463deeafcb7a6","assets/StudioHub-CNy8eXwT.js":"ec96fe021df7a9fc23d2b00d44b6922fc114b000277bc6f24ad66a66e2d09b8f","assets/StudioHub-Dp0egDE8.css":"1cd4525ad060b90417086d5ff84114cc239d8da2b312be55fc2b428d6b538b6c","assets/TrimBooks-D31_EbYf.js":"a468571172ffb8aec030b5105895b4a05ecc680a3e5756879929f754e6ee5476","assets/archive-mVGKV7lO.js":"15610c6bcfa91925123d8eabd17ee2e3a47547ce27e1d32e95d274125595e223","assets/arrow-up-DNSucFLF.js":"6c4d16cdb932978ebfe480db6787ff1f51875039ffdef871df513d533143b281","assets/audio-lyyrMa8i.js":"2221e9220beffdc45639443be05f92bfa4946f2a069d3a684091897fcf93da80","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-CzPoKpYg.js":"7fb97c23f9e62f17918556c6e1b7d9b20a4f91e69901733719a47ecc99fd05b5","assets/available-bEAU5jrG.js":"87bd3f5bbc0cdfd992d6de1b1a7db9d63b452f35f685332ed5e63d53208d185d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DgWqDB7H.js":"011e7dce208589acf111626432f93012bf36d5937007aff2ab82f864d4a00aed","assets/circle-check-CbU_iFip.js":"f89f45b0118a917feb53d655539bf6fa0823492a4f7caf62c82f6f74c2f5edcf","assets/copy-BzlthHaI.js":"9d5a96e5973252c89c71d8d50ae6b12498da0f633eb1f8aead004e95d34ef991","assets/external-link-BA_gpPTo.js":"c45abb8f650281bae036a3d5899d5edad852115130375403d6c5954a6f84a5a6","assets/file-image-CcyrCcdx.js":"89f4c74785ceac216b84f3107ba7edbff9b27b16c6f799eee30494ee17bdf424","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CjTDkBww.js":"e1b2c79ac9cfdadf377d1b5438c67cd6311b8a5ff90c02a53bd791ca98de8171","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-x_9l12gt.js":"8623c15e1a517a02392d4a8764a39b4c726508ad0f3258c1544ea5ebfb3b1567","assets/index-C2TUAolm.js":"8123b40b9e5151749dc63cd7c8c657b0e46dedc6db07f6ddba4304895de47056","assets/index-ClIpOnP8.css":"1eda7cfaafe3850a884b9f766352b7cc289419f1e4a2533166c091dbbac8cf9c","assets/jsQR-BdxA_0l_.js":"00603d80bf4ac8406d43688c910d90ef495a0c7102125ad39b01dcb5b7ae37ae","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BFMY5Neo.js":"5350e3b748bd259cf393c4b2a4cdb7341d36c437ec5ad54f2d2748195d8049f3","assets/pairing-D7xHeTJZ.js":"cf9826a51e82330124d2e7db182f8f967be84042f86bb76315c89abd79496c1a","assets/pen-line-D__jQD1M.js":"1156dcf2891ea850d8770346f17b42a451ae173c2c47d35e4db6731b32a18262","assets/portable-DTevsQvR.js":"d7e381611902b1cb1892bbd7128b76fb1acad203fb11f65e5457ae1cde0fa249","assets/printPage-NcsaGhr1.js":"c9ac83113105fba14021d65972a4f6b340ca2ef6421f085878041b0a226deab5","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CPWhUUma.js":"30b7171bd40a03a35551cce36f79d849a1186a390ffbce12e7dbf3b809b01cf3","assets/redo-2-B_QB-1Fu.js":"2d7135e4b0f46997960e39fc955c602c29cee198944164e7802c0f63473c5b1e","assets/repeat-2-BKn7x_pK.js":"96d38f7f829fb55803bf8d7c012b318c74fbafc30dc23597bef2e408bc262053","assets/scan-line-CuwVE9Wp.js":"3febca078201af898b6f46d828ae6f3a689dd316188ca9964ada66d49a5af01f","assets/submissions-HwzoYmEs.js":"ad41363fd7f9013f8f6b559ccc1a9a085b915fff0d869741aafe3005aad7ca54","assets/zoom-out-1t36gF1F.js":"97d550c7c658ecc9a42004ce25be524751c2cabae999cd656262c828877d9876","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"989b52df84fed027faaf822085d4e0d09c41e8b02b62643fcb793d57f59afd86","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
