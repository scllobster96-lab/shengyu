// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b94f05f5c16320'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cz0R_8qV.js":"9ef19f84426578807cef398f310662d61a2b2849a2d475ff2411240ad994741a","assets/Catalog-D89aOn7f.js":"01150ac506c060510f0a4f283ba1bec62a774dc25aeda6126626bbc442d38191","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-Cj7fHx5H.js":"82cda84fe6f0cc3c0a157b6fa3bcef5b324b64898f75bc5318c6facb507d708c","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/Edit-DqqhLHMD.js":"ba28392bed810a440dd4d663e7a833c4691a553139ef831d2ef4eaed0651b847","assets/FindRecording-D3RerMBB.js":"6691cf64606ff48f9116db6b549e7ccf610dbc388328830d40e91ec34559d070","assets/FindRecording-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/Library-DWtDD3zc.js":"01f4056eab8229d8df3d1d71e0e75a8332d453627d07053129f10e1713845b90","assets/ReadQueue-B8xPPtma.js":"fa6de07fdaf715c92e9506c18048a7ec622da98fcf51b4a2fbd7989a4b0a9fc3","assets/Room-Cq_8YXE9.js":"19816f14b560655d68d1dc8fd3eeab076678d2e15599de470b96661399ce6117","assets/SheetStudy-CKW8pLHD.js":"a16add32846ce097e02ac0aa5ae128b85a1e95ed3c6ef42af761fd1f2538d4bf","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-CLw8lW3U.js":"1f17ce6ef69fc03cc25c82a12fab63c4034bd8b78ab7e490076d6db0f7a79844","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C116eXgP.css":"c7e7f6791da1dbb4e576855121dd98d445fe6edc7dab82aeaa1fd3b731abbd27","assets/SourcePicture-DSeIbhb3.js":"537cb076e38c87fbc03565e1fa516bffc1c0660ce28963268f63603771cf7d1a","assets/Storage-CYY4909X.js":"19ff3b6c6a0ac9388d3976673167e5c310555b2a379e6335a5e68bb47e9d5c7b","assets/WorkChoices-B3Js0Hgn.js":"50a550146d9d89b25289d83b3f4598abb9a4d8f35745582452cdc66a095b9252","assets/audition-BZ4OmeEQ.js":"1e260c849fbe3083d969bbb71ca6df3af5491102233407223852f76ba7254c06","assets/backup-B4iwxovP.js":"8ed59e5b696d6973df4d447f7cee922cdf71ccc73d4108e6e7a40a7ee1fe00d8","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-BfpIn424.js":"8b7c6f77c0ed04bde41978e56f5c238defef4aa559cc49bb0371fb1c9e29efb4","assets/guitar-B2rP9cy6.js":"4566539fc9b0b0d2c193e8e53530a4db555f81a72f3b7a8caaa20f9e31c87422","assets/guitar-BNS2Vbzo.js":"2a519e638aefee4a0bcf6352998e3bb24ac933cbc81777b634117454012609fc","assets/guitar-CVcyxTIj.css":"d241914502faff31f4006511c72b1c24a622f50563133b8435ddd31564280d16","assets/index-Bum4a0bC.js":"7901cf098c51cfe17bae6e2293d3a4e121fa66cfe056ecc29ae065f4f9fdb2dd","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/intake-Bn-6tqBU.js":"6cadf6e1a3a63a161dd0cdb66c8b319b3ac8bbf363baca5eb09b4444383b2a44","assets/jsQR-D_WxUGuv.js":"0fd8568f001fcadb9f90e88257c3d226fe81726e8b0694d080ad8478b195726c","assets/library-GLM-ccCK.js":"f5ae8081a91c9f9fe911b03bdd8160bdc4eede63e407840440bea4fa3247959d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DQ5JiFp9.js":"b043f0cd35bd7d1c3a9f2e50dc4ea463a29e7a070db0163d141b5d6fbb4c06b6","assets/printPage-BPtCnz9l.js":"c74aeb2c007335c35a9975e54df44ece42b0e62b6c2c78d120ba52731f5adece","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CS_CteBn.js":"a292a5e439d99ef3399449bf5229e6acb1518c757b0c647505c45f48508bf1e2","assets/repeat-2-_Mpk1vff.js":"2d1a77ead0c1608e27d4f13df988e7f312c5b964499bbcbc8f1d1b0c21216a96","assets/star-BEziKmZI.js":"ecda43146301affdb0bdb8e6dae0731bcef95ba4735441683ef576c11246244c","assets/zoom-out-B5pGevdx.js":"2b89d8a456bedba01dd1b182ad2e93440afab4d091438b74c5aa02ae1eb45c3b","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"a24bdfc1a093fe03f2696cf77567cf945f2443ec305ec17fa163e8939e33750e","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
