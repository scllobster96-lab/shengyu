// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'96a5e72b178496'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-giDGC-XO.js":"54448af702c055e62d6857d680e9fb85235f5c283799cdb6fc9953f4538830c9","assets/Catalog-DZRIOKet.js":"5617b4b5bcdea204f1c59e28f593ad018e6d47da666204a4d7cf23bcf3dbd281","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DzX7XJBs.js":"2dbcd375f71e54c29012330e92c6bed42c3117463e8eacaab55349b90063496b","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DksvNr70.js":"b43fd01e9219487925add62d9ad5488a05d553c490460b455af46931a442df35","assets/FindRecording-CSU1stV0.js":"1ff9e07b8509114d4e4aaf3bd9aa0006fba2c30fbe9d12630a96c5b1feeb2fe5","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-eWCiqfN9.js":"96518e82f68164c34afb58e23a515e905ad2aa39dccdf1ac063c61394794b7a0","assets/Manager-Bxwy_4ZE.js":"d0d5103e30e2c2b377db69c503b97a9b74051598ac9271e0256ea78361536671","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-B4nvkzUw.js":"205a11aebecce060814c51bcde8267ba3ebed1fd54f37fe352222167cfb9b1d3","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-Cj7r7Efu.js":"4f9563d7a7bd01ce480e267095d77f57ec26324ca7af026f41be218f18538ced","assets/ReadQueue-CWFX4KsC.js":"2f4cdc90cbb06406c09db14651c8c9c62a01f11ff09bffac27785e425641c084","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-D4Y1UvEj.js":"889a102e598cc59a45a739b3ab1cf3f5e6b70c9395b4fbebd4489e843535934b","assets/SelectRecording-i9OehYqS.js":"169fd38a87e609b4d3e628a711eafc9c86f2940ebcb4448273510d5568bb6238","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Tr0c3SXv.js":"09bd465d831bb049605617fadf1fab0299635406e84f469d55b9aa7bb1f90f9c","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CMKyhlD0.js":"338e3fc0179c50813666ac66c9bb8c97a2b164d4b3ad5882de510a56757a593f","assets/arrow-up-DIES_yRX.js":"a856373e1308d8e14ee89709fe634eaf253f098115830da1f11e0da359b9bd82","assets/audio-VbuZj4br.js":"ce5f0aafc59ecacb112cbad16938eaa0e4e639e3464aba575911441c61416c32","assets/audition-hRATNgMO.js":"acf06a71c792dd252a27b4e73030fa52507a3b114380883f898ccb3564568a19","assets/backup-CRis-ibR.js":"74f085379454cf34cea804f10c4f7db23ef029972b741debcff42d8a4953a1ef","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DvKtHrg_.js":"390fb1bf3e9f66773449596bb275f3981e57c80fb4005f8cd4a9fd96147aa178","assets/circle-check-Bg_5zjkP.js":"1ffe1b70cb68e977b1072acd0b0e35c74104a937b5ffdc3ae11443ffb6db0c31","assets/copy-CAkRmwaC.js":"96fc0e9a1e3fc058a7c05e2f812eacafa6c363d566ed509341ad1c34ade6ef2d","assets/external-link-Cq65xnYz.js":"8232554efd7fc466cb0d5b7e07e51822076860116c6f23b367bbb5f29625fdc9","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-B3fOCdfj.js":"b91ef1f4946b26cb76caeca38f8df10cf63fc4f41dbf7a317dee22bf881b5ad0","assets/finder-D7LXX7Or.js":"fe8d4520c3c8d087bb00e4339c049ce28d5dd14af522e5cc07e1ad0a12facc8f","assets/harmonyPlan-Bszd_6pB.js":"41bc84a99b12648bbda1be94f55baa28f618153af027ce934e22e4bded30bcc3","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-CuWJ8jjp.js":"bb679664bf4706e7834c50bbfaccdca67b1f79922ac7dfad764dded264bb424f","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-QGZB8PjA.js":"10cde1fb83a07d2ef168b5bece434539427e0aff4938145fa8a6aac9d4533576","assets/linkCandidates-DkVOulsB.js":"54f7ac3e85cfd6bd91745a17adc8ecfa4d4fa95915191715bb9f0a995ceee7e5","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-ks4s2VhG.js":"a4e93302551779df35524647ea4ba0dca48c55effddbe413316b6f6551d31ed2","assets/pen-line-iCCuRqE7.js":"756e745c6cdccc9c7149802e717a92e6a86140cb35bcb1ba16205071b244b11e","assets/printPage-_padYWyc.js":"95a8ec40ad2ff87914376cdfe04245c26e29d0efa49db7f9407f22082882d135","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-B4xYoqzp.js":"8009c7a3e88223b1887f07f5822d63015df58ca2d8fa9c85468ab882c30374ed","assets/repeat-2-vhBn0c15.js":"29a7c50bcee7069173ac691f52304030560d3b5531fe57c60b88594d065d064d","assets/scan-line-NKRGPO0O.js":"7b6a25dfd555d8b204b0bb1914907aa79580c2186b03c8e1b9435fe126d60369","assets/zoom-out-CyqUqcwT.js":"5fc59ba6346857e21c5b5a6ba8323c8590affc6fd2549f270299b0dacc936b44","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"bfa026c4e040e22a95481c41893571d6e849f4fa369b8075885583c97c9805f8","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
