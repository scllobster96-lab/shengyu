// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'6cbaba51d07c05'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CEqwJEdk.js":"88091a4d682aefcb4f1f08d2cdeb26d390f9a931e7e47470b389a8d77d943041","assets/Catalog-DKvWVIXB.js":"0b1a25f170035ee470d4757f7914528a432986a00752c7354fd0beafe051c204","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-B71WYAmN.js":"d92cd59efdb0c13a3c4233dd84e984044cf0a95968b3f406b6475724c98da1af","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-D9zOsGt2.js":"98a9a86f078691362da48a867a74642f67cd9fb90f7b316d091cb518aaaa066e","assets/FindRecording-CoOhlWnq.js":"6a84cd17f45853f2b38f938e9ddf9e4dbcdc6508465c1efacd57489395f83e95","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-SWc2dTqq.js":"e3f4641d3693a2fda7ae048d417e4a35e6fec154b59e6d23c0e4f9bc76f8e213","assets/Manager-92GB9Lm3.js":"8eab990556b9c65698aa568eb4316e3a86c88dbfab54920bf5ae7892b041f3b9","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DpOEQPBk.js":"a48fa991c732886b33c81d184bc12ec91dcbce53ae1361ff15d11a5815b4493e","assets/ReadChecks-Dd7HABsz.js":"f81a2531b2831f3074c48692c616510eb686e176b37408808ea97b4faa6b773f","assets/ReadQueue-lvUcP1N1.js":"ddd1cdabc42e1670b7ae63fa01d7e7b5425151e45ba04bbb412c7b2d4d109b44","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-CaHVw0pG.js":"6f56482a7c3b6394268d47e4d184ac18f2f81b4b5fa9c976e2e7a056063fcc3b","assets/SelectRecording-Bt0xF8Kr.js":"80202cee95662d17ef15bd239b82a26b69bacbfba15042adfaf78290c58060a5","assets/SheetStudy-Cd8Odbi9.js":"02eae153e8922986503ee96e0b9e6c178b18d9d55cfdc5ac97963f25976a8530","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage--sUBx4Z_.js":"350393115b0aa702cf4082f9bba2d5d269359520d188cf86fa0f1527e97e5895","assets/arrow-up-Dw_CiZiJ.js":"73640eb423a9966c746e842acfa9661e03d3255388523eaa8077c47d64407467","assets/audio-9XVlFqoD.js":"6a695985eefb254f96da5e40646330d13ff68f1fcace651e8594d9bd4cc8044b","assets/audition-DVtJFnkt.js":"d14e644fbc2c6b69802e20269770119e80645cbd08d0f25ba61f4839267c881f","assets/backup-DfpErjdn.js":"b6b26d5db1d9dea3160bc948c3042b5e2623239fa352bb5cbd4b4a19e7cb548d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-6mTPxvKm.js":"3732476c41e78aba2202ba1b286bf48dc153c7b4326bae83c863dd3b3b25b714","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-C0TgovMX.js":"43d4a4ddd015a0ff31d8dc3039e770d20ec554eac81047b84fbf8accb0e10669","assets/copy-gUEfL2fw.js":"f1dd97a7353b3b803b9a812d16b2a4f2503258fa76a7be6b1cbcfd21bd0e438a","assets/external-link-CUJQFQPz.js":"c52fedd87b25dc8514647d56845155d77130eb4b6e3fce4ae8b994e686cf96f6","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-5zWHPJR0.js":"4382bf6938f06c7ece477439f965778a560ff110e6ada705e9f65fb600ab4997","assets/finder-Oru_UAAO.js":"83d32f96218d1894706f50d378b3d5ec5a23d70214ab4abdf65bd069c948e1bb","assets/index-CNngb3Hm.js":"baf3fe4298afd84d248f61a28de66febabf8628ae5a9796df994de6b9881baac","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-DjkFpV1Q.js":"cea886b8bf51c6113f70840d4353672155ebf955e2433b50b2f6089fb5dd99ac","assets/linkCandidates-BD7JIAXu.js":"f257bffa5424c38a752bd164aa0259778c121ca195b8ce256e88a1d7d6bf661c","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C2lCUIjo.js":"0cf0443cd576eb1e2ee24fc8e3c3e24bf3017767bf2cffff6246218ed31b88fa","assets/pen-line-D1T9eAng.js":"34247f40dcee5f9d07b76dab6cc78d63cde9cc0c44ff6588919f68cf99cf510b","assets/printPage-CbadCXmf.js":"cbcc0fded6929985ec02e73ec54cb1cce7e8afd33a79ac9d47bd9344ff116169","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DE9hSNLS.js":"fc26f4ccc3996dba3251bd6103bc839f474c4a51cf84c610b84e728c5460ef5f","assets/repeat-2-mPNUloxe.js":"634a31c7c7ca761216efecea18e1d99938cbb3ad7e45b8dbbdfda1c52eafec83","assets/scan-line-DPLCSFXu.js":"61e0c2e746624a1f91c37e1db99f3b4467369606167a2fe7732d92ca91d074f1","assets/zoom-out-B0iqCfST.js":"915c58d9ab5e51b92a661d7cca197a1f8d434738c58a1feef4cedc8fc604de35","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"753954c0dd49e1e5e004cbab82d214faf75a78a955b28523ea2e4d044c7a935b","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
