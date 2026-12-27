// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b1b2562583aac9'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DyZ-m2cS.js":"e5251e708a1add5aafcc1240756948639bf73e1a6e60df9ebeb4397ec7238a42","assets/Catalog-B9f1KeQQ.js":"3a5abf22ca54ad0903ea1ace783fba8a8a97208d6360967e197cb40d5b46d9e3","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-Dz4Ki1DS.js":"272e1aca71a70bb73694573d8eb87d518fdfd03fdf30b5f5cc390328221eaad0","assets/Edit-B-ySM24s.js":"5f2807d030a08e32a65611dd588244270a064636b43b8dc33721846f8203b993","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-CTstrS3O.js":"b3cb2bb505f378d3ba88db891bf654ca5f0cd25f8b41d2faa086ea1988f6a4e0","assets/Library-Cq847qE3.js":"b4b2ce9fac0a789bea523876809012adf0f14454a28eb504bd9502f6889e4e84","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DW48YiRR.js":"26c8153a0414e514f98f99ee7d0bc47c3c9b7b40a957b2db0e72bf91eec5af0f","assets/ReadQueue-DWCEpBGd.js":"f1d469d360b9cbb3dda5cc0459951ea558ab61aa26f5054849512f7ca88a4b27","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/Room-FZeIvNSj.js":"60efb73f5fe88067e9dd948538e3fcc395752e8593d861347a44c85fc4e4e8a5","assets/SelectRecording-CcMVtKfI.js":"cdf07af710e198c70c51ca9775dc3dda61cb5c74830ecc181fa16ec84d296a90","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-Drx__QLp.js":"e4baeccf0790ae60b13970643e41c0ac7a1c5368dfdff7fdb8a7cf9f4942da79","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Co60FL5P.js":"071af893f07945e301123cd1c5c13ac3e6eb20cd19f05156adea75eb38b68781","assets/arrow-up-Ba4h9f_b.js":"f863839ef369765b2f6fcf07bcf118f1670eea226f9249fbe4273227690533fb","assets/audio-D0Ao1HKr.js":"6ab74f9254f47df7558922e2d739afb84f16acaccb56306061c1fecd321b2176","assets/audition-oU3smU45.js":"1ad65da2e4631f32c3863927fb525f691edecc371ac35e63ab336de87e846593","assets/backup-BYWNRW_Z.js":"ab608c83a3f8c7c455f2daf8b95230f8d2aba6f15796e5b525503e8b32896684","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-BJ5OALad.js":"e2a8d4533345e81332accc1711a8332379e1cdf5a7cb71e34f98d9ae089243cb","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-B7D9hsvu.js":"a713245a8abbdc235deaa4c191e0e76a189c332151f12f8de6db48893ac2bd45","assets/copy-HwRyMSrY.js":"ec73897ca89ca040d19870366d5c7edfeee4ff1e680c9efab5fcf74ef92fe4ec","assets/external-link-qGk2r0eT.js":"a1f01d4f25de5dad2f2ca8ac7f1e0800e3982614882059e2362e36693358910f","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BvIB34ic.js":"9c95cb7f5f9b5a86c6df1dc65fd5da14a7016f95e3a8f7636b168579ca427b08","assets/finder-DG6f_q12.js":"744a78e6d12439dacc3c8d2612e9ae2185a2cbf742fd986b59e5c24a5004ba88","assets/index-D7qpkmcY.css":"3bc47bc01bc689f818344792c54338eed2a1bf7989f56a15df0f5f30594bbea2","assets/index-DjW1Mtwx.js":"740203b88dfb3f3280ea92bc641a2340ea3edf4a568bfd52babe9417ce13990f","assets/jsQR-CC0xJd8y.js":"50192f19bc09b4cdafab7cb88813a910d1bea68bf34a52e68ca36d2e7348e5cb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CdJ4ApL9.js":"4516acd66b136ac77c7c88d422b674f61cf8bdfd5e08b20ecc1b33ce4e19600a","assets/pen-line-BVu7gJG8.js":"76db28ba363305143f974e7edc044c0577da42ab8db1d45a4d3dae5cfe288193","assets/printPage-FpcCZ1M8.js":"47e290945a53ba34bc08dec866063897e6ac18db84b0a909a8c281e1fd8ba4e2","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-6HPTzGV9.js":"b7c92a0586a518354e87fffa3882e681078180abec7a2d213436f150f400a100","assets/repeat-2-de6Ipjps.js":"7986c7519147e62c112ed9679ce9062324d3787bad9f9ed4f31ac2a48ca1d30a","assets/scan-line-Dm-IEEGo.js":"975410f5a044cfe02f17c77660b832fa552b95732303febaf67286a576b1ce50","assets/zoom-out-CXPTd9iZ.js":"2c49b51953e325c0398523075ae85ba1d107ec4b3d021e58405bbb7488b59c10","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"2def62810ab7e0e972fe7bf9823b78fe2a1ff09275398e7e74aeb7dcd62ada34","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
