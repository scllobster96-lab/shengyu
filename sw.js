// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'4823c782533110'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CiuiN1ze.js":"7b0f3d9f7341d4c4e6ad287962e480fcfb00f58ab62eec46080ac2a09b897422","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-DcjH6dDK.js":"ab48a5a0df21cb737c7cec02deffce7a492dafb67518838d65190bee894d401d","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-JOXv1Vec.js":"f87691b2710bd89d74f1e9e1b27620355edee08f8e7646063463148df4d8d226","assets/Edit-BVMgubk9.js":"6187d10ff48dfee541097f440e07ddd1bfe3de3c1517c488877e3c92c48d9b78","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-0rc6Po9o.js":"e85752031ccc30dc26f2037cdaf512926dc0bfd4948070acc6e231aaa7dd2d12","assets/Library-DaZP4EmL.js":"bd1d6519cee4da64d1671c1cdddc5d65fa3b4b5b61a3abd21db03a69a619a8c2","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-CI4mdXQR.js":"f027723d85b7dfd9cdc2c690179d3c80634acba4576dcbb073ca583132dcb9c4","assets/ReadQueue-DS9fcMOC.js":"a6dee9dcde6f478b89f9d2f081be0eca3061edd9dbbe203bd288200342431906","assets/Room-DUWOoN8D.js":"95c68113eca51c249904d9f03a906536107d613e27024f0ff0364fd48e26adab","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-2w96Emmh.js":"341263467d9abaad597ba0f1b5fc61284c3d03fed071e5f4d9f7fe7e8741524b","assets/SheetStudy-BfymVtfC.js":"e6fe2f2723e5c84145840046010ab39b1e984a61d9af6f199e23fb1578adfa83","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-D2XvBZds.js":"ff87b5b17b4423cd7ea8eefa4458f1a9ea11a31e9583b7d6df109cf7f4a42e4f","assets/arrow-up-DVJ5NDFt.js":"1ca18cabaead64b34684364ee0e74d87d0623cddfe799c18bc945ad95e65a84c","assets/audio-BOnimy3z.js":"0cf121fdf0c307aa6954730b81ae82c9da4c3c4d178b9c424bb6dad84fa0b9ae","assets/audition-DwXzUDRM.js":"1a6c3f9b65ad228939035f6d86b6d80bf89a061d3a8cb7cd712957b9537878db","assets/backup-6uhxRSaA.js":"f78dfe9e5cb0f8a98973c37dd479457ef3157b17869069e0f8749c0d03734a43","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-B4UMqpV5.js":"647e1e968ee7d0010654d8ed6daf594e118c1f95db00378a437102773583a939","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-D0pkocPS.js":"affab65d541ffb90a7e8fd18ab68ba9874386025d963ba3ed21d7915a081bb46","assets/copy-DvqPr3l9.js":"31de43c4465e57006fde3b48e83adf80a5d8af336f7536c6a03485a7e752a5da","assets/external-link-Bu6x6uO-.js":"b2fa4abfeb46a9efe8d101da49229708351c6022935d5f80d697d4831abf601d","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-C4yOL5kS.js":"2cf6506cd6b5a12012b897695dc424bf3ccd637a22c96fe396fae032ee537a37","assets/finder-CjGGg7we.js":"6654ddc31090f04600a384403b0f4b3ebaf2f825b25aa655d9092fcd7583c045","assets/index-D7qpkmcY.css":"3bc47bc01bc689f818344792c54338eed2a1bf7989f56a15df0f5f30594bbea2","assets/index-prQbDhc4.js":"37599db74e209e68952e97e68c54a9792335ceb720d55396e9b2d9a9cb0006b7","assets/jsQR-KV4bfPjQ.js":"997fa8dd05b36f1e4d9c7bd7fb3da27602b8a609fce072e13a5bcd4df7537151","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-x0zUlZxH.js":"e6366a50f2d27f6482256fe451407c792c258592d33a1fb77dbffc40a60c892d","assets/pen-line-8B6hBMeS.js":"0dccc387cdda7b0b5546e65ea787cd1cf206cd7bc5557d469d627de072f0cc34","assets/printPage-Bs_cSnNP.js":"6935b5fa8aa320dd2bd1c22058b679627b16aba909bc3e64d1f50625ced4914a","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-c_LmW9Nm.js":"5d31a0d0b617feb4e668005bf86fbe5b7d7bacfec5f02e2daf34b5cf23a6a2be","assets/repeat-2-CVUOzghO.js":"ed8dd8fc7c64c3d9ef2b781e6ddf5491b6d60c255d986c9f8351f658ffb50885","assets/scan-line-B7X5SF4K.js":"3ff7ca740df499af2a2325b5087cc91fe0a8e40bacbb53a5020b78d0620f2ab4","assets/zoom-out-i6kgd8ln.js":"b6e786c2de83965962c8cdaaea47751dbcf32439e4bce9b0a1dcd8870ac90b5b","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"527870e465d0273f569804dc1db450c750d01c59ff8566a855c24bbae2a38f85","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
