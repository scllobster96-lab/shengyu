// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'21df2bda34f14d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BuRBnVWa.js":"471c933633028fe27148e595787a6347d5b4f8df2f44b0909858c234ed7ee9dc","assets/Catalog-CtWbmQ-d.js":"6c6f47a6273528f036dc09a55b9fc2df5ea67deb1c0ce1fa6dfb169197e41051","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-S9N1UQji.js":"a6cc0afee5c555e5f541967165d6488a4463112b4898ab270dd13c8127285732","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BzWzSq5t.js":"d98c3c98c93722fcae670d578f4a19f60e57d56ee14e76062f0de2f586af72a0","assets/FindRecording-B2DcgxXy.js":"9973dbe0bfef6f3303812f65592d6e8041eb343bf63ccf8798fb94cf453301f0","assets/ImportDesk-BF5OuZO5.js":"b5823db509843245e0896c2c8c70ccb39473c8dc4cd778dad93fe243301969b9","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CQ2yq7ph.js":"b4d4dd7464db0f3eca2994bf0424113f806d5d87f832ea85322632632aaf0b9a","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-CpG8RKD7.css":"eec14242366fdc0b3590f6dcf14312a0eae067dbcad9a54b0bb93ae9509eb946","assets/Manager-mpqfnzj8.js":"c9be10827cf8bf789ebda2ed9f46632d33191251422d301a8e84563101624b59","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-d3OL1rPK.js":"798c0dd9c6fdc195be025d95bf5d9a85232b5159edda9dc9616a9031ffea9946","assets/ReadChecks-C7elztf_.js":"32814d9189fbbe30e2196b786be5a116f43a80eac626ed8045533a093c675d83","assets/ReadQueue-BSQDZr71.js":"1dbc469aa8022494da244bfdf677e7e43e4de866de1d6ba2423e3d691aa150a6","assets/Room-BUw1hzKj.js":"50c4537b24acb9230048ec8f401f937324010bd3fe99670a0dec5e3c8812340f","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-BGIA-n-F.js":"1df9c7511af0ba9ba6b1973a47031d3b11e051ec6a1a22da914c8cd6c67c1ceb","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-B43KKaQE.js":"b4d7e72ac1712e5b7d9cc64ea9c812a6afbf2dcf471a23f61dffdc8877a19707","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-kEL9eA_c.js":"c508dcd48f27e201f7768fd768f75c0b070f8834435353b7518cedb44e7de61e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BCSzzIxo.js":"552267502c6df9dc1b361eba8a347b7d3e605fa5f02007a2a7b4ecb9d40a2006","assets/arrow-up-CQc4D3AH.js":"9a78dde38c16a6d0bdbd6c21b1ba16892669903e15b13e41b9f31ec40c44ddce","assets/audio-BKANzV4v.js":"8df44feb025543beafad05db4c64602c427e3c9eab765611b34d6190bcbacdd2","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-B8fAV_YC.js":"23f5a384e4abe0679583606f9795c48c405ce2e5eb4649f2f1c4a6b1e6b2a7a6","assets/available-C6i7pUKU.js":"064f9bb04600b85d4b6feb1e1fc74c37b0453d901bdddd3ad781fe997d9d1e59","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BMZNS3b2.js":"804baedaa7951aa6797e1c914aa95bcf57ce5306d86b63daca46cc3d87c963ed","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-BdLRQ-FQ.js":"02101ba467db0d87526702d3607f401914a70da366b5fe5b205918fe39d0689e","assets/copy-XP63DSOU.js":"bdc6ddafec7cb32b37b62ff4d7dcbaf1a1e8753442addf7cf6b8de5ab1a1f238","assets/external-link-Dqgi98uZ.js":"3c5347a7d7c0f5821b04bdc4db563a6f2cb4b71087fc8a573de802e38b691194","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-Cke4K6w1.js":"5613a99dcb7b1364b41dfb490ffaf44f8ead755768111514ec4d92a0712d7c9b","assets/harmonyPlan-Cqw2D6Tz.js":"e2e63bad90eb1dee757b829b462152b5f82c60a4ee8f5e2074c6ab5d6b982dd6","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-BeNngB_0.css":"b76a565200bff7ed8f38d0d9ba1e018228eb3e32853a63f5f6e212f502ca4b86","assets/index-DiRzNqtE.js":"16f6e6fe25acdc9994add7763193df3e38f8725f0e9ddd29761ee35b9a4f8214","assets/jsQR-C_jznTMe.js":"0deab3510acf1f070d8bd42b181a10a601429013a03aa31c63c10cff04549b5e","assets/linkCandidates-KO2Jx_ey.js":"a13ddc94e3d0fc11ee4fcc83d73ab7b11a1ce55edcbe6aa4272c4d11a1f91ccf","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-e9C3pcUv.js":"cff1d44808c78d6bacf442acf594cbb332076b6dfdbbada17bc78cc45655d4b7","assets/pairing-DcBxlAoa.js":"a5292a0470688965da576eb0a9f9c598d721fb83c083ff47fc72be41e2f9d688","assets/pen-line-CShH_7kM.js":"887a673dfd220ab88046b7c15549df0653dbf24a8ecda1d69992dfea533b50e1","assets/portable-ByQFm9qq.js":"8db6e72e7ea04b9a34cd31e53213e6f77926c7409fb7a1eb0f7f40f66ac5d70e","assets/printPage-B8faslvo.js":"383f58bf233850755bc60fdba2df754a7b834fa2b59ef4aec19447f27875af7f","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CaMVMXMA.js":"ead78c1dba6f8c82a1bb35c1ce0379f96298743aa6b93f8a324e710bc9ae6330","assets/redo-2-C0xG06P3.js":"3e5b9cea65e87a982776b5d538164f9dc26a9d6c73c31e1dc7754b672449b83c","assets/repeat-2-CXj3K1Nr.js":"d3cd3a0a755e09110613787f972075fe912df0a0696971d9c0feb5e2f5f393e1","assets/scan-line-LLVgp-i4.js":"905e7a5d115a67b8793e0cfc4403deb12a4ea8c97320bb8aea95770941d3637c","assets/submissions-ohsm1jUN.js":"b624f4f23c856af21648baaa2ef7ea8d6a467945747e653c0087c76d915eff9b","assets/zoom-out-BK67YIdH.js":"db3355b3499165bc849101255a4bace871d8714a9958d2560a31ab756efd857e","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"2c0c30a3720d641b5ee63fc757d2021cfe634afb68fd4cb37ba22cb16771cc52","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
