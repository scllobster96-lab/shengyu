// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'2ff8c6f72c8e47'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cs4H_AYX.js":"4890f2b2794f455c29ce43098438a5b2bb20dfa7310513383e33ba6b668bd15a","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-DGIJgZRw.js":"851528ca607d99fbbf9e640a321d632b9abe0512005c7aa21f0f9d290e5d0f0a","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-rgjW_dze.js":"96faacc47e58525cedf59dad46b3b504c08f79b007c088a13311afb75e74aa47","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-jJra_htX.js":"4fe7777b9a9e36e78fb8169af44c034ae86aca37589df804878253a60c294d9f","assets/FindRecording-C93cGhhx.js":"472f0940395362b12600214e92f64b41891157d1ca4718125c2175abfb806e23","assets/Library-DrloBd9Z.js":"52735c3fea353840454a866b8c83552130bfa3efca04b392855751def6213f41","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BdqHWYer.js":"36d1f67f8c8ec363b9f1019ed50a7838f9162df11e5d5768a84647de825a8f4e","assets/ReadChecks-CBq3FCPG.js":"604924f3d0ce56a79d6f85a6bdfa8b7af63aa2c600dbd92e655a2f4ea10442f1","assets/ReadQueue-DFGQl2-1.js":"a03dd0a26a8fd21afea81a44c4d7a7637bdcc6192c94d5103ee1f9184e3836ee","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-CmwDI7tc.js":"b1c7d5b4154d88715d105a959957f73a74d8d2a47bb60db0a9f3f664f19c47d5","assets/SelectRecording-C9bJ_Tpr.js":"06fb74b287b200ed38ec8fbbd958e4ef6a6f80fc24c116f614f4620dd67f0417","assets/SheetStudy-BiWuCK0A.js":"93023575e385cad2c6721eb31de4bf81cbd7047f7d65e02ced289275f03a903a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-HxP3mMNE.js":"26c3e06f103344d04e50f6692775bc4491df6bc887d90ed9f1794882238111cf","assets/arrow-up-7aqW5v3P.js":"b6a82701f083973deb378a3e1a9927700ba036fb492c3c5b42e88add114c57d1","assets/audio-CD9EeNbl.js":"3550cd47c36aa3691f2733f21d6ef27bb4211c5dd84355ce6e3e42c7f6ed6e57","assets/audition-BVq-sxq2.js":"fec63a49465323133ad0ada5bc9c0553237fe4e8a187506011c11dba2e121fab","assets/backup-C1MDTR_Z.js":"a6cf47be9cb152d715c2ec9d71358d5da50aa171fc213ade98fc88a69d7246c0","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-Dqyh277l.js":"bbd98174c676268b0d552da4c97f15a29ced88ec0865015215cce73216c65097","assets/circle-check-Bvz6I1Wh.js":"a562d30418fe9314fc662a24f8131c1568b4fbb3bb261bfc4720344ed6dca1bb","assets/copy-qPZJADtW.js":"d95df2acbe13b9bb2e791779a0c9d15864205173431c49ab3d6ee1b97967ab6e","assets/external-link-CaG29Y6D.js":"66f1885a835dc08e0f12c8da564b855bc67bfb3f294f5b876e32b6541f0c34eb","assets/file-music-Kf_qlUAN.js":"26eb0831056968c74f85b1fd2a21fac378a0514277b7cbd92f55e02f161e5a19","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CMrd97cG.js":"6607b4f7b0a3cfef1c4c16310705679f3c3712bed238c4fad8abf48d784c0540","assets/finder-DK0xZajL.js":"ea27f71c5a142158f17c31cebc1e535ffd48e56d8094f4c44947dfa6c8b66d00","assets/index-B81yUB76.js":"87f42e00dba6f39ec86c5d33acec13b553fe2175a15e5c5e136d6c82ad586764","assets/index-BYTftqgl.css":"c477c698f58b5f5c478d1b7454edb04da85b07bb9f58b08a2b4fcfb166f15259","assets/jsQR-VEaswBw2.js":"8db3276182c29c1a7adef749648eb75f9574546639200bc96594bfda09c58c6f","assets/linkCandidates-CX0qhIcT.js":"6df49f61a1d53ae58f5ed2de484dbdec35d256237a0cf17ee08929f716ce6a48","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BJ3gsSrG.js":"5629f7955fede43514c1b03e16a210dfdc4815048689309c1892f2a765bad83f","assets/pen-line-D3fUE2n6.js":"08438ddfda37e863e46ada4ded5f836177d270c469e5239d0c9aaa68814f061a","assets/printPage-D_MZe4Mz.js":"fafe40485ba0916754216e030c19ce61e5afc9604dbe70f94c17946db6c68655","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-B6P2O7Wj.js":"6a9516717928271a05531e5235c78e92f5716b18d3a28fcd753819ea216c11f8","assets/repeat-2-kbRUpXtX.js":"a607be9ade3411ff610a8bc7336b4d9b19d066f98db23541c49a8c1dba215762","assets/scan-line-DSr3UqMI.js":"190820f0b963a8195ddc39edf3680c605c320ee037241e7a453781b8ffd50fcb","assets/zoom-out-BkjOYm5G.js":"568212ac518bc1b0d3157e87f6884066aa0fad2b93647229e755d716f5bd2189","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"da03e0b59eb4914f6734d6014371bfb802182b91631922fed07dc2e7955ba33c","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
