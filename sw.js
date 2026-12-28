// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'e875be62f1aeb6'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-QoWCvmdi.js":"166dbf7e1420ab7b2f4f3c7e38ae73986e49f145f41f5ab7b6991cd7566948b5","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CXeg77Wd.js":"99a41efba9ca07d86c0ec5302ab0d8b8e073f9bc313663146a62dc928f20e6a0","assets/EarCards-BOexrbex.js":"70e2465ecdd3be81200152a931b9cf5dbf4ad6560108196f06ab2eb870493e86","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-NBrhTUzN.js":"d6ac9f327dc5c14ecef473f508e629094ca363ed2cfd647a17d40b0ecb6df4ea","assets/FindRecording-AyMH5CvW.js":"82319e761e752c1cf062be9e3d68d9f51b49393c59aa737483e0817f05573276","assets/Library-BV9Eceke.js":"b84af0a06337b82224d43583b18cdd0e1a54ee062e858c6169bf8ad1393ae6e8","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-1epFvzHr.js":"d19d9cbfa7d33d44b0ab4ff3ff5c903f330942f5da0422066b0a64e4732045c8","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CH_174Sf.js":"0cf19106c6011df248f6705bf1e6f464efe8d0b7031cc542ba0d3d085c7645d6","assets/ReadChecks-BnVFU6tc.js":"1cfc30eeab8edde0e4677cbeb59466d80e211c9cf9904286b009322246f05ea8","assets/ReadQueue-DLvJHElP.js":"bc7f02f8c15b8cdd23909f70bbc395796465b35259b7ec91366fa56c60ccfe7b","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-CeqTLlic.js":"c17b0aa4fdc8b678ffe857b8f09eddd94a61984f541dd190f0b41485fbae8607","assets/SelectRecording-BPLksrzs.js":"ebe67bb8bf910e467b6ac16c29cd72eec8bfd57bbc80466c9fae296fb88d0726","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DwsA8Ze8.js":"2c62d45365d347c1f6f0b5db07fbf285aa2eccf264d5ab3da432ad13b47d34a9","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C4kdp8ks.js":"be1e59b424cdbf96b147796a2905ae3589084b746d155e0f16fef57f3cd46656","assets/arrow-up-B2joVELa.js":"324df58f2ee8e3b49de4ce292a1de8952a897d16abc39619dc39c2a0cc889d1f","assets/audio-CkHWMu8X.js":"b623ada58df4973154088879dffd2c16a5012058cb72978cd1599d3c172f0295","assets/audition-BP6h7qAU.js":"f3bf487f7f06eb23948fe1ae3096feb33edb308656cf2387f66b34ce89999825","assets/backup-CLbj2bq7.js":"c1ffe3236a3f9b7a3f34449cd5ed96b17eb5cee7d6ab5b97c0b8e875d7fea012","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CWwUgFXx.js":"755c3af5208a6dfcf4209b9b46bded11d167b47d8ed2574e8512af450d5b44a3","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-CwA5ggKd.js":"6b26ce0af6178a4e5e11bd3dfe83cd4fac08389c35497a14d155bdd8c73a19b2","assets/copy-DQRI8rw0.js":"13822603524bea4e8e27de34d782821cca757bfed338bbbb12c8834cfddd7604","assets/external-link-8cqWZLXF.js":"391d102e0dc5734e3dcdfa4f6eae3307ecc868bb69841a957a2a693b23f2fffe","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-B5lHHxj9.js":"746ccbfa8beb69491f5e7f1dba59f1143bc0510507f7f51e27a2443557870954","assets/finder-GM8IK49G.js":"ecd47299217a93c29466c1bced3acb8a3989b61c88d9d16d4b01fad54991b244","assets/index-Bt7KFaUW.js":"1cea36ab392d03844eb7d790a297d3e9d06c7f7d85abc665de307d13a90375fe","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-BWacJ9sY.js":"f6173146b205d417ac34ac8cf5020fc029e9b2ca3d884d93962d682cbe93ab32","assets/linkCandidates-BAad_tSX.js":"6009852e797d92f4fd2875d022fe8ea39a8980611922d726d9c1714657635117","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-B5YL3e9-.js":"eedec00c31f0018a63dc044710f9123cb63d279c9337e23e659438ad8282f0c5","assets/pen-line-BuTjVjBc.js":"db784340ce3362a96957abdd2bde2fb3b2ae5080b21b37b4bb9b79d7d06628da","assets/printPage-BuhWIrKV.js":"b91a8babbacb66830cfebae27e220bffa53ec41e7b8d3f278725e30e2e5ad367","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BhlpUxoX.js":"a58dfc5f3e635a6c5a24e6fe72ee32c185c10d971ed69c17cafbfeb2ad0fadbb","assets/repeat-2-CEEmyc0S.js":"22f977ba6e641365a32175612c8ebafd95c1252395df8dce5c2377b095c73aa7","assets/scan-line-AchuTRC7.js":"20b88cb8682cbe7cd325994ea0af4246530079b31b889ba7cc785d2ec1d2aef3","assets/zoom-out-BKw_0V_z.js":"ea88cfeedce715ef700c9d67b86c7c0278ed7939238c63a7932f2ff1b2a97ce4","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"7673d8d4231711de791c5643666799326f69e5106b0f06bfd97f452d6696c0ea","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
