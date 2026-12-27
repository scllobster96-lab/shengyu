// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'68aadf991de2ab'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-C-OIa2nw.js":"02b7124743c25ec154e5901b28e7101d834e3dc1d0791d71b3f135de9a09bff1","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-COWfJCar.js":"9898e116824fcc4a8e4f02b3116d0e064a84ab2d6c20d5aa286445192c83ee0b","assets/EarCards-CNDDlwAW.js":"8c8547f20ef547e5776f8ce815c191270eef263c26cce3d62e7d940cdaecde8c","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/Edit-Cup9_q0V.js":"b6a9660ab1a3ac039a53d97a26acddee54c468fdd52f3186b0b64b056a7f51ef","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-BVrf2xb-.js":"c59caf8c64c0abcca5cda20df5ea457d4956aec98ba34e9ef522d1a02f5d1143","assets/Library-Cz4BTenX.js":"957c14b099c854db59903fd1c61a2a0df4adc46bf6aae75482143614b34420fe","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Clyj3hRi.js":"0d85fa326e760a41e32a24b50e2adf2788e131e428e450de66d8281ba6dc0a3d","assets/ReadQueue-CSiKO8Z5.js":"4ac03f67b0e286a43151baff8048c1360fa452f633bb0df2777eaa9217f2b63e","assets/Room-C_ZvNQMW.js":"da218fa42b0c18e25a1d6b551efcd28434536ae65c0cdc16b90736c182d97b95","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-C9ntDwIa.js":"6c6d8eb37fcb942fceef95b243e94c3781195dcf5da308a61a87c2e08c236d19","assets/SheetStudy-C4z2AbZL.js":"7272859b56bc0265fb44c9430f560c6e934230acdde1b02dd862b69cce0efe0c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CowBRyKS.js":"71f31f9b4fedc1dcc3a83a75c521904dedf1adab42fb96c729669f21897ff0cb","assets/arrow-up-D2kfA2ns.js":"c5bed8e52761c0b3831af0574f1ed5097064bdef7d6c4d93f3d928517b3965c5","assets/audio-64V7bCql.js":"34b5dc9a09bcebc565e16a69636f90a01dd90033c23fc480d8421f4516d7aa47","assets/audition-Dh-eU1lM.js":"2aa71d81bac94e79ba6d37c5cc95ab0f575faf06c82d8d9d6251019ca4718907","assets/backup-FOvtAadJ.js":"8b5b1205972d298c72de067cc98b190e9976624693d2f3ff3e26d090f359220a","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DxteLN2f.js":"817a0336023762bc8c5f2eb74981d8f8ad5ad8281d777ccd74bd0de0ccbca009","assets/circle-check-C_8UfuCh.js":"29f30c3737f887e5491e5d2ceb1b9784a4f6890bf21b0af7eb155bb70a5a9c49","assets/copy-Bqp3Co8m.js":"37fc599710bca48c532d3ad6ccf6d01d08283ec7774789e9daae70e5c4cf552b","assets/external-link-DQwO1xPt.js":"89041f30ecde04f6fc75774b803ca07b7203a45fb60d702b76d06f2ace8666b5","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DUGV26RI.js":"ddc4084828fa748506835b8d9f6a51e4efa148f775e0d04e037d668e41a77556","assets/finder-MBE6X52g.js":"bf297ca5c533f6f4acf16aeb75a2b3fbed5aa5c71f55661cabe95f0f94639f02","assets/index-BNJRheYN.js":"9f484883797dbf21f51db37ee3e6154760496e75ee5763dac73077ccb674c1a6","assets/index-DH4vD_ig.css":"8bb67ed47762875287c63555221673b1260000117714c011cc94ca55981c7961","assets/jsQR-XxsmYidA.js":"467b55a5e9ece27e5aed194b4b28f4e196a805750d3c42d0607bbf5d9ee4cddd","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DIFHB8Wn.js":"bcba8556c2ed801cc65b0311cec17df7d3ea00749d5c87c72064fd72c73914b8","assets/pen-line-Bj2PKefs.js":"69c6142f19d85592b2b7ae3ad7a61f409268fc3f25b559a1f0c4ca5747532b48","assets/printPage-Dq7hVn8S.js":"3a2e8204932537a197799d269820f517df14c08fe1566cf20f1893d1b8222d40","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-jg0qnKBg.js":"b616e211213bb45dddc9184c035a2841be8a618b7179a910260e9f0fb3c23975","assets/repeat-2-m4SqsANw.js":"c795f70ecfbe9ec9596df54b42e9fdb4cb6981a7842eca3e9dd35be89473fb6f","assets/scan-line-DbWqmPSB.js":"6db4f16ee5060d1119302ec03090163c0a31884b27f85b9d1ece31ecd9da2d81","assets/zoom-out-swiES3YY.js":"b74f96624e794f037d206db86b0b7157d677ead34dbc3e14c55604c76852c2fe","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"e5b046cf8283b9150006c057b6803ba6e82553275ab4b6a3709c55d0d4740d81","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
