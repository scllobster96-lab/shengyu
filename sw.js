// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'bd77cc2c60fc25'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BW27oBKR.js":"52b5cbf14ea0622d19858669ee07b4a770864fbbb4958314715cbd6439a9c87d","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-DaNQmN09.js":"fbbbfac07e260ff76ff5a152aa8413b44058e91007e40d2aeb3155e7a297867d","assets/EarCards-CSxGXlPH.js":"d310ca0c7383817311e9484a3b7e43efd87d5444399b0f0b1449893d31aa5517","assets/EarCards-D0ISJ-eO.css":"41ba377f09624a03055280e2ceaaf3709bcfce18b2c4828657148acadb2d641f","assets/Edit-B4okTDBR.js":"5bdf0be1c4a314526a5431124273954b52e766b516edffb46a7ae71a81ff5212","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-D5cq6Tdz.js":"080a007fe2ca444722b1be56a4069d5f7239779c84c0f9d537ad97d6531b16da","assets/Library-DR9hxHRi.js":"6691d8059689ebe36668c1f92a5e2bc93bc1e827d44478b263f85885983c65d1","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-C1mkuGn8.js":"113c36ed8ea8ad5ef235c10ffe14aa31173f528afaf4c9538711ea9354ad9baa","assets/ReadQueue-DKTyPemx.js":"76822bcf8ed8e52bf379c5840a7b2d404056a7182d40419227e8426ebc8baba5","assets/Room-0IE8WH2X.js":"962b1d998acdb7a78486cd7264ed36da0b267f7a1fc47fab651fb923e0718606","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-BNP3oEOr.js":"4b7cc9989e0c57ff2ff11256bb2e53df81dec15e0174152f94d3ce44c9c7145c","assets/SheetStudy-DIifUYjR.js":"78e464dc489adca5cdd2102f73d77975d2b311490cde957e2da525a9d1bef611","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Bmrm5VRF.js":"a4c009bbd58fa3432415de481415545422e8acb7ff620ff9a3da34f10f834744","assets/arrow-up-BKnGqpKY.js":"f41da61265fef713392ee64996445dd8ba6599cb7652209a1a0bf9c35e37669b","assets/audition-BfkQu6ar.js":"638f1acc5060ccb79d04bcde8dcbfbf54a3a335ebab35aee190a863d3891955c","assets/backup-BlPDmFdy.js":"aee7b35a9818f63478bbf47e2209983edc6d42043104405a9a51a301213ce52e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DVhM6kPN.js":"a0dad1658ce7c0780ad0164052b3cda4cbabf2d130772101a4ca9d7f44ede510","assets/circle-check-Cpo4ndHr.js":"78166f6d9b19206eda300bb814de89888577458c7c781e6df000824bb64ac6cf","assets/copy-1m99PpDM.js":"01d55c09b291ca892f6e3b1d08b50a7046d02e47722b8cf66c2728c65c09492b","assets/external-link-Bc0yEqet.js":"ee7fb38c3a55d44ac4b48769b109c5ca56cc2408513252db59966a20bde7be09","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DHAAAfVc.js":"22122eb974d28a873cb47a942754d03d53494acc01536216ec97b953ee76a92d","assets/finder-DOGyYn_O.js":"16538909fbcdc4d161ef4a8fab24bc22ebb8e886f8a1d6967f4b42ce5408a76f","assets/index-B-hivWln.js":"7edc99e74a7deba9471c2254e508f61f1e9144d1e6b3fd1362a13b71b54ebba7","assets/index-DH4vD_ig.css":"8bb67ed47762875287c63555221673b1260000117714c011cc94ca55981c7961","assets/jsQR-Bw-HYdrk.js":"68739951bd0ea4d05ce2d59fac5647f28f4d23774c862544a86af95f15be3dee","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DIaZc0rR.js":"d6cf2c9a534b9431b13706ddbe69900fa7d6f69708abfa9e729604c2e67e1112","assets/pen-line-iRLBz9I3.js":"6fd15a211cb86fb366794f1f95dfe8085579f7453d92f2acbccf15cea538798a","assets/printPage-Ck4HrYJ0.js":"82ceb5d0f359e1a231a38ac2c13b31187c643dcc2bf971dafffdeef7259dd8a3","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CKcn-Nv1.js":"eef1a1c770cc8a5b257d4b6e5506c4502458a447b6f12317d64553c3914f80c4","assets/repeat-2-D-aEutuq.js":"408af7415b6ea526b11b9a076839feadb3fdf9a1c1b4a7c2bf232641a5fb8ac5","assets/scan-line-BR3-mseL.js":"9a14e02461270d7190f0165fa8b1e680a5ac46e9124a7f1876ac0a44ee438178","assets/zoom-out-CKek1ove.js":"4eaebcd742e63d5532426c2eb5a0dc87d46b358c361b78e4b039aa1e820c55fe","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"a9ae350ae11cca090fb4143d690bb9a62bd1343f4d9423088abbeb971e239361","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
