// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f3965b5dd5f19d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-eM58koxo.js":"72e4d1a48b5c564682a4bbb6155b349dfd17f3a954bba10e0d3798dae57db464","assets/Catalog-B8VoPCdT.js":"c2cf5c0eedf0acc51cba6399ed17e9fb38f04fdd6cb6d94c825dfa3b4d395a7b","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-pGg1u8wP.js":"a1b184f40178eeb4191cfa27d9c4d31dfe9947b745b813d28d792c509b3e3a5a","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Baha7mZ6.js":"86a1a1d13375c4803f2bb499744a961472a9d7cd49e1fd5f6e7bf394863782f7","assets/FindRecording-o9fZOQQM.js":"531a7cb487b01393d69de2801af2821bafa781002a280fa9198d2899d8ad79b5","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DX0zcobb.js":"36fd319c5cf41067eccb25a9ebcb121c0231202d4330afe841d68c45855ea836","assets/Library-CuLlb9WO.js":"f54a5ae8aee191ca31ecb9ecf4fd8a7c6848a81a65a5f576830d94d2faa44246","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-5Iz59c4j.js":"1750425aa034b5da5dec49c0960a65ae3c32c168021b4f811c91fb5477ccbe1f","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-n2pNkl1e.js":"4034410e88c46d1485f67b8ff92a93060a6f2b3bff97b820e24bd9b181a0fa76","assets/ReadChecks-Cso-PlJy.js":"48494f606a4772f2dcab523e17d61c298acfff4961fdd73ce2e6edc02e13f4c7","assets/ReadQueue-CyjRs40e.js":"c66171ddb9c1f1c2db690e5ff5e548347a92221b0cbd7ae6380258715efc85a1","assets/Room-62KzjKoa.js":"1f018fe7ffbd28cd940d2cc752fe1639b11b52ca595d468bad73c59dbc5fbac4","assets/Room-B8wW3udX.css":"09d0bdc5d9458b930b9dc14a80cb28fef05f50b5c2bfe8eb00386391a589d40f","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-Jidz5lxy.js":"8bf07f8d8f90dce848d97820be8da4195c87479e17855b4941a39f2ebc80f669","assets/SelectRecording-CipAWSP7.js":"95dccb0837245cceea5a1b12ff16617226dacc0d3badafb3790a84b9ec1d17c1","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Dm1Nh0uy.js":"7a3c080dfe7b16885edf5509d1fa91899e589ef74853c4db948fe7b35ab8963e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CIkoKHoy.js":"8efa40363a2ec449b311fe1a9d45ff290641758c07c23a7c9f70f9d325e286e1","assets/arrow-up-CMJViCGC.js":"7f4d9d7424841a728e211be7fad1029eb29bc88de7b479989234a8792b703411","assets/audio-e8nyFHW3.js":"0ac4a04c2b068dee94ff6b637a5664b12b3a2454b366197ebe886bc59dbfc6f6","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-D8JjBHan.js":"b4efff001c80b26dd71c69a6d5bfe94e3fee21fee8ae48be1c438bc2787f048d","assets/backup-KGioVTgs.js":"013f854b3995292e7eba13539837a6a1a6aee287fd09cffee00474df22746153","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CMhEGp_8.js":"35482816d67c054fda06c66063ff7a5b0eb8234f4b6888c16c62341453df90fc","assets/circle-check-CdfE43ko.js":"8033895e4181f8704143701e01d8bd3cc0503731bc711ea842eef777d395c128","assets/copy-nLqLMnZf.js":"de87d202bc13ccac0d52a09f3b8b9d811e3205a1d309e882b8f34d5174472c77","assets/external-link-CAhILLOu.js":"eb9dd229de8c88bfea6c0fef2a52771b84b8cec0d0ff1930054008425b80cd98","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CcfYg1jw.js":"232ef5fc2d9a68371f80f9bd000ca7b88ac4b31ddab150cf9234c52fd7063a94","assets/finder-DA6VCS2X.js":"a31d3a21426976a3b2625c18205960c9de27013bd91b761fd4212ba7ad4be56c","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-QL8ywNMx.js":"fc475987527fed64a429ebf820a8ca56c4e5335e906651d3f5a7ef17e114dc36","assets/index-C6CceRxL.js":"40112587bd76051f5c439a9c5c867a6ca582de8a3c6184757f7fdbd2880d8238","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-BTypWR-K.js":"e1038fe9b4f39f79e14b5f51a6d91dbbfe5b786e4c4cb84dc51ddb722eb2bdf6","assets/linkCandidates-B2AU_3IN.js":"d34278afacc4f1068ad087560d511c2aa556c7c120020a711034db6610942684","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BLAeEcNT.js":"aed5a56d730c8737ee887453cb507a7d10b9b1a287353fc4a4307e090d29e416","assets/pairing-CLztajzN.js":"bae4302378d59bbea2d1d41a8accd3f67094f6f373a4009e332b0b545b3c30c1","assets/pen-line-DXpIsj4U.js":"8b0c8a98bb95657f245905605c879a09d2aea2e6c9447738d432ad23a8f25079","assets/portable-sbIietg5.js":"82514f2cd2688151d8f19f96ea06b677af49d507273d4bd69053fd797cf608c6","assets/printPage-oQ4vhWJ-.js":"31dfad6ec4fa4e7204a36f5408d4b0f118fdadaef0161afbcc728318dec661c1","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-eEg9BF4G.js":"be16b1e758961a30d0ed57649b51411f6a2f6c8c113503fa0896437a71e8256c","assets/redo-2-CHW982XF.js":"7d8da315fbddabb73a096d2f236ffcde4fdca167d2fe08210c0639e63420c8c1","assets/repeat-2-DiIfHD2P.js":"ca8270300ace4471f39bd52613942d3f02d827e87379ea91de25f529aa6086ac","assets/scan-line-CVJQSXTN.js":"e257b34362aca0a3040be2b1e04bc7642f6cb1950f0f4ddea04e13b6b4edc1df","assets/submissions-BlsabExF.js":"03ad31c392d26d9f1ee14226314ac23cb199693997da2df07a48c85b8dd0eec4","assets/zoom-out-B_wtDkSo.js":"1653fefdd1201c027bf6e30eb2df8c2b675de8000834cfebe977b65ba6b96148","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"90df442329a169fd6a0819d4cf8ac7753394595ff2dc196e0a05eaebb267aba7","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
