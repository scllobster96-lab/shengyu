// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'a8358e1e6b6bcb'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-hM5jDjvq.js":"98ba828d6dffe3452cef98e84a21fdbbdcaa96c86690f4df7105fef0a01a1ed2","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CT_bhJxE.js":"af635d60a5315bec10d51d40a08ff1bca76519c2e0625c72ad811bfc78e0e5df","assets/EarCards-Co_HTu2D.js":"adc95f5bf4e65c979afb8cfeeb83d811a911f1be9cb62cde9d6faf7fd87880f5","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-CyPetTLT.js":"4a519a2ba02db7d91463787fe0bdc752dbe655f65ff0e6391677a863114eceef","assets/FindRecording-CyDZxK0i.js":"2bec6ddd394f13e59e86dd9a71351b67a7c0cb748bb5619252eec009a7473af9","assets/Library-APhRyMIh.js":"4640aa7646fa1c29e277bb316d4963f15f7026576e3e278a2d80463b7321bf88","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BMlwNigS.js":"ac818bfa203ae38f12a6cfea887eb663f848e9c5fc5fcd2558ea2fa7b47b1432","assets/ReadQueue-BAa4yT3a.js":"1d661f394a3cfb2d17c1c9193b5db4625041be0b5321efaaa8aa15552f1576ed","assets/Room-CvyyWzR-.js":"b75cd58ab033325b20a091575f1cf25f8fbbfa5996a8f25a87ca7f623485e476","assets/SelectRecording-Cq2RZx8s.js":"e09fee5f2fb84dd861b87637f0ec7cdeda5a429443fa09e9193211d5383f97c3","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-PSgM6-1V.js":"6022d509e2960de593664c10fee916a9cceb0ae6930bea8ee7851181b076ce9e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DJIk9vB-.js":"c016fbcd96ffdf7d9f220f8914a7557db2f924da843683e6f76664e34c97e20b","assets/arrow-up-BOTKAP93.js":"2dc83db496a6691e50525db606e91ae2821e2433dc9c5b4c232b16b08f97494c","assets/audition-B_dQMI2H.js":"7e2c3e6ee0e4c24baedf324e1297f3e05f4c36842ed4e58a693782546b76637b","assets/backup-9svmwpqA.js":"7c1712ac3859e5f6180c02b2d7f328b94a0631b6b963280ef086c32e65016c64","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-Dc8KL8Tp.js":"b184129d8eb2756f554aa076925705bcb941be633b4153a6afdbeada50567a63","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-Dq9GEnCX.js":"38d3fa551bc093da4b73a07591ccad01e489da9bfbd4099ec0e46a984eaebb3c","assets/external-link-B9sqheXo.js":"2e649bb6c8433bfe38a571ffec27de3bdb403885325c1ef76c6a123ba35e72fa","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CNP14jBp.js":"b617e42567a8ae073662f361d5991c8fdf8b3831f9026aff63b00cb324c5bc33","assets/finder-DrR-oNza.js":"61412414128f46a2b89289b3dc6d75cd6fb3aa551ef89ec1b54f7f0bce17b2e1","assets/index-D0KV3Voh.js":"0d1fd39acb5a862c7bad96a2df8b87cac9b0f07ebdf59566967a85aa85c24460","assets/index-D3yU7Bpm.css":"392863795bcb07a93de1c61439b51fcff7d1f353e9b92f7cc901b1fe353046a7","assets/jsQR-B9Kl8HP1.js":"381659cd74f03534a74af1658f09986691d28a9cd63d235ec5c1c93d40e3c951","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BXI15kYM.js":"675705affc1b159bd8a0bb6fbd2f85acd0346514601548f7a459b7ee91ce399c","assets/printPage-7oPljPR2.js":"0dd7e1df0e565d1c04d031537f842f3e1b704ae4b28c434a0b172440628fed68","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-jYl2o7Ow.js":"9daa8077b3d60a23a66305342430aa3a7e04021c18761d7440686599b98c77b1","assets/redo-2-B6m-fd1-.js":"16dc05bea55c6acb86363b5b60e2b68908d505f47fe6b179ac602cf165bd665a","assets/repeat-2-DxeQG5tQ.js":"b42ceac8e3968d559b97feb7cf06d2a43119872ea28871dd829a02f2a43b9236","assets/zoom-out-9GLNxfyB.js":"6e8cf6056d445142df746371cca21921b208954081875d6d8ea1d604f4fa9bfd","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"9731b4adfd2be9ab2e9acd6dd0230f6f93b4ec510a34089bd84b87a8ee3bd964","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
