// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3afdc0be44068a'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-gwnDoUBK.js":"c5c140e7b4b7411d20694a9a069d07f4b64d1531e8d7a72272cf895625ae5516","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CqzVwQCL.js":"758a4bef986524916f21eefbed5f7e1a74cd4a83f600b90f135612f99cb73b65","assets/EarCards-B2VRIDtc.js":"d558d680dfd04d93d7950248242b900cbcc63dfbabca02cd0be2120f762a2d30","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BUHv6osx.js":"f27749c2c4b9aa42f8186af6f722e603a538ea8f80c254264496cbe0e71adf3f","assets/FindRecording-tj7mMAQk.js":"ed001bd0743544797e5819ff68247108c19b593e79582149764e59ea7c471b6d","assets/Library-Cbo0LV_U.js":"b1291b5851519e7b54057daf5a021f090ffc3e1aa66b37319f598bd16b84e0a7","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BYE6HNYz.js":"95dc3a9c1f646481f890497a28186fac9e354c643ea70c1491567576d1efca65","assets/ReadChecks-_jM7vnqZ.js":"896940d93829a0e40a58cf843a68e127341ad2a83129c44342bd20073c956214","assets/ReadQueue-CKHP2ETZ.js":"e3ec55e1087aa53e6c0a5dcda481bdb75224249303ebfc06e871b1ad5004d3c0","assets/Room-Be-O0_zf.css":"477a519607deb1ad295dc600ecebc60dc192d5f3781532833d3950f976847734","assets/Room-WAoXurtI.js":"c168678b11abdf5d5f4da8322fb88e00950821b75423154f19e8ae3a77463aea","assets/SelectRecording-CtsMBeqs.js":"443e671faf976b53cfbbc81cff3d64c958b977dac0659f1dfdec70b42a7a65d4","assets/SheetStudy-0GsM60RP.js":"8cf79a339aa8de300dae74119ff71917f11259428314cfc4c8d3018d6730f0d8","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BCt2cWVK.js":"1c499f5a1b1e3bb6bd1bb9403ffa51cb87969577d0af6ac3c764fbcafea0be14","assets/arrow-up-BvavfAGy.js":"e81be46b381d93328344ca5f4864659fdfc41ae5e27c91a99200a41522a56538","assets/audio-DxeSuAvC.js":"2d53ad41c9597839f9c83f60f7210a28ec702afd6ca145a2b367b66495e88124","assets/audition-B73Uj3Hl.js":"be62aac2207f8de5f9d12a07c157407148609b2994d993c7362ba72a422578d0","assets/backup-DaWWHTyg.js":"45d1272db2cb41bfa3bdf158a1d66d853625cdedc510d37278e5b0f05d190a6d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-LYRjTT0t.js":"ac4ec811baa4d5dbb735061a8025847d7964c6232865d36651a3c735e36c05c7","assets/circle-check-CHqLf9S5.js":"e1aaf03d88bca663b2c846b46dcacd4778bc08580b88e2d303ef8eb18de46111","assets/copy-BzETK2wr.js":"516f57493785b6c031a602b56128b7b6dfbe30a5f0d2887e38303784c889193b","assets/external-link-CC3B5UEb.js":"97d27a13c194caa3e51906d7a7ec6f359891c91f11b1394c262d575e009434f1","assets/file-music-BirDSBYj.js":"cd55c6487e2d18645b32488fb14fe072a476cfd74472c7abc9a4f836078a5eae","assets/finder-BHYlCEqA.js":"b15295401a9265046ba83110e24212de62c1e98a8b385dc1afebafade51c1c78","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-pS_MLVa6.js":"a6afe1372618e0b84824ab0721b5665fca3be90f7b74f650dc304d61aea34b11","assets/index-D3LNmUhE.css":"8c76833a91b43615a25f403e6444fca03c24f4ba5604e5618d5e892acd3b7657","assets/index-DXUUjiBm.js":"0c4c8c713a6498d18e2065d83403e6e80961032097da7017b9b2132e1e9aa779","assets/jsQR-BSa336gC.js":"f675bc63549eca2235bd6188ad26cbf04419bdb22567797fb0edc8ed68abba79","assets/linkCandidates-B5qLslQH.js":"862a4f99a4e465bf2dd9d7715af0f1a635776aa64433c964e4bb4cb55d990af0","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-IcuQWt1U.js":"5c03631fadfd572299365b0c7682e65b12f8e2cae8f0be660c8ed7278eb21abc","assets/pen-line-BkqUYymM.js":"ca8d1ad688c628c8d4ccd0b90199d8c89cf52af49a8545c0a69bea94baaddd0d","assets/printPage-miB5Mgks.js":"c5c3dfea38991f83770a0719424a255f26b47358574ca3346b8fe025ff5118e4","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-MSOLJW4Z.js":"0566f09302f0a6f6400626e276a51bc8342deedb8faa04b2543202d29baa7f59","assets/repeat-2-BjG0mEmx.js":"0d51a1a6134186fdc850c545a6e6037c1493ff99d87118b7961ab1c4562fad4b","assets/scan-line-BnQJAAXM.js":"88cea041fb2e67d6b62a0cf85ba5852d7295b5a09e1fbb525f29052ea1597398","assets/zoom-out-CbZovjhi.js":"4cff040992e9a30c51e94bc8e42f018955d89173ab9bf258ab16274f17949a4a","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"958778dd1094fda05665ae0a9796534e6e995586f83c17d7b8bebd1ef34ba596","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
