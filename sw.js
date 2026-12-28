// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'bb6d8783abf3d3'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-z3uVYcpt.js":"91901f875de741833c40cf651d4e4b0b7894f6fa881099bf6071f4b43eb31eb8","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-prP-z65P.js":"09391da41a941cc1745a47cb32eb8fba592db341de0c63e33ff319c9ac13655f","assets/EarCards-Cp1LHQc0.js":"ea0a07e700f9b8e0be667ffd711fc818c46a8ff8cd23bf7aca2b872e8414ac8e","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BASD1IRI.js":"1e952c9df1c1004b317a2fff8d2e78a8b61969d47b217a1677f1c955d2c39c6d","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-13JePb9h.js":"ac3a90b37121167c2ae180a9cf25c4d3a48162b16d02c5f19fcfccdcc6977d8b","assets/Library-NX3MkjSH.js":"3f045ed9de3d77a1da0c4ef4fd83b80bb74df106e080049ddbf03060a7a1994f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-De4ZrZzV.js":"19e60c0f1618e99687e03f6aefc007b88fcf76cb2f05e1ea2bd91c908b72bf2a","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DYAI0vHj.js":"790b4c0f6e3b55deee565cf3d8ba2a42274e05aaffd0fc8065ce56855a500489","assets/ReadChecks-NCC6SX6-.js":"6468a216f20cf8fdc540ca382b2c879a2544097ef67fb7fe84979cf4603bf032","assets/ReadQueue-CFF3CAE8.js":"7fdeec73fcb43a3db499442c87e0467744a4bd75b150e90e3c90cc820e3bb723","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-CLE9ppvR.js":"3b28c82a6fb3748e6971e76cb4b0053ae9162e86e819986a158789705bcd0daa","assets/SelectRecording-BdVyevpn.js":"080f6e9201c184d73e94834af29e18997dbe6ea2d18a4ed96fa7bfd97aa31f34","assets/SheetStudy-DJvtxeXn.js":"2984736deb0ec74b93be61f608d5a6a312b7c2e0a3a1858947d2fbc95311c594","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CYHTAkp6.js":"28d5f207f2f2a8c2ef542edff849ed83412bdafab173d9934a8f7533cd1ad0ab","assets/arrow-up-Dk4ChXps.js":"59b144eeaafddb39f7ac837bd03bbfae0e79876ba4576cb506d594278b942ffc","assets/audio-B4yBJ6tW.js":"fc0c1f93f1d53f3799def6735a3af581d0be54aa64bcbf6d17b67ca13e1a015d","assets/audition-CbXMw0zz.js":"7f3319633aaa6d81203ce2776a1fd0dada855b2a915c4dcdbcd5a64f3bd4bf3a","assets/backup-DQS2EXWC.js":"874420f94986993bbde7a4b3ab6852f31bcd39b11d3a39b058b2f3c8224d0fe4","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DY-i2YFg.js":"c21b9c5592c7471bbdc17f3cdaf9eb3fafae6424326722470a672026ef5e0ed3","assets/circle-check-DCNb4ZWj.js":"08bcc9793c0f0d39ef7be2bfd01d4031d9c148cbb9475ead9580eb7a056e1569","assets/copy-kZC87Pp2.js":"a973eeb1aa367a4cd35ab20247b6c8cf388da1d5f2dddcd0599b9e0bcd248a31","assets/external-link-BfH3B5B_.js":"43ce594fb6b4e7cddc3e3464f889d198b15076f9e4b63cc8e3863cb9c0062112","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-B28EqT67.js":"39585497fd560c376c15946e156d68bb305666f73b4e9cd5a8d5081a017d4b17","assets/finder-_R6OUBzx.js":"8f611e5ac5fe77138be72bc04ece1bb18db4f2a7daaa18a06c0fbae2fed1ab0d","assets/index-ClEFi-kG.js":"3f24add5b64789085ec27df3ad446587e051ae338009eee2f08a1da8484159a2","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-DXVqEGLn.js":"519e73e1bc0187bf00816fcaea0972892e9463108c3fcc607dcedcc4a1258cd8","assets/linkCandidates-DCpwRBHq.js":"dfb4a719dde7277798705c38f54f883d4a2d96b73cb734530625cdc116f456f8","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-B0lBqVa0.js":"f800c04cc0f77c48e3be85450132ab9e47ea2782cc4218f236959d921da25d04","assets/pen-line-BIacJiSP.js":"37575211b00b9849be8a5efc0b42bc1ebf79fa20f6d01e9a553a57031bae805a","assets/printPage-DKtaaevd.js":"be97f96d1660e90900fe1d545b87c570fc070c0630671b514558b43f16b80bae","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CMmqsntV.js":"11f24c87dcf3aeb866a21dc2e3e320ce4fe29051182d383214f99e9cd7ca892b","assets/repeat-2-DEBxTEJW.js":"946b7b9a9832a97203cd40f586b85cc1734b4dee48bf6bbbda564c5cb92fa02e","assets/scan-line-DylJ9kqH.js":"55e2843d53d8463ca6f3a4b24944f4869b075235290e061bdc52c7e90f066ac5","assets/zoom-out-BB60VJq8.js":"c29dbc960ee96c14226f7849bbd7b39bec57c01f406a152d41987e4faea942ea","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"dc482b97fa8e75120ede2d060270d473cf50a0980958bfa8ada7873d9beb05a4","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
