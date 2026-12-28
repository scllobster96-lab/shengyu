// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'003264ec37de0c'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BJC6A2tt.js":"e3e78f7dbb1e30b573d88916f4d68ce8e8fe515628d712ea817046636e80c522","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-Db0WtWs1.js":"3ac2934dcc658f949b8d82cc115d0bda1b5282ea5545e930c7e67ccea68fefce","assets/EarCards-Cfs3gwNs.js":"bae2399752a0e67c5219129ff2f2f84dbf52f7b4d7a27787d32e62e5427c3c9d","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-xuBZlU9t.js":"af65fefbb890eb6867644912a228c33a112ad341e30a96f4ec4a00614fa310ea","assets/FindRecording-C5rNRbeY.js":"cef35218b20cef189d0bb9634e65de8e7d64f94ec9bd5fba6cab5bca596bf0c0","assets/Library-CEYYI7vt.js":"219f002fd4df3b15be31834445c3fceb3e3607d7edb323bcc4f0f549375567b3","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-BmQ_Uth2.js":"ff995d828ea5c28255188d3183e07539b5c4e1b40ba967486eb2bb968d1bb95d","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-krjOCcjv.js":"3728411b10c12cde2616ce39a3237b46ca1146550d3345c9fbc82faa35f2b629","assets/ReadChecks-_gcWhkyo.js":"eb9d97b3ef7b95cf0659c73ba55cf8cd4643518122364ddf9e8f96631e274543","assets/ReadQueue-C0vyiyws.js":"5311cf13458e420ef3d5d36c0096ecb60508fc0d2f3ab93cb827c2f8c3022586","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-CC7oU0sF.js":"14b899665b162f1b64ca275cd414eb1868d654932afad6e8cb9b9ad81d93dd27","assets/SelectRecording-n9a7Q6a1.js":"1397c32c6c9684fdf59d1f13a1f23589238447e488896a501a9819c1cd9cca11","assets/SheetStudy-Cm-QAb9k.js":"ab9acd2747aa309d2591bf7abd65402c2a1ac8b1fe68be83167fa45937a075f5","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-U53D759f.js":"5f62191510d1ad46e715a28c37114f0758102eedec07915f65459312cd4a4f73","assets/arrow-up-4DteeizS.js":"a49882e29c54628e2481fb06fac14d4a10209b8a94bb8f36d5bb5ff3992e67e2","assets/audio-DeLpQ7cp.js":"945fa1e447abfb84024dc72898b70e791f05eb6cc9d06bfec4437a21cceb7d62","assets/audition-is4YzLqb.js":"f80848430a21c65f8ea1b55246afbea4a1a756cecafc1b1be89bad417ac48608","assets/backup-Bm4kyAbO.js":"5466246747596d77beaae2439ec17fdcfb459fa200919bd984aa0706ea16f15d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CGEOA_rv.js":"370161c0531e1e18af6fa0ff73f1c5aa1ec175f36f69ace44e41a944fe9a63ed","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-8YDxYouu.js":"dfa07441b83d711eb82e4f4f553dd996c3f3b35ad3790f872b67d43832d3573f","assets/copy-B_M7qaXo.js":"6bbbf1fb35965dc35c631024c0c6790178580477fdaa99e7758faca640709db4","assets/external-link-CA9GloDM.js":"f7c4398e0fb6610bb955aa7271be513a2ff288b85ba12d4d13c738c3783da2ae","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BZc1u57G.js":"64204a5c178492683a8566d5f053768e680e66d234087d7a86366189b1c02f77","assets/finder-CHYb810K.js":"49eba135d52849b4da7d01cf6cdfbedb71266c2a8badc0004aedad5881cb8940","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-onYSIwtR.js":"1ebe6d868b896b86c3c5a4280a1d12be6b4bab08273cf493caf00efd12246499","assets/jsQR-B-X8h6C5.js":"4ae0deaaa21200585231a7f8ed2699f94debf1a7aba456ff3b3dee2938659b72","assets/linkCandidates-RjthKa0m.js":"fcd6795f892e31bde89249ed69b1228096a5b5421fcd3c7112cd2b89c1eb3ce3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Bq-pWfCV.js":"6eca4ae0069a148bfcd4c8723a3772d2b6749bafba064a06a6206c79ae2153e9","assets/pen-line-DfHi_Ksy.js":"afc4802f0db01a94403eeb5203399ca42a697f6c0d9b7413098caea3baff0d2c","assets/printPage-D_RjU4Iw.js":"bcaf8951e79bc18a6adf8a75894e1112eeb3cba82392e844be76d71ca4021aaf","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CwPp34z7.js":"8cfd01edbd4fa37aa804c749c24ff3b32afe852d241b5519021a1d7fe904ad86","assets/repeat-2-3_rHBXcl.js":"d50bf68f74700449767ba3adf006cc40ab0ca04835c03f35210e32f4759aa461","assets/scan-line-DOYbhK_K.js":"fba58c55fdb1dc795e645937db92bc8e2f9943d8c346c58e578710ac8ff2a96b","assets/zoom-out-CMhoKQ7x.js":"423187e3b3c043d71a68043daa1a77d54ead8fb829dd3ddb2e8634118ddf5213","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"fc85969953db96db6badcfe2e66902b7bd87b14e3c1f505a7e1f593f660b544c","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
