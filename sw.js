// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'d041180a3e19be'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-WIc3vNC1.js":"22972937010039236007d9df5db9647ec9ec38ba13851f675116f88a109fc590","assets/Catalog-CwWquGJM.css":"be9974e275b0705bd2a60a60f4c5e5e852fe729f22a6856f03258b786a639e33","assets/Catalog-bEgScCBW.js":"51db00d2860d5dabc931f48f20e2d9aeed0acb5fab7105e9967a6841ab72f44a","assets/EarCards-Cikx-YO0.js":"47b8de8d4baa32baf8f6003328d2fa347ed4d620f0db326a430e78fd40938c04","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-Cho_qU55.js":"d96af423ef7d5d47e02cd1abcc5a853fbd273dc6a77deec33d48037a77bbfc34","assets/FindRecording-D9QfYbrU.js":"a6727d8cd4185b8ce79b04c938555d68aae07080ff0fee1e3c401a81c2f69f99","assets/Library-CyKUMbtS.js":"5f7ddbbaf9121b0de1eadcfa067a80056c6ccd0a1e07333a550350327355e96b","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-NuFo3FbW.js":"0bd21a3be9adfbbfcf24bb5dad35c8d90c113eefe052f024fbb34e7c7c975d0c","assets/ReadQueue-BdAbqQhy.js":"221fa1b1f896e6da58b55efe069e16c160f9ba64dad56eb43f59d848fc9cd5aa","assets/Room-D99R70Bm.js":"33d18addb9c6012bda44f82ead4c9f686caf7dacdea442f22b70b35c1334b82b","assets/SelectRecording-Y54Zm1Xw.js":"8e2e8b834c7d7240b62b324c508f7cb2aebcc1305e3a5accd6482bd55f8c4794","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-V_WTSeO9.js":"71abcf83349f0f7179f84059710ea05a068d51fd89ea9360453542d1efc4e693","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DG_yEQqN.js":"3317473440940fc220f9aa984a8359dab5bfcb86a1c69d084956338c8864395d","assets/arrow-up-DQmmoy6B.js":"5992ed9c039f760aa7895b5bcae619c20becfa123c11822d3f9505dad8b57e3b","assets/audition-4QEMceee.js":"0290c47f6c109e803ef8459f433c1ef835541dada45ce0f91794967a15bb8a0a","assets/backup-DwkmNFGJ.js":"08cd50e9e14b7343ecc1b0cf5913fcfb7aacf2af5390855de0380a50ef5229e7","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/checks-RLcCBf1K.js":"5a1bbed4a02ba403d02ee5502fc1c99a93e4a533212d964f48335c57435deb84","assets/copy-CdFuMVnF.js":"b2339559ad210a239c49ac1080047e521dad4a21f8d8cba7db192f760558fd7c","assets/external-link-CijqxMx7.js":"9d1ad8ca39b7565663ea42ea9bcc994d0ce54bce34dbb2e7eddb5de036cf5d7d","assets/finder-B1h9-FNK.js":"4a5324aa0585374d7a973302d83b14afdb669f960461292a78648a4742be40de","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DXxARSGe.js":"201008c86a2cab5ae3230ac7b7e1713b1a4531e523438fc1f17f316536d327be","assets/index-DKu452Zo.js":"98a1a300dcdf2c06b8ca52509f7fd543b85907f4e4a155dd9582ddc83a86bf78","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-DsQyM6gg.js":"174a050a8b7a8949a827a0130aaf5eb24c959036c8339b295e41aa7544bc8e53","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Ci7qMAbA.js":"48b25c5574fbc23b420d174723070d75f410fcd0761ccb253ce697ed5dfa6c4f","assets/printPage-DVJKBXim.js":"80b7cde0bfa5098b964a4d1f92a10467972ba6d9c5ff36fa794e1eaa19cb72bb","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-B-1NJwD9.js":"6006eaec92b5f5782311d6c0c5fd3657ba4f17d23a92d0fc504768b768b2979b","assets/redo-2-QF496xgx.js":"173baaee79b22570afa1dbfc05de3ed8b74dc1de4f86788105708dda5da97504","assets/repeat-2-D1jxiDVC.js":"943c83c5d4d025f25772183850507bf4dab517826c68cd4f3d688c2e0f2fd0b6","assets/zoom-out-BoNVLcUu.js":"2dcf83c377fb9b07b25bfaf51e3d56f31d9818712057cf46a30b234bfdfb3bbd","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"976a96905f1d72ad7421a48531bb62f9501a1f650d9fdd61031a2fbc5c14d8aa","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
