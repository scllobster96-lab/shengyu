// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'096ea0f6eae189'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BJj67p_3.js":"a4ab2cc64c488013a8523cf60363995ba2964911e35323c1eda82307bdf628ad","assets/Catalog-CgsWnTdr.js":"f0483ad357bbaebfbca53c4496b2bab91e6ef4e398d542c3f4d96292d4a0b86a","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-BeLObtkX.js":"40d8e8df2d70e6de3128a5d7a2024a53dd25a6c976be1f65e471cfa0c352b5e2","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-AHNy9yjz.js":"ee8bf2d4617da9508139c1c5e87cf95f5f4d2c0cf9a24f80040c01709665de83","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/FindRecording-C2GnRZGh.js":"24cc1d239d9e8a3ea1379f30309759c7092861ce45a3b9c860f0fc100134a1b9","assets/Library-BLgesekQ.js":"18b003479994c101e5b7497e77c9d0d48fb27f4bb22042d661df17d33e791232","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BAuiYoif.js":"93a913d9a805fa812052360c8297770e68bbdebd21fb7c7e82edc5ac150f5259","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-BIMjPnCY.js":"86c81f085d67d2ad8e18df7611e0880ad6f07a197404f2541fe4296b7b7c1c88","assets/Room-ByClfbqQ.js":"4261c321ece0063628ae7b47eff78df4fe4d26ae352354015ec79150f6afe7b7","assets/SelectRecording-Kc2Ie-Dq.js":"488d10d4791d43b60cf9e94d73f17f8e4c25badbf26f88124620f7f2a931923c","assets/SheetStudy-Cr3x5zFq.js":"ab97ac8a4f5d11b4282032a2308619069c367043db25379550b18fdefe306a19","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-BJZw5MDv.js":"45fb1cd2b6a7f4c7b9554cc33e69e82acd09c7a9c8da9d37931cb683d9e61575","assets/SourcePicture-Cb_CMr2b.css":"320eae8baa4d73507d4b0bb017652ee5fc474f3f2fb41c624086a8cfd5684280","assets/Storage-BodA56Tt.js":"19ef129ba2308f6b2e8bbd67c6532fbcffcc9f9fb9061a07284abce5e41c2c58","assets/arrow-up-B2UuQwbw.js":"b961ef2754ac29e9d476ccfd8c9255b082b7c82c2f01a8750174648f2e86a6fd","assets/audition--LFFP2ca.js":"60c082d25593431637dab7e3c76d1dba81c56c3a8277b2faa5cb3a2dc1f52cac","assets/backup-D2yPwF7X.js":"a89736765e8b94c411c6606eca4553e5ddfa803ebb919f87c87c57865a4b9990","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-DPzS4k9M.js":"b7765af632e84df0cf06141fcc161057b557509eda5341003b5fae029deab8c5","assets/external-link-rWCVxpjs.js":"82f440b4f34d6e00fc9fa6d98b53413cd168f967f881789603c639aed89a7d29","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CV9HmH86.js":"c67c166fd525701946a5a6b5776c9052b941a834c75f2a25a434409908e909dc","assets/finder-ew4DtpMR.js":"d70a9bab4dbf37bde2bba0b7e82ca1be11bfacba633e071cc28909b056476b11","assets/index-DpyP_Im8.js":"9b2f714ad576f28637b7605c183aeb90c1cba632458a250abcda5c4d76fdb51f","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-VXTEk9rf.js":"4dcb15f50fd89b06d59440637412d2d956391de1da77a904c9ec01d5657c825a","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BE7lRFnL.js":"3b22091e8acfe034c695cacfe0b60753131cd64adab80b0e7275d10b95610a27","assets/printPage-Chcy99vj.js":"dfbde38eaf484ed8946be7d2f9be562e53d2e1618660c58b4b9f690d27d79df5","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-D6nTEJfs.js":"c90a2705678633a5ae277f1629f081110a57607c199cce43f87fd258d0016753","assets/redo-2-BqkxVN5L.js":"63638471e8a75b78a98f89b35dcc2c184d8925c50b39f113d4ed530401d7bb61","assets/repeat-2-Dm7X_STp.js":"5995fa33f51b5a75f49bf0e8adc64aa78da8d12d4ce31f8b831211de45dda1ea","assets/zoom-out-_p82MBPb.js":"1d60665a3d33ab68d7ecc6275704c385bfbd30e8011f972676f4f6d0698d54d3","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"29827563c832fd5662880b54a558765c541292721e4e644f20a712b11d4c76a4","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
