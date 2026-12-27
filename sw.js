// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'8d5013adb52ee8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Ck-UrMbc.js":"44157bd7732838c01a7fc858fc45ec2f7fc6309dace1f1286c2938798847ec12","assets/Catalog-CmLiwKgz.js":"254e1a60f75de9f9d7acb06c932a41581840e6c41788958d8481f64b441501e9","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-BzBlUWaP.js":"56b3209a31ee1fbb78f82248102253821ef0207e6087647b5c1cd039d00783ed","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-32inwQ-w.js":"495f78c9aedc7b85ed13bc889b39870f142850366c332d4547d6e77a279c14c3","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/FindRecording-DAl_IJtZ.js":"851159e3f836b46c040ede21cba3e20520aa0b43f9be499fe292338a5c9d8c10","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-y9gV6xbH.js":"1434bb45fd5cd5187129354ed6f92f0880bf76fbdc0b09ce9fac77edd72f59ed","assets/ReadChecks-C1GkH191.js":"2918d3b400cb3c22f87c875d430ba359a43a296e53442b16268aba3517a0f7c4","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-Sr89K0KP.js":"74f4168968483049b8565c7cc79bfa39ef31143e60c37c7df505fffdac0409b6","assets/Room-D8hWZ_u4.js":"ac2102626931115cdf0f5bd67c95de51b6925910aa1f286b8ad7f9f2ca709bc7","assets/SelectRecording-BZ0PqZT-.js":"31c7b06be13e3f0565457de945b08c445c65ecab4cf80e88c77298b2660200e4","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-H0DLxUlM.js":"90eaa3464af9428756a7cf3ce6979e4d64305a9a73930c3fad56a9bd6d14a9c3","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-DWpyUO_5.js":"dbac522ead4d449a18ec436675239a4519c50f5edaeee553d4091c1fce5bfed3","assets/Storage-Bo_wgEHN.js":"438a0bdd2f83636365713fcb4e9a667c767f58e8beb776c4960d3474f047f4c4","assets/arrow-up-CzkXK1zm.js":"b22b6fd4b746e23434b2d5cc08166263942da4458efae024bf36b3631530f3a6","assets/audition-BWgxXVWS.js":"9bdbd707f0bb27201eaab16d43d52a1eca939ba7eaa78d04497ee05cb9d34158","assets/backup-DX6Wap1e.js":"b0887d422966619c38a4ff6f9c857642fc9ad708e8233b287f13c26977708efa","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-213cF89j.js":"edb867682c956ce5cc1b7777b2b6dd7583382c7461f4453b9730a93b7f3fda72","assets/external-link-bI0XnlzU.js":"e6618469987ec8d9986a62f62e2c919ac6396d29a33946bd3317436fc1f429e1","assets/finder-BIuh-E-e.js":"d0d54a9df13b75e98e66f0e0a394695a6d60d4b7f4a130a5300220aaae0645d2","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CjjfeFGB.js":"dbee1615dfa979ac9990506885ed88eed77e3bd927758496d71a1c1893300f18","assets/index-D0Hv-rlV.js":"c76de4c4c5331a6dfdbd222594875b6b7fb76cf4dd3190ab11208ce19e7a6769","assets/index-DDNsiYS6.css":"bdbd6fc043d1c2d372a17c565bb32480336a837689d4309c30312f80b9417aa6","assets/jsQR-CWxI177l.js":"8cef6e5ce8a20d52254f0b5222c16b94ab4f242ada331c564bc6cc717fda4209","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-RdsuTq6u.js":"865d846b2001d3ccb481307f1d3014ba2a9728129e3e5b5ea2c2fd7f66ee819c","assets/printPage-BYDzR5ML.js":"db8789e375ad403df45aa43b2224d696e6c7200a6653dc86c33268efec5cf555","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-C1Uk2FJm.js":"d7ec6e76293ff3ea75e48897742a065c89ac5a8683302073aa33e565ad88e701","assets/redo-2-C6jZAPHN.js":"c3376b7ff1cf24e88fecec49f12a34254fcb436cbaaaceda2d2207bbad8d89d4","assets/repeat-2-BxMV1VYq.js":"bbebfb3aac9426f7c8f325ab511188266f0f3fce1b99001914ab7d03093046fe","assets/zoom-out-DYDvJcFY.js":"f4ec5d09e97f46a73c55f20a3a43a5770c716b12e544dae3fd49fa55ba61c123","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"e9a52c5496ad4aebe0944b7cebc77cc9d51f67eba90a7f3486e161206a5381d3","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
