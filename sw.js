// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'c5eb7b11c984aa'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D6clNT_j.js":"ae8dcf047eba98d36bfbb08b8475ed136ab230f25256fcf9af14d1174b832525","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-dhUgjRRl.js":"0f9af38cca290e4499cd1cc548424af7e2147c31561a60f91b67074b7e8e9a16","assets/EarCards-D99Yv7-P.js":"c391e2060225c8e0a08400100f2136e61afcb5456881fb3dc409bc7b0e768d48","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-C2o1N39K.js":"79ddca35612094757cdd4070a5bbbc2009d6babaa68e4a671d37b671ea804e92","assets/Edit-CJYTPpM2.css":"2b3436943e5cd173274adaf1f1912c2ef641efcee0163b1c9a3e38a0b2a30020","assets/FindRecording-CxBBQPYF.js":"973f547b8c20245f8bce6697845e7fe4deaaa950792b81c8117e1b34bbcab457","assets/Library-dTuW2DxH.js":"4aa36320ac832a47494a6faf0d45def49b433024217ab070878409590c7614b5","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadChecks-DulF0HLi.js":"588b1e3cac66b691c92f802febf75c2616b8a56527d7c18c96f060f0ad4d552b","assets/ReadQueue-B8w8fBS1.js":"de7c238c7f83921f8cec9aa3be4a57961df95125004a9fd3845c854722a16306","assets/Room-Bd22wh-p.js":"27070bddec43b7f5bede1dab6032728db796ae85f2a3b04337d57db02e23f8ed","assets/SelectRecording-DYKGwrAs.js":"b2664fa751a7093171883a28680fe51527c403c1fd3a659c56e817cc918dbb74","assets/SheetStudy-BOPtIj4v.js":"44b3b25b3acb5181e7b2fcdc8991c48c79e855d32491d3c51a35cfbb67e165dc","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-D7XpDthM.js":"90c759a8f21829c7202ee97c29729853fc825cb36eaadf3ef6a85cb4710eddaa","assets/Storage-Cqjhe_pE.js":"14d4f6a68eab9be4091e6c60d10a648c3e1a885c317f9212137d403a832865e6","assets/audition-oZ22oWu0.js":"811157f2186dc4e434ed899ca117524358b7f10fe23a997b732439690f681c36","assets/backup-CTnK3t0S.js":"1894759d3913fc2ee694e715218393f03922e879eb76e9cfa54fb33320556073","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-CThm-9Fv.js":"cd7f11c5ab999be3a9d2d5b054c007197730e060279f9417a964c8bda6464071","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/index-CavvH-c0.css":"2519e60f1363499bdba090f8e8432f4e6b7e429d34ad2f1b999689389dfe1cfa","assets/index-CkTesE84.js":"b1ec04d20dd512d50580631e1671341ddb5a466f4fd4da00da76d5e4385f0967","assets/jsQR-BrfoZ_6c.js":"ccd32a20aa900e82882173341ccea28228ffa64e9e4e75f438b376b44736cf3d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-mBKmM8q3.js":"8d6785b0e07446fc30f6667135fe32f00b8b69b065991b6f52d6c77d4b44d5f8","assets/printPage-COhJm0-O.js":"74a20c1c8cf40cc722a347d15da110b1631ef4b2f358c52a250cf9440c681ed6","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-iO2c6oFK.js":"f58268a9a744c17779fdeff9d3da1b6dd73f0d5cff8731398678dcc5f6364a90","assets/redo-2-Dlt1pz6J.js":"8f8af85355de0bb0dc10076543d8764aa8dfd2693498a210128d9c20ae632bca","assets/repeat-2-CBIpU_Pu.js":"726a8843baee2ebbe8d9d911e790cd4b8f636d25e83a26beb194aa7066baf799","assets/zoom-out-KWHZ9luj.js":"3e012ee0dfe83c1cbd997edb94f3d9f303896bf1342bd4d577b8361db0c2217b","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"9d202a288fed983db838201154346d444cac6df7010ec111ac8b8dbf1d15daa5","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
