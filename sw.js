// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'98861964d38ba6'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BaD6EpXI.js":"b53a40fa3c62f494d0e8ffc738370906596b421c5d32e70b4c307d8973f6c92c","assets/Catalog-BysDiIR7.js":"a65209bf3318077f05c1938975f7db5ef7ae9f91fa2abd000c31532997da3150","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-BagHn0xk.js":"25f54eac41456063170c16fde6c524b6c63995693b42f3e595ffd9995b00ce70","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-CVPgqhPS.js":"0b112d9fe48659c28fc27b560bb3fc0db218f11e5f4a006c652f88ae8ed394cb","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/FindRecording-DYh5BqV4.js":"252288fc664d1f3f554326bc4885c5c7c0f7a7e13fe1aea421a740227b5bff44","assets/FindRecording-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/Library-DayeVp_L.js":"87c742fb0b7d2f3d1eea1959396209d8e3bcf56e27ed03ca2ae03b19a4ec2eb2","assets/ReadQueue-Dl88PXV1.js":"1ac81bb1ff402f5d773be3b9c664f461a8eeb56ccc7498ebeec7ab73dc152875","assets/Room-DWVYYuHg.js":"2809f7770b04e8433eccdb976863c2bbbf9997ed7113af0082f931fa9ff21b3e","assets/SheetStudy-CBSp-4JN.js":"2d24268709c8e7c999c0a346b2c9a8c47047bf27ba5160a7364245b246de0369","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-DG3W2wuo.js":"bdad56c19e81ffbd575128862fa3cf953d6f7a884b15079d253a81c32e5e2315","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-DmCrjgZg.js":"54810c3c8832f95ea1046ac3684b4201068a9a7eadbe35a8ffdeaf8100cba0df","assets/Storage-CA84PC0l.js":"eca2bc7d50965d7aa460edd8118594025c60bf2516ae599506af6d3ec8618604","assets/WorkChoices-DSXpkVhk.js":"eb2c716d42264c65b65e0afb0f67dd91db195cfdbbb8ca5e8008263b91b629c1","assets/audition-CEwzE95i.js":"0b6c12d6053a345c44e2bbdc2f228f9014aa5c1790d7154f4061a7aa1d7d4397","assets/backup-DbBSv706.js":"85ba90743c7e9e511187ce0ac1c436b5a4450e6e6de067b2283d061d67fd1570","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-CO8YIRjh.js":"7a91cfa435474b0b4f7066b8788a5110d5a8eed921e17304c82cc2b525a20ea1","assets/guitar-BmipcWHX.js":"de95328f8760e7df5dda784d8439f99ae3885f157e2bba4f3bc2f5f212053921","assets/guitar-DlvIFmaW.js":"e2f665edd76b766bf445ad4bf107de9cd1e4c99eb7f3a6c07e4965f688e203d7","assets/guitar-HZ8uJnJO.css":"422bece97781d9c9bb5704cc95c6f762b0aed2aa088a5e32b540f1e18d2b142a","assets/index-CrtbumKo.js":"b880e4d6ce59e02fb7634df14164f99d0bb927bdd59ef16c0cbdcd058c6b7f2e","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/intake-CG0SMd4f.js":"d322469fad6082667114d80d0719d07beb08b8fa5bb20be0ed2d05b6f7513a6a","assets/jsQR-fllcEyJD.js":"64f3cad76f59ccc6b8c3752e275905614f20d0c3417a091b67fae6a1d6cc242e","assets/library-CuLx4sH9.js":"5aa12b8169d2bbc2510e5a5a5d4693928f5a4cb9310f6888fdfd71b04d088ae9","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D-L4ZwoX.js":"c3eb127f61ba2fb4bd4eb1ac8a199efa898091abd1ddd097f9ee8fa4522deb8e","assets/printPage-CJYenad0.js":"7a6f547530fcebddb36390cfa0a55fb8d58669940464f255212c62e57a624efc","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-C-ikSljm.js":"0c70c437598470f549ff60dd185ce2dcd3a8089b8153a5914f87d07956a1f964","assets/repeat-2-fziOcYQ8.js":"99b22683ded18790592cefb85d97c510adef671114730fc206a1f713f95182b0","assets/star-Cbjtsq5l.js":"af0c2f9e729beb7df03a54eb324a136d4f6b8b0158f07a1d9299bf2acb977e93","assets/zoom-out-Kk3MV7hX.js":"209971f41990409817a35d3ba3130b2f0879d258b86d99c087d9073de23855b9","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"7b52b4d69051960637c7bbc6583dd0d6387bc7ae2e3ff6219ca05e02f6ee9c95","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
