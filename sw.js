// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'cc0a1021b8bf22'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-lrcIzKLJ.js":"1c066ba16677bd1075eb15ee7594bf5a8308d705d6417c9831449ce65bd38306","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-Dt8ZL7bg.js":"1aac57658d6aeddbb8e385804167cd1425ec26bdb5be886489af0f5b7ec69b05","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-IEh4FcWx.js":"1b93f2ab87605240056eb4109745ea44c6682afc790da2123d2d55abcbb151ad","assets/Edit-BoE4jVPe.css":"77a6c0be6f72687318f32126cf0748e47ef7d18902ca74f04943755a918e7f67","assets/Edit-DJY-Jfls.js":"94b09f8996fdfd88f2d85ca3e59dc6b9b88aab8080463298d2d7eb0f9f7ba946","assets/FindRecording-CuHm8yO4.js":"4c2d3d57f315eb47970a0abdf762997a8e21ec01cc448dd2e8a028d35bd39794","assets/Library-BXgKZ_g8.js":"deed5c1f8c515808b738e9d6fb797600d83d64dbef6273ab34fe45e29fb1b932","assets/ReadQueue-C-quyYv1.js":"62740ee2a7d7b41d96ef3783ba306488c81c7eb8d88b6a09fc20f6d0c4bb9cdd","assets/Room-BtTQ7_Sg.js":"7c36e09ae202cd181f207fd39bd1a4cf9647835be3bb580efe7e4bffc3838c33","assets/SelectRecording-BKjyB62C.js":"11c60275a75cd46c470e7397f313da2ee26f1883fba285deb0c9e4bb7cb6b0e5","assets/SheetStudy-BmLBkN2p.js":"0d93226ef513ff5ee93d09a98bfa56fc40e064189b473c47867f19fbcb09159c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-Ch2nW_fD.js":"cc35e2058428749c117c9b3aa2596483632c5a72d07a2d17a1b0d8f90527422b","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-D_MVerII.js":"86a17262d4dc15f229aeb9a669b5dcfad5f28deb6207ab0368a57af991988eb5","assets/Storage-G0JFULmb.js":"4e7cf5056fdac3df5659014f2f6a35d6295b72a9d6edab37dd294635c4680ed8","assets/WorkChoices-eBFzo4ON.js":"9eab82ae162208bca208b80d6eed6b4adb4896cf459280b3f26baf1fdd5854cf","assets/audition-Bel6jIkW.js":"16665220fcc11fb8d2e03ced38e14c60301a4131feac8776e776c3680ad8886e","assets/backup-CwtfNXXi.js":"fca928dcbca8660f9d51e799c76ff19767559d43a7670e3fa981d811d889fd6d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-D5nh3z1p.js":"7f10490d291e9212e44618172f32439da6e5f9a23be0928d7bb6626d277b6bc8","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/guitar-C3cg-33Z.js":"20a2e75b031b0d5cf7b6d09f2abc57f16aa17531fcc587234495f6f5a139af2b","assets/guitar-DMq-tSZ_.js":"affefb92d775fb187f546504e96f115cabf2c84a4b9e25856bf01c0b498f515b","assets/guitar-DOjcil9v.css":"35ee33b534842596395225dbef6710e0bdcfbf1640d4b00dda5c6ce30a01a4dd","assets/index-Cs1Dc1fy.js":"6ac825daf8248d9cd885f9496ff9e577e0910b3a8fe82536dec16e55b1f2b150","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/intake-DATEzzkH.js":"28ecf8f328d48c47f776915bdad7f8fade63bcff2af5c928f80cbe3b05bc5172","assets/jsQR-DXqCIkeq.js":"579c836e98b1305f959ac06038db2744c9a527538b86f46bc7174868b15bdf2b","assets/library-CKuhaxz9.js":"7ba5be4bfaef7cfcbb59a79b83c6d877b433acbedf5cf8beda5fe7953064499d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-p4ivaptz.js":"42c51c6391e137ff26bdc48f4f0dfa5b1411a817356f3ad93cda61c497e5c6ef","assets/printPage-BYNf1R6p.js":"87bfd544a47f702eb3b642bbeaf4faa0685631e070f7de5154ec1235d874f7da","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-_2vwIqVo.js":"b095f51c1680b1f95418687362f836eba199cc7e38a800eeec8525fb963a7ae4","assets/repeat-2-vwTX9C7z.js":"3ab092821e9284c8a17c4229aeb55934048771a15db8728843c8d27b99080e57","assets/simplified-BDHTXQPx.js":"1f10f0a4e8177e0608f5f9a166c275801157f7a7acc5bcd40401f2cecec93ea4","assets/star-DEWF8EaM.js":"f15537adace4343d778509c211d5ea595f1ff9efe3b1eea1dae8f80a9dcae37e","assets/zoom-out-Cjj_5hyJ.js":"3caf9b7afe1ed31cc9306b87fa5130e51072e05e80bdcce2a96ca2958c8c999d","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"7e2626409313f8498b46c30ee782b2d23c446cd5abe46e1af6fff0b922a89cf4","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
