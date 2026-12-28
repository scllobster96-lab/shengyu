// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'a512957df60e62'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CCGxqkIR.js":"d6f151637a3ddbd55930ad59596fe250c75067903f1e79fbb0a72e2757be002b","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-DhmNZbse.js":"6f4cbc96672b2cd9b664b1c13e69863ad8a29b128ad33704203de9ad4a8a7965","assets/EarCards-BBEGbV4m.js":"d0b4a370977faf45cb96570e4248ecbbed8b56c64950871fdea6d6191304cbc7","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-6Vk5BBcq.js":"4050a684b539e60e9d2ad2be14b6da330a6f73e17a90937ee02a799cfe70b574","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-BHHlPrlz.js":"f0b7e0960c3244ea11a3116a02915254d57283c18f431d5c39e3e2705a6ed05c","assets/Library-DZ3x7eoY.js":"be15f055da21bf6b65118d730835e07e8600a7febadf122742e9774305fa0a8b","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-CL6BpStS.js":"71c746ed4fff84888ac7f22035086e5781154c72fa8fff0783c50d6555e470dc","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-3ThOwFqk.js":"847eca2b37f54d327e851717e54cfc04ec889c2c2b25b0edf2a5d36397ca0c93","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-Bn-zgDuZ.js":"c449cd419788587dcfbc775920c10760d775468a0588bbfbb23ddda0698a1fd5","assets/ReadQueue-BgnlJBdl.js":"accb7adce9105d0554012ee35459944dbdaecbfc88e4ed2d9937139ce87f246f","assets/Room-BwsOWrGy.js":"b4734a3d649985352ff9c9a8789c051d486207d517f5a21463186f011d3ba5b4","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/SelectRecording-N7ekox0X.js":"e62fce26f34575cc44d0831329db7bf58311e700efedeb5940591390bb325f7e","assets/SheetStudy-1fWT3feQ.js":"8d4661709bd0de7549fc95db072f1d3d9adfdc5a7373fb5140ed9b67977563ab","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-B4ZXPy0U.js":"d84ec1647fdf06c6b4d541513ac523a027fbfceec38960b56899c0427c84e03f","assets/arrow-up-B3zU5Zb9.js":"cbe71f765fb978390562e50ad1b1795d743a46fe6fdd00dd99d3bc64c16da025","assets/audio-CAsAa_gy.js":"1cccd15a411c88ec9cd25d726f53e9700c5c5f64f939b7483f0804545b5e027d","assets/audition-BFKZBQSI.js":"b6420d739def9bb78f2429cb9b24cfbb8ff9143c3cc08170dcc499dc26b4f2d3","assets/backup-khXIN65y.js":"ed5e54d493c91da9763f642372fb81d642036db484819aefbce26cb730334724","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CuP9lcyG.js":"eb2bd1b1f3ae1c4ade775322047d7ea76412a8a1672dac952d6d9f15d89cf024","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-Dwof7UHg.js":"3deec28608f88bc0e50c2baef6210c867aaa5c99eb729c02a3a2caf2fc38ce8c","assets/copy-CbA-os0w.js":"4710596ab56c03167cb5d79a9c8cc9a168ceaf94a72ee935256ba0c4d2564e76","assets/external-link-CHl0JxVJ.js":"161c19af1b59b98e521a2e7cfcfe795598d01b2ecd299db3e292d7c3b3336e75","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-Bq3Z4k3G.js":"cb25ce29b11282e8ed94c6f8b20826c3e651e3903cd3a195175487d9e0c5dad9","assets/finder-CuY1Wg4n.js":"32ea132c870d4ce107f9060d54ddac333dae8fce943061adced1502b207547f0","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-uoEMd0Hb.js":"a5416edd83bc5f85c5ad7dd54006f65604ed5cc19a9bd697eb62777c5dc72873","assets/jsQR-ihr7gBva.js":"b6715d99c8c98b3b1de4b6624b1a2fe1c317dd3bad17814083f86aff8911ae91","assets/linkCandidates-CD_O6Fb2.js":"90ccfea167ac30d1a04036534f28d6c340d55ebabd0b8b0af608e2ce77a2de2b","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CpkQWUXE.js":"afcc9d5a01b8ea007c5e3a968c888a084c63e04eb1ef5f144433164450b196ec","assets/pen-line-CmDUBgQG.js":"85e82b95b40d3c6dbd03de240e704cd34480e4ede6fc1915f702a510b9b72a5f","assets/printPage-BAbGK__3.js":"98b9fa1e8cede7d4ba989aefbd11963e0b1fef3bed47682c8e24aea55ae1ba9c","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-Kruwtpp-.js":"7fbf318204ff1a7790e38ac4cf11720d01ce719946e5499b7b0f82ad6de5e23a","assets/repeat-2-BBFxifEV.js":"2aae2b9614eacb0b7e86bdd1bcaab0f029c2ffe75c9905970e60cc413ebcfefc","assets/scan-line-CnPOmDhT.js":"2447552e69ed32a22282452b7a8ea20e566576418820978536d050410726ace8","assets/zoom-out-Do0QBrEx.js":"14fdb3b240dcc46518d279349d140bb14a31ed2b5b88ae6b633b5b75858f7117","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"8313fb37f6c8cfbbb252705f2c70f9ba30cea213a855585ef34e510759b061d1","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
