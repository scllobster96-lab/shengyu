// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'2e957713b343bf'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-renMjBu2.js":"f71fa952c51d8640642fe8e6d467ab8634fcf346f68694868e081e7eb4f1b070","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-v-ZQ2FkI.js":"16fe558f22c92fd3a0627232960b64c460253454e0e6818d74202eff1505b75b","assets/EarCards-D9xK1o11.js":"d046a06f6450b163acfa04b1f8e2067edff413b3d2ada8638a067264f963e5f5","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-DGdoAryH.js":"b84e0af3ff85555ff3ec969fa9ae52c945c68d933ef8dcacbded0871e796947e","assets/FindRecording-BmbEMqrX.js":"2ee2658f3ea19e5c46f62c1418830a09ec209387a359b4bafac392a8977ec96f","assets/Library-BqUCBuhK.js":"a3d49ccaffecc9e467b789477cc2c4e7366b420e584c1163a894a534015e144f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Dn2JRGdF.js":"ad0765a26fd320741b7fedb47cf228026955683c829fd8b8195dd596772b1d74","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-DgBcfLyu.js":"3e6167cc6a90453f6e326d4605f05104e145e8e7478f813861658fcbbf5d13f2","assets/Room-BKp7z9Kn.js":"bd985e3056d204abaa238b612008b00766e9a59ce79eee2d21fedab556cce6a4","assets/SelectRecording-CFaps7xE.js":"21d5b93c2c822fe92b5d0f3b57f8eac743cecea61698d09a99efd9948ebf53ef","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Dw5cD4sW.js":"c467affc97b9dea56104f6272a6ffc580ba7b40055452dfde4edc01f3f53eea1","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-Cb_CMr2b.css":"320eae8baa4d73507d4b0bb017652ee5fc474f3f2fb41c624086a8cfd5684280","assets/SourcePicture-DUNgB6ar.js":"2e400eef0d7e80312e98c123dfbf578aa079b9541a621560aad749ee70723d3d","assets/Storage-CTZiNNkq.js":"ad979225dbcbe3013dcd8e7a55292e813c12111df6389b66787f724bbf939e13","assets/arrow-up-CK8UZ--r.js":"ce0e9ade7a8ca5f5d62cfd915e52afc771464694a4d1a0c32cd64dfe79194818","assets/audition-5cH5MyIV.js":"c15044db692e59fe51e1260dbd9d23ffff10ae1592450c50a461d23816904085","assets/backup-DYdgd5Ck.js":"12603477bef1e71c3535d70e71ca92a5e02239b3ac14101f604124c0dda376db","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-DLJ-lNpE.js":"fe78c78d6da5fa828d1f584a02327280ac737e149d44b77282e839abb8c11762","assets/external-link-UgyoWkrv.js":"91f07d6b751e73c491da53b21c9b69a054e595da9500c250e5cf3ddb8f3e3c9d","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BdznRioF.js":"a45cb1c9c6eaa8e5347f5984925737cda644b736aee5c76980655e0947950fd4","assets/finder-D3DOVfE-.js":"8c7e48bfc82eb7bce5464c290532ebc15566075e838e307c4b7f2bcd2b151885","assets/index-BVLhX5hF.js":"11dd6f81aeda42bf8b644ba9771dbb52fb43b40962412407b0d022c518d3705f","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-1P_GZIv_.js":"fed9d53de390c5aaa7bfdbda6dd03cde50c991ee6390c09f86f4b32b4e202ebd","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C0fxdWpN.js":"96b9727fc7c72a462ba8835b8b65a3848aa673f85aec011d5bd400f66b2ad607","assets/printPage-D05iWZP2.js":"eb8d2fbbc4a1ce94b5748748baadb8634cf1d7ff934f7cf2912120df3d41110f","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-DPWxFCn7.js":"1b52e4bd07ec224a33e1f7be2f4f5a6ff44b4f8f8f573d427961e4348de57450","assets/redo-2-D875qZJe.js":"f05ef7d9d78302a89fc67aabbd88cd5617fc1781b0ed6d3030e25c396148ef12","assets/repeat-2-BZARZWOp.js":"f6577b259e649ae03042a316820c0280be66ff4033e55a04fd7b0bd13d4e1bde","assets/zoom-out-DBqjARcB.js":"e88f1816b49a1ad723f268975d0c1993e140e0758b363760c1c62b9d59b7bd54","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"351908a2e0f05cba80f6734ef05e6cf7c4e8fe9b1a7a95bd3df4efc4a34d0ed9","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
