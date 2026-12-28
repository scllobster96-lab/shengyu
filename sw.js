// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'79ad6360a9af50'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-p7KCCN8W.js":"59865362fbcf6056493200e32637ee07e3b06341ce3b22ee1a8ba987217a16dd","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-Bn3Ix3vu.js":"c729d8bb7984a3eccb7bc7c1f122b0e8a115dc9a32ea10c1021792e2ed464aee","assets/EarCards-0UV04qsJ.js":"dbb274c40e920370a7aec8da4dd6bbcd80c4cea24bee828dd261fb9e91fa7f41","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Cc0LV9Fv.js":"02190ba24371dea077ed70a2410b9df0a274f69a78b94d25db69e1ebf173c449","assets/FindRecording-DNmzbZm9.js":"b1c268c05d2744730c74d6f3f0dd5862361fbb77dc4dbd64ad425ad72d1ebe0d","assets/Library-D1Dc102E.js":"ba9487bf9e71106df996d7551371c53cfa4134d63eba4510f3144c165f699f0b","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-D4XsDJ-d.js":"54bd5e7272fa0b444e07f097ea23077287851a6aa0ca86014f98cacc441269ab","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BfeeYS9r.js":"1c547cfa8ad0ee45821e8ee9b8921ff3e9549fffabd1899a246178a374656822","assets/Materials-DxW-2wdx.css":"26e2564473d3ac10b5fd864439e0c6f6f8bead370ac873bcd5c9e644e0b50d3e","assets/ReadChecks-CEsrSwYI.js":"38d48ea03b8051c067977f105cd0be075197f6b41bc1b579b29a3b47ecb2b1af","assets/ReadQueue-K6LWUAzP.js":"951eea7d321f6ae538181686094a98153ed61a09f98afd278a55eaf5d519e051","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-D75JT2Fn.js":"618f7fa2f6b0a09f53a28c8acb60f3b80ed88fa6ade90591c0ea82353788895b","assets/SelectRecording-hIFuDlSm.js":"9c86ccf1274389dd56944b29165ded67839284983b563ca389c5d623d384af34","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-dhAsKoIP.js":"a0feb3c2f02a58b18a9cedb25996546b8a0cc7c4cd831aa258a2a8f3cff78409","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CYGVd-L4.js":"7e3c0cf488348a68eabef96706282cad2b9473a95bcdf647c397930a38e090a8","assets/arrow-up-CL1pErw4.js":"4b0049e13307abaf46da7de2f53a232f505597dd319da6fd7ec4dacd4dd43f81","assets/audio-B_YNRA1M.js":"e68a7f64240faf983b89925eca0d573160bf037db2c0f9cb5a76ffa1199a0b7b","assets/audition-DhTMoV4X.js":"2f0765cca2c557fba3f45289ddcc4c5296f3bcdfe16982a230437344b5fa0c71","assets/backup-D94QPWCL.js":"37eacaba240fc567342a99bf569e70d22943098fdfacf54c3acb079c15c44d94","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CiLBJd4l.js":"46e0e0fc7080f081acdbbff1c1af1121c4ec6ded16304613c5776fbfcd3b91b4","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-Cts9ldrk.js":"2a697779f9f5962871ea2a05da8b89d221d464195a725fbfbaca76e7aa91e4d0","assets/copy-CjoSouWC.js":"95e83a8875c02dc41513706435c6d83306673e9a8a04fe6e196d65e1cb923b97","assets/external-link-Dec4iMfe.js":"152707a94dcb8b6d7908de2d3709c49675afcda3a592431488c05561c18c4292","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-C9joC6J3.js":"94b26dacbe3f4570446857fc78b8b8c3f613d9ee8abddbc01a52975b98d6788a","assets/finder-D-aGwllt.js":"0732a6e22594f9f558e40a8ed61b81d7a784a840dcfe9eb8d9eb452d013a31d1","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-JzuZLDB1.js":"9d4808d3b2947565d3e45df26ebe499fe3746305a5a60f4e79c5ce11815a22ed","assets/jsQR-DWO6bScs.js":"2422a09ed3e68207f7b5a2420102fd1aab7decc1fd15c69b7d31d044e5703f5d","assets/linkCandidates-as7I_kvt.js":"dabc1413727c3763b1e846cd88f5d8e55b53563350cd1f0ec9ca8a6724a25923","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Ca2761ac.js":"0186678bb5eb9983f7f2320850956c3904f90fb51fad1a79e2244d264412d053","assets/pen-line-ho2tN5Lp.js":"3426da0990691622a00faab0cf20d82b2c8117edabf7501f2c42b4dcae84a3a2","assets/printPage-Df8_4ejb.js":"53a6c8d5b967457f8683b07a1097f8f26baeb80eddbaa847f1ee2bed0bf3fc4b","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DYjr2gEt.js":"2aae2adc7f74bb4fb7d44f26d3160d5535477e7b36fbe84d8247edfe5e0bc032","assets/repeat-2-8UPLu8Q0.js":"8b0e09a001c8c248bb8e9db0f79323547ac53ca31efcf88d7df97ea4d5cc47a2","assets/scan-line-wdxk0H02.js":"58df5910084c3a5fed723d633eb0eddad79be3eab292e1b0e8a81fb98aae7358","assets/zoom-out-D4ynm2d8.js":"3379f36819645e2b48cc5e7a8025f82cb4755b0e39c484756c124fa53c2fb024","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"07a8e7dc30d16ae4831053c654192bb81d27847841062da086e02f341d55f7b1","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
