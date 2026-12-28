// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f514a77eedcf9b'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-NrBK4EUR.js":"d64e12af4b10154a8d4b351672bb7595d0bce186befcf5f723388c9b32323eca","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-pmWFLT3W.js":"f887ba44497379a5b35250c5b2f29967332bd1c2209bc878a0e2ec1077cbbfb2","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-WIutAgXm.js":"5e3dbdcf76dfdb03f44698c1f666f73ac3b1ee30e77e618b8523bba3ea6bd951","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-MAXkLZNo.js":"2d7cc22c2cb966bc0712e78ba6cfc45b516178210acf394f881346a8bd883f83","assets/FindRecording-BrlLxr2u.js":"4c825e1db801b468e68e9ceba7ba5cc9fb7abcff9c14184dcaca2e49357c9742","assets/Library-DNLSISxg.js":"6bc90c6d0b6d957f49a74bdd2eb426afe6112d6f202d285624d42ddaa8ffe16c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-CORJapj_.js":"eba5a04e3565ab7f337598a0f51554aa364e4ef1938e522984fc125c86fdd1c5","assets/ReadChecks-C1XrdwXD.js":"43f5d3488ee69ef74bd47b3b00bc19c37394773e90be1452545f4d0c061d8f2a","assets/ReadQueue-C2TYHRXe.js":"ba32725c95ef1d0e39c4e9fd5ddfe7560183e5937150e965c9bd163fdd148277","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-LRQVFPyB.js":"fc6b96d71fa84adc59a1584c373b2c5b8f3a01607cc867234862c8279a239b0e","assets/SelectRecording-4h9ZLzgn.js":"a414c346671cb0837cace3a9b2c749e010179d4c651de6bcc0f1b363bac6aa46","assets/SheetStudy-B7C9WB_D.js":"568bedb28f5a6345a503c7d583d1a983b425cde4855dce3cfa110b34df4fb17c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-chBGOYdv.js":"4a5af4642a50c749615ed250b1990e07387cc7b451c630045624b2278311251a","assets/arrow-up-K3T0cvl5.js":"8f8d19cc38e9d06d00f7cacfdaecc7c35f064fdef9ae48061cda62183fda09c3","assets/audio-DaGEhquX.js":"1def711a75b7e85451e57daf6eb090e434f70a95b9297ce6284eedbb633d4176","assets/audition-twGiazqo.js":"b60639a4d14eba1cf2742d22b9456179f18394fbabfffa26a06a3a59db76f1eb","assets/backup-gLSyPOS_.js":"8d26ee9aa71f7dc7bd742422de71434e549b85e71f3ac3be0e742900bd4a601f","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-Dz1F2q4l.js":"9a7b834cb83db140e37cf79e66713fdb1c75b25ef3c413276b28a96ed8cebe61","assets/circle-check-1L-C0KYT.js":"8cf85816d9ac793f02ae29d34138dba80f94e43fc542db71ff6e3ed886cb02f8","assets/copy-B4KQjzz0.js":"6573e043f806d0348c05640153582d9384d7f444b12f3e520a05ee916dabb591","assets/external-link-DPv8rVGo.js":"67924effcc63bcabee3ad3f6ff3bbc6ff4f513cd73df014e626913b188d8d491","assets/file-music-B0gI_Dto.js":"bd9fece1c0ebf54260719b15b2d96efd2532e4c517a5da34d66a6528b9f289c2","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CBnkEgBB.js":"78f7bf99cff1198e7cbb5e8c6f7b35b34b6b3ce32f50ac1321052640475d4344","assets/finder-DLjo5S_c.js":"926b1f169bcb9e43ad98f39aa0fe1525c8dad6c8734e7f7c7fe8cf041b1f6a9e","assets/index-Dls0KGCg.css":"62112243793bb77daeefbb39354c9cae04d00d071856a59caa13a99783fbdb81","assets/index-kSndDjhH.js":"b1482e5e17d73682c0589fb34f32f2b72bd9170d2df67865ef0fd0a3940d5c90","assets/jsQR-DIrryKno.js":"96ea057bd97096216c393daca4189813fbba588fa3e329156ab040cbf037cd99","assets/linkCandidates-m5NtgoLv.js":"67f9ec08e49d04f0f88a332397c3eaf430a52785c968a6f77024e2e33ccf21cd","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-bn7hY4YN.js":"4e6a55f3231fe28ea37f2c797746eb5e020d953e19194c7750ff012b9930213c","assets/pen-line-DQPBsZNP.js":"a0e8a42fc300da09514a4c72c09de712406ed32a000851113fb8fb74988f2ce0","assets/printPage-Bv6VMiiC.js":"4ff00eeaf8938cc861b7cca8346deb0c9599274eb361883090e8a465f0dc2e89","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DY8gxobQ.js":"be0a8515125b8568ef9eae5b58a80ee3adb90e8a0bfcdd802bc82fd7021ece5c","assets/repeat-2-DboVHuZm.js":"2f5b442f233749a5325ebbdc8eabb693cc555dfbca099f91c2b90d67cbe3bc92","assets/scan-line-CPRTNGvE.js":"0b2223c5cffc58a720f9adebeb49358fc5b40433a4bc6624dabd0a7730f61899","assets/zoom-out-BBYqTXMu.js":"96e8305d564a3883f4aee6894c008af3b5a73b3e25fb5fd677876809e1decfe8","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"dff2df803d4336a96ba43cf2053d29eb464eac1529df1f29e71f58daa629ed9d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
