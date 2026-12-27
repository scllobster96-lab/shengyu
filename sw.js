// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f4c4aa57866ae6'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-B8vZgPpU.js":"7b2d43a2af7ee365a05a177f36952604f9b90c9f098037ac14ea0df15981fb17","assets/Catalog-D8s1mq_o.js":"d05e06aa3354b270be8ac9b0344850c1635c9597aa334ba94ee36a49f6e62c93","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-BndjCqGW.js":"ed7c9c886af857de228e5fc31a8f99644f98cd40b16ec2d8eab39d1ec3455c17","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-DuUvpQEl.js":"6c9cba42d54aefb92c626b43c3530ac8b7bb656beb2ec092715e26652e185325","assets/FindRecording-DjSxdaoE.js":"ebfe5fd4123a07d0eeb457e0cde44fca468bbd42df6d867dd8636970ca72e287","assets/Library-CFmVRFPQ.js":"fba87981393fc79e49ab58fc37bae9f32ac8b6da93f723e1f73a9bae10ac2dba","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CsEMe-Zx.js":"d1420db8c02bf01d859e94e20a412f3b0ef0e1363f93447948cff55dda4bbcac","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-DfvlDU1M.js":"ac2e0d8faa96aadc4871eb075c3d34d0678b44ac4a390c4a575f11e2af21b5a9","assets/Room-D3AUTehR.js":"e2deee0a5548207520dc2e549b763c4b90914280545aa9b9199cdd36daaffdb9","assets/SelectRecording-CsJnxyz8.js":"d77c872a487dc235752aed75270d3eea9601026fed4306e8d7d032c5a4b5eb2d","assets/SheetStudy-CdypYVRE.js":"c5122966e4f0596c56e13e258cdab46db6c21f4c3d0c000cd76a0d6f77d735b2","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-BIXOhW0n.js":"428c8e9aae7d34df9cdd3a8d63468dff7552caca26a861771e0da752a47918cf","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/Storage-BWqibuVe.js":"3e34ab07438f5b09106b18ad470b136a13685aa3e01fa5da5050cb9bca30a3ed","assets/arrow-up-wGRF_kTU.js":"f9f34a786facc39545ef8a88c268c10fc678ee9f8ad0c50ba24a9e76db9ca8ad","assets/audition-J1NvFJ0c.js":"188f46972b22bac96f081db867a85f16ff7af8fd61f979a0a7f1211a3bb5276b","assets/backup-DHnHd6Ua.js":"691054149224791f96d1358a55d37ad22974c6981b96cfaad20327cb831ceb73","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-CSWPMYPt.js":"7d8ceef2cb2f3631753c2ba8d33dcf24794edb2a7420de30cc70d582d833cad5","assets/external-link-BYQUL3mf.js":"99df70781974faf7be3112da4e575656a70650287032d0e8d74a1e107e73d3c5","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DNoApZNL.js":"4168410a2afab2ef9c92b97be05d388b2bad19f9aaebcb064c228ca3ac665fd0","assets/finder-njKU4UfO.js":"f22893d5e3eaebf7d85bea156d2de0ae8aec00c3f06f78534c9c50551a730f23","assets/index-2u8NVTKr.js":"e623c1a1f13fee21a039beb3f1c89be72b971e14e5815befa5412f4f7bbeba04","assets/index-DDNsiYS6.css":"bdbd6fc043d1c2d372a17c565bb32480336a837689d4309c30312f80b9417aa6","assets/jsQR-BYEBjkPL.js":"605bf9cf6e741c9457b90bad49d9b438a16dad1525bce3dde5b4cecaa3fe98ae","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CTTOMoXj.js":"e41cdbac498d1882a03a2bbab9d5fc82dff3351725da5a1094d11884dd71d5e6","assets/printPage-BrB0ZS0Y.js":"4da0e841f845d325220a022eecf479d34d0bd5c4823cf3b22f6d2998ba6df520","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-nWwdPhRU.js":"363d6511435f918b869e2dfb07997d749afa15c5a729c46a74610b0a9c386776","assets/redo-2-C9AAdL04.js":"9649816434e7c09d05f54b25b3ca296c981db1db3f1c5fba3a2899299abd6ab1","assets/repeat-2-BnAFeqR4.js":"ecedfa3c6c7fd10565ac02dbbb4f5dd2af7e2767627ef65b5db02b52fde64d04","assets/zoom-out-CLciHLGg.js":"8261fc4235d3cb0e9e62babfa1f31bc590349dbe110d064c0fb840dd53d39ded","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d31a1b529919d5ede639617f05c94ba05055a6f98f32fb276b9d4fd0f593d8ac","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
