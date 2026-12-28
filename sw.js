// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'587cc28f46ed41'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-zWuUND9A.js":"cfc4dfb5bcc729dbc82471a8682fe283d1ba901036e024dbecc928eac8290511","assets/Catalog-Cr3dJ-Fj.js":"880a448d124bc849b22daee9c7f95cb9d7c4ac582929af55affb141be433904b","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DT86YQeh.js":"0c805a9001d1a15cbd1bf49f8e67338f54d4c58013f03eb86894ae09c52eae73","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DCFmxWCS.js":"c13b9158ab0266f2cf25e9aa4a21556f4491b646c1bc5430ac87732f7d22cb85","assets/FindRecording-BMh7jitG.js":"9099bf80b4c53b338aabbf107363563973e4aba5a94fc031b775f6041ebfcfc9","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-on3q9w9l.js":"db71854ccb455de3fc7d4b2945d4ab283039bec5b19831bb12d1e4ce196b45e4","assets/Manager-CnO0hV6s.js":"3c38c50035a180f61c695de2fa683fd4332f9ef5a1a4db74091c72d27b48fa79","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CSZIwuul.js":"aa287a389c8add616dc20dfb2aa2b4b9d462bcb9becdc39f5b040188dd86918b","assets/ReadChecks-DuYu-_c-.js":"1ba66e0f7c94c59865ae9b7d455be934974cec4d61373e9e70e19d16b53894d5","assets/ReadQueue-l68bSfpk.js":"be96a0b2a47e70fdac2e2aeaf5849382874cbf19f38e08367c9e37578fe5d0a9","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-D_UaC9gt.js":"612f8aa28528ce03114641f2b6a89b41a634b73f48c37c81ddd8b30656aeade9","assets/SelectRecording-DxgnCYdj.js":"09ffb70670f247214d4be7baea5f1d8e48af70c8be7f312e6da550594a390cc3","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-OO1YTCMR.js":"e96ca27a327e2444c1fa18ad53e8b016e2f348ec9b3439b6442aeb8d7b61d3cd","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Db-_VO4h.js":"a092f0952a201324ef3d4629d02555aa9be8a8151f20031ed928c75e49e3e558","assets/arrow-up-Mw2-S1Xx.js":"176b09736995d2814463ccb79c5a22b50f76efb1e7f133b596dd7dd14d3bbd76","assets/audio-DIK_D54D.js":"3bfec6033403cba2b9a1933cd7132b3c839d1c922b746872b6a0066ece81fad3","assets/audition-5s7qqxin.js":"ad5e26370c09d3d1da51fad3f47b226beb052577e861fbed41e80dd1e97d4789","assets/backup-D5du1MiD.js":"6e44fb02da7100c3f477d6128ed8e7d9f69a9e6cd00e44a22ea09a68fa545548","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DPuxth_i.js":"6a388087858cc09024fb3f21106aa26e75a38c15740edbb7ccdffaa94cf2d05a","assets/circle-check-DYj1BPd8.js":"01dc086c5895f128dd7732bbe5d1f9b18f6d28bb715d252766cd61fdd1afa37b","assets/copy-DaDZxfHg.js":"bd64594af21f33211793c779ebabaa55291dc8b463ffd29bdd64451c2d41f981","assets/external-link-DwpuWioe.js":"7aefd383f4d505b229f1008c509d6f6a81c598334ee5db51a29e861174908afa","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-D27fi8r9.js":"75461888078657a522b29cd82579fe5f413f354cc84745fdc70b813af8905213","assets/finder-hR2JflLw.js":"7500dbb4117cc258ec41dad419913c2eee39e3aaa7b2b2293adb1745cdc80089","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-ZDOj6NsE.js":"c55c4398921c40975180920f822f5b8a31309dc7ba8de0f2e5edd5042dcdba74","assets/jsQR-Dib3dHZX.js":"f0e115c18cba45707818f5f7f97028506077cc25091e90935d25e4d3dc019861","assets/linkCandidates-6S_Qu2Nf.js":"2645522f3c6ca5b2bded24159fcb12448abf1c0efd028ff5c4183296e4fbc0a1","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Yb_3KgbY.js":"aec56e7935cb14c5e65a8ac8e0f594c426a3f3d99d1c9080488a36f3e24521c9","assets/pen-line-Cfkxgr8Q.js":"995d4b2bf71adadf2df8986e66f2c9fb34d6baacd3fd31ba8865379ce37ef11f","assets/printPage-BICI9TGx.js":"f15baaf265e7d8e0c59dcaa0cbb85c369a5721dc7e135025bc2acc36a746f0dc","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CGZmbWFg.js":"1e4542475bdb1cea79ea3eaac4439a363f641a2a5ab3787165e0be12b212281e","assets/repeat-2-C5YoKLkW.js":"3dadf4e8c29625adde1aab7c68ba5be2fd21c0f21ce1b65bb00ee49ec5a1610e","assets/scan-line-BtoOrqPo.js":"272db3e8992f98eb013cfb7d1acfdd3865bd5014bdf47a0c8541839fd893f520","assets/zoom-out-CYHlZ8ec.js":"0adb1d74337fbb57395fd179afed0d3a6c2c7c66a45c7b737f125571d0da2759","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d5eae4571816a705a661fd4ff00ff4b96c81f0d83fa03b9f0d04b0ef3bf53ab6","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
