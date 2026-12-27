// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b24a7e7c1e7c71'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BgOZfB2K.js":"c13558e7f8148b8904956c7ee025c29584e3e3a80f391d3ced2c728aa058e0f8","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-Dr0IOR1L.js":"932fdbd06337fab3fd7429656fc5df9c60e308acd6bf5a73f49df05351513ee0","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-Ciy8IriR.js":"e7eab5192e56c6eecdb2b365a88b2c1d18dcce0ed5736c37411c08b265048436","assets/Edit-CIp9SVmA.js":"eb365f5215c4ba8703c02c390189c1aae9c9475904e744f3d9b157fd1b10f05d","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-ClcAeZcQ.js":"1c46c3bdcf4f4af6e01e9aa7371df41812165d7bf29febc97b6378851f1bf6d0","assets/Library-C2YQvgHT.js":"7d69d8f066b024e19f21f7d1e5e8170d32b7f1c8e2794fa29294e79ba3aca77f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CQQvVtLR.js":"467aeeff9f696d4e3e863475ff8f31228b177df318dafe606f6c1af56455be1e","assets/ReadQueue-Ba0677om.js":"90480c546ff579bacd13f87e04e58133d0195c1cc9b37dd3bf017acc923e9f9f","assets/Room-0sCjIPqO.js":"f0fd211a027bfa1aa2754eee5627118b4d2fa1cdde5d5dfdf8ce814a0abeaeaa","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-LCvDO-Mo.js":"c38a3c09199e799033fbd673f3bc3bfe4ec607242fcf0cda46cde0479a930658","assets/SheetStudy-BXhR-mDd.js":"bc2082927fd79f2e1e440bc34a1866291b189557c2d4835293bb1b8217328116","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CgffNxtd.js":"84d334e54567fca9500ace812a47bffecf24899e1bf07a90314b32c32c09b386","assets/arrow-up-bqH96DK-.js":"a1d2cdfe4bcde10d5dd53072bea56066a873275adacf01b493ec7c28d9df26c9","assets/audio-yWARU-R2.js":"23adfbf0ae4bd4300dc47da43e534b00dcb971f0bb29a416535977c6e33095ac","assets/audition-BN1olYuY.js":"60979b1d34c07ad27966ad20dceb086445c1c8024bf433370f1243669c6106c3","assets/backup-BfYughQT.js":"16774989c27cdfc757ac2139a24ef7d4ae427572c49d71b714b36bb4700b25a8","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-0CHNe2Nc.js":"9197d36d917f54123b062fd4214f68f07cfd13decce7107bcce477f1dc66f77d","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-X5T9gBd0.js":"db33111e438404184ece2399e4fd517b81c98b7991acf26bff88a438c9ada44a","assets/copy-OFz1m2VI.js":"4ec8a38c55cba1084d69026e338f3f1ee9594724a1e36bdde73610b7f9145768","assets/external-link-BL8cHpRr.js":"d983819382c73f7521b59dcf2edf38521b29875d633b22e71d9411769ba4569b","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DM404NWy.js":"f26d9ce30872ba4bcf33e8ee709e78d4193d338723559125cd0f4eb08f461d98","assets/finder-DpVbGBZz.js":"8321a18955edec14e2568a55a6b7f38738e519e39926241d87ec1f887c3d7740","assets/index-CNQxo8sg.js":"078ac90c22a33df9627aac3a22565f8c5d44dc2061b7e93bd6f9481aef41dda4","assets/index-D7qpkmcY.css":"3bc47bc01bc689f818344792c54338eed2a1bf7989f56a15df0f5f30594bbea2","assets/jsQR-DfK0rnmX.js":"48cac10b6098eab03f920839f7d1817393dbc0f49d83902f1543b17ea3f47d6e","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Dqr-n6pn.js":"946c033726c5aabb8e779b273c9452b4f76215295e1edb43303c172c3d837b6c","assets/pen-line-DTnWUgTS.js":"033183b405a7d5be0d19585de1239bcba036511c184a851808cdb53fedb774b1","assets/printPage-DX7owgh0.js":"fb8b6016d336c543d4d33168a6a717f14caa712bf4ea08186b0412fec61023b1","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CTVkUapm.js":"1c89faeb0af23393d4305840490e08fd3a6f73df6ec0e032bfe74a4b03490969","assets/repeat-2-CjpVJXFi.js":"9abcb4ccacdafb12665d0a03095f65679ed77dceccf1ae734f8b24949b6e1dc4","assets/scan-line-DVfkkOH1.js":"b76c8dbb9a14b81936b6cdba589bb6374f621681984132e06e632adb0a622be5","assets/zoom-out-Dg_xYA7D.js":"81cfce67d1222189c31a7e93bc1aa88d38ef32740d4c90bf4f451a71b5c7bbe0","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c9887037a35d0c76b3f16c586907eaa489f60798dea076e281cd3eadcddf60d1","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
