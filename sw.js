// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'abcd017b2a5842'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-AH_rm0CK.js":"3fb11d253b94de78c9f1f822959afd3e6d09916da450763041b7a1dc22e29e9b","assets/Catalog-BHoJE4il.js":"ba839f23cf1eb3e4530a16826fe768878e5680eee49073eb3bff8584e7ccf6a3","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-DHdtAr4T.js":"066c10f2902fa915ddf5dacd980114737a8a924aa98c7b5e54fdf52cf0dd8ca4","assets/Edit-CzJThBzi.js":"003f74cca89e2c5aa484fd9782690641f9d4aad2c0653dfce8bb8be5d2e2df65","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-d9zj1Dds.js":"a663d3bd8edbe37d339d636ec524319db6e2a5f97cbaa474ad138c3922bce9dc","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-_gGevjlc.js":"acd25c367f24539d7d5ac247e739dface09a2f5f1fd39c7752b17d3cccc11c57","assets/ReadChecks-fEOu30de.js":"fa632c31a75af3bc987305b17831a9ec9dc97d953e71f54085d32680533c3f99","assets/ReadQueue-Cq14xC38.js":"261462b5cc3b85f6018d14f17718db2700a95d4ce5f650d4c18afa2e71a2a68e","assets/Room-Be-O0_zf.css":"477a519607deb1ad295dc600ecebc60dc192d5f3781532833d3950f976847734","assets/Room-DAobKTis.js":"c6bd6ff7e9e352f4861f6674a133d668ee77aed9493b9ddac8f267a090ba984c","assets/SelectRecording-BaoFC-Ac.js":"58f8b6b8de06008a051063642d70de63ed2720859e83df5b3e2de14bb0be21cf","assets/SheetStudy-0BVB89TH.js":"377c58849fecec54b0d1b18473bfb5a0bbec7c2772fe7faa5048e233d5a085a5","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C70qdQII.js":"f13aa6dc4fb2c92652d647c2e149a7dfb87a76aa5a41528ff44d2e11083c197b","assets/arrow-up-D_xLJUA2.js":"214b55a26a11f7a3e54312d11bb9b154c434cf1253e86d9b5be05b7aef6dd6cf","assets/audio-C6HKbiTJ.js":"72e604c54136250d8d23a0443391ee6a5c690e64ba0fa7fe53a4f17f4a197cb9","assets/audition-CQ2ZoSje.js":"944924df2248a6ccde116ce9eb9c32d4ef5295a9582e661751741c040f234283","assets/backup-DfVll3Qn.js":"063718e888bbf9a171bed606d70f6e7f0e45a6a103c41286ce1ffba7bbccbffe","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-C_WbCeEC.js":"0ec9f7b180fcf8b9433bd4d7326a4ea32a82ad22cb767bc713041ce3387361cf","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-DkjVoeQk.js":"7f7cbcfd2a105b904608297d02179f650bdda8fc705d008c9dfb4fa3e801b242","assets/copy-ye65-WZr.js":"af108a4979da7aba092694ec27ff9a171ce6ced375e6cbe9112a8706d970d782","assets/external-link-ClzRWNMa.js":"5a74119bec18836985ca81b47f4413b5b9780805d4e5bc6dce5c77e07b5a4fca","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CBtzl1N7.js":"bb25893cf66bb267f7714064d0d0bf878a3c38bd4eb7e31397580ed03ad92ee2","assets/finder-DBLeP0VM.js":"ab5af871bbfc2449381ec52b545b758034469e65dbfa4aa241a88198ff115960","assets/index-Jx__Czg5.js":"0aadf22aad13f5d099b1023991aaab5de27655b6cfb304d265667a0e48f1ba0e","assets/index-h0jVsMtZ.css":"4a20407302b6f5ae44d7cd741a5395366b366ac08c94bf210374ff59948fcdd5","assets/jsQR-SeZTD3p2.js":"5fdd74f9956a2a98a22d8c7b8bb0a6dcfc6b3daf70b31f4eca55538376eda8a3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-vUTm0MPr.js":"39fd43203692d90249b266e8866543fb985641171c6be62d3e5b373761379b3e","assets/pen-line-bjR5aHrY.js":"5cfab65fe4241dae9df40de462068cdff51a55102fcfa7e1c8213db7f21ce0bb","assets/printPage-CbIkDR2W.js":"d400c10e544c5201bdfd88f44cf63c5fe7618b960cb249c42dd302dfdc879736","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DboF8DAe.js":"28ab4ecc4896704d5668e5eec91ce3d4802122b4f7e5c90424ba04e8f477c30f","assets/repeat-2-k9jBeVZz.js":"b1e264d93055b81632bfb972d7f983320f3e64f42a0bfa7d66f990a08d9de54f","assets/scan-line-WFWEisZg.js":"b25637971a15ea483658d9efb952e40ea84e7b510deb4932ba7a0ff0a5bfa64c","assets/zoom-out-C3ELtQdI.js":"6c486fa1852fdcb9b5809c133487047bf46ccf875fb34cf6b4b5aa0f0e4f5b0e","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"772c15116695d4d2f70393796d524f6c5394706ba766ac0196fc5519bd94ca6b","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
