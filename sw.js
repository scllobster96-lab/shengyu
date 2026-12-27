// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b934e3f879729a'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cy6S02GM.js":"45dfc0480b318e52ca6e304c15636a96362e568fc5d69de0bccb7fd0a76cf6c5","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-DwUMuXHd.js":"81eadee84374055545c1fa44016ccd75ccc6c3c40c025e6869f3ead7f8ee5d5f","assets/EarCards-DjXTJk-f.js":"7b6953428fddab1610b603ff2bc00235caf8de9a6d5dbdea3400894e98186f29","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Bzbm4Wgj.js":"d77536c2be99ff2bd2668e0698f1644969dfaebf1f49e48d22fa57206c3812f5","assets/Edit-DJbD6_wq.css":"41539a87ed4c846431b8a4ac098cd2d2a9683ece12f77ea47dd19985307c9168","assets/FindRecording-JI9AF5TT.js":"53c460ac7e563a0d6db72c11019d6f6d6ed2d24012009a98086c1d622c85ff5d","assets/Library-BOnOc_KS.js":"7f40ca5b4b299f394b39f6dd46b8b4f30cd96421405d48eb6e13da0a297ce98c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Bb9nYZP-.js":"989b222961ee0e3d8a7a82f5a43dc3cdd0d524ce0c6617d1cd4abd4bcad4ae74","assets/ReadQueue-D2TsA9FG.js":"ba74bbdb01e7c518c0e9fb80eb71e474ffc6a6a800be29934a4e1fdb64843041","assets/Room-BcWsp5_y.js":"29d0771d07e375fe96532bf93509721c82add7205d125a8a8ef5b9d3b76a056a","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-83ZvykwA.js":"fce5e03cde3253aeb477f5dfeafa5a2b7fa3636dc92f17774a56d451253992a8","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-ZISpN4m5.js":"f4e7554fc5fff5aa5191636bf656655f3bf4571d236218936a1fca007e9be9a2","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CKCLhPtl.js":"58e46a270f229bcc69cba5d7ab048e11ef45d041253ea0c097eb6d5e151477c0","assets/arrow-up-BX8kOYxS.js":"dde026213a89c14f333576f9cfd310c00f205ee6602915f491555e43ef1466eb","assets/audition-BWEf8DS7.js":"e0d39c3cf785d934228ae565d13bf5a75f838aa31bfc19b25920d9f9cc05084a","assets/backup-COROWN6z.js":"3b30d72da1f451635384aee537a253ab5820efd1b921d07483a42dfc012baff6","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-C7wb5s2f.js":"1c3681e96c0b1f536d3f0bc9711ba5178723bd8be98bae54e941ad0c85932217","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-DeJDIN4O.js":"9e944aa6d97ca3e29e88e6754a748ef6d6e6d7bac2d12f50c824e4e5797a5d0c","assets/external-link-uXiVnqku.js":"bf7335c6cac45b25338fe969892524879802bd71f025bdbb8887b424bba46487","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-Bf8hUcld.js":"2d35ab2f503056b4232f22eedcd0a6658ce4aca2dd5100b173f39f015f607a81","assets/finder-cNpY3aoa.js":"07808b3ad2bdb32000960541cfcbc88655dde51ec1b1641135af6edaa2cca7be","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-o-e8gmGp.js":"ff124c91c8e7cb136984ed25b9ccfa5b95cb2ee0580a21289a2f4a7d6855a0de","assets/jsQR-MrFhY_H0.js":"3b7a577a65adb3dde3bdd6dccc0ae365ea92bd47a8d39a407545c10c825846cf","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-pnTiYnNh.js":"54aca5f7c3bcbbd886e65f1d5086298aec72156471437ee9cd7042eb79f275a3","assets/printPage-DJJeJ1ho.js":"90688b5e9fe575156f57d0f7e4a0f9c6676ae3052725e18085c338ed13947633","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-DJA0y9SO.js":"e8ead3e429d94cca64a7114c39960b022f1241ba4103ddd54cf1b9df9b32aef5","assets/redo-2-DPqzNCKA.js":"1d9003a6157b0537e7ac6c97e15398cdcd6be62b89d6263b7882bfd39ae044c3","assets/repeat-2-Zt4hNGlR.js":"a4ad91385e0f78952e7de77020f780f20585589f25288e0e3b097436595135eb","assets/zoom-out-BqzLSZ_g.js":"8303281f925ed31b311cdf20f19301144102e5d54b5aa3995c1fbfa8ea381adf","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"04945d192cebf52d436f2d07d44c19e3f845304a89fd534ad403971748d19253","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
