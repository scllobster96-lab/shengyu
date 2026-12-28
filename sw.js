// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'ec1680bdc2c2fc'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-xVNPgRWY.js":"66693d6a0adc40e8e61eaf08c85f9c6c336e75120504904538064ad67085aa5f","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-C2Rhonkz.js":"a7612372f19f6fada07834c931cf184bd214aea2d09e7307f8dbb39c98c03afb","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-Dikh6yN6.js":"1fbd7eb3a814d7a55637810893fd603fc195bb21978c19171afee48d81119213","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-D596hBfd.js":"cbe6f97da1a00a28c9b936d966d03125e2be63f39159a35007cce42283db339c","assets/FindRecording-DjoZYAJw.js":"4ec55ad5c613071e6be01f9636683f809e5160a8767659eadc1e0136dffcff1e","assets/Library-BtDIzn63.js":"bcdbb1b4421a667c52a47ce877cdd78da980bb8ddddedbb6da37df0a08a91735","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BgscTWPW.js":"c9b360035b343623b44b7c11b3dfe04c2ca8226b7148008d95d32c812810a885","assets/ReadChecks-BKPT3n-b.js":"9abe4760f16a7f54373e6e42e5c822c0df9206c3a86b71ec20cd6b194d335eff","assets/ReadQueue-CWojjmC-.js":"5fab182f28152f0bd4b3dd453ee416b42941769cebc93d912783f03f35446303","assets/Room-BKYAu-N0.js":"a5cf1da7d480fb5a32a5dacf37ace0272bd1aec1a165433c2e24ea431974c139","assets/Room-Be-O0_zf.css":"477a519607deb1ad295dc600ecebc60dc192d5f3781532833d3950f976847734","assets/SelectRecording-CXzBTUyr.js":"761d7bd409b94affa9d29186cad5c1ada06e33d35c009f66c49f08e5846d94cc","assets/SheetStudy-DHrfczhF.js":"9de334d14b16480ee9dbf83b20d91f1e97a092da3bb7fea6c8b668964d0cccca","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C4ERLFzG.js":"3018017cbfe75f50778e5d11e52f28ca9898b045a1811382e750a748cbbe508b","assets/arrow-up-DEaw-IKz.js":"dbce972381771e2eea810d56ca8a42f2f31d2f74dc26d98415dcc6405c829ce0","assets/audio-D0K6ZT5X.js":"73dc5c176341fd7ee3b337656afa9b9d4a7dfd3dd803603890e7ca1065dd4462","assets/audition-DRMjk3Zu.js":"24f809198b8cba3d9576ace6b9fe61d3f4a9a3dbf1ed72853a06684f2796eaa1","assets/backup-CD0Aui0V.js":"21474b0c2500353a64d4f28f8f808cac659232ea94f17b823cc49fc76245c716","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DPtn5vB0.js":"45065a9d166d2774a1a2be055c0339b787474af633ae23dd7d9282d7a5e68134","assets/circle-check-jsmUijCR.js":"a212e72763f08218882419019b31d614d09c113d99cdb587e8e7c51ef56c78ac","assets/copy-DRPiSwcx.js":"ca504c0e37e448efe41eb672b7715ab7de34c640ee28f4a76f3d0bcb56cb1ccc","assets/external-link-DWn2L-P_.js":"0037d74cb347ecf7094f5f90293972d7b03a2ce73c513bafc317661c2ca98d51","assets/file-music-B8TC5spA.js":"d3fbeb0dec820e036264f274a7f3f660713ceee50fd6bca5aa9d495a19490db4","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CtvykT-H.js":"68877e1cc50cccedee452fd821a959cd2b1986217a24619969607067296ee63d","assets/finder-DOKeEs8c.js":"acd08285b55fbbf955dccb6bb2d4f4d19c2422c8f5120d117040716dc8f72cb1","assets/index-DCemG1vW.js":"eb2642b514bcf62d6fbcc57ef18e458b365bffb174a3d029b43934868fc2c873","assets/index-Dcd9MOBj.css":"95118388ce00f733bb2448de46884ef33d81c1f22601da9cf50f0a3997351bb0","assets/jsQR-DKVa43lM.js":"4c0adb1cc2264be1e9fa39a49f1d0e9a30830aabf46e8a9b56bd84142d0e9ac8","assets/linkCandidates-c9KPAEMv.js":"452fce339968cd25a0645efd42fa7049cb73a50bfac8bb884424c851db326e0d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CnxsFJzJ.js":"0a5a5690dd2541468874620e091563bc4f3b81aa3aa3cece9a0efd51d6e60bc7","assets/pen-line-DV-lKNU8.js":"b64a34f8cbc1db598d60a60710abc835fdd530de2ebaf8f311572166debdc5ea","assets/printPage-swx40C-g.js":"7fa34d86c4f34750915d21f68f13aac474afc30bfd8f9b4bcb9a9f4cc6605ed2","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CqSR-PlD.js":"98c14046c5e68bb69112068f508d378cd402f33084a569459fb8fb01d86f5cd7","assets/repeat-2-DgEJ-shr.js":"420a66141ebd40a8bed962b4c2d4234ec880e90c18336980e96b7ad085b898b4","assets/scan-line-CjPLuEtE.js":"debd57c5a5689512b6f7f85584a7a363e937af644fe9242f85be8d487fb2f5a2","assets/zoom-out-D9NHE1oi.js":"f52d27738a711985d8910b76b1c2d79fcd1b667590d390257b8e65a3953e584e","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"bfe8da1cf5081286bd8ec6caf77c4d389fe07707f176df5ef68c2cd1a6749ae2","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
