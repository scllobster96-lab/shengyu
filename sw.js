// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0bf790c37ac796'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DnnEwyRZ.js":"50f8054614c54f21eb053962b72137a356b56f03f535d8d41464e61520218049","assets/Catalog-4yLW1H-X.js":"ad18034d12ff889aa65b0a9c532f53479af25339c1cac970e9cc592e4054f98f","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DXCGGNKJ.js":"44dc12fb7cd97666c99703c7f7b30927c5fbe46a2473ed637dee9ffb655c0f8b","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CPbGId96.js":"1677a1e7b8194e749ee2147cee861aef7dfc7b0ffb7b983dc77e1c0e670e688c","assets/FindRecording-By2zus4E.js":"6b4d579c127d9bdeece324f7fe576f9e6d3cd9ce91c8936b02c07c157b1e2a7a","assets/Library-C5l4Vhv4.js":"eaa3a31048c48232ca31057fa253d6d296f9e63140a3f9bfa6ed8dc9cc8b2dbf","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B9T28HE_.js":"9f29670cc5fdc499236ec9e3cdf53bdcef82a6ea4a739e155c39acbebd4c7a04","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-01VwP3nx.js":"ae809bba7ff0f27d4750fc86a5a6790b39fae8d0876bc8f8ec7be56a4bf01b4a","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-BuUqi9OI.js":"a29de54594bbac43b6467ee7ab431cc32f7a88b805790011c26617a142083566","assets/ReadQueue-DmYln56b.js":"9ac0592e4eb3ab9c053ed97d83a28476c77391ffcc46e9e58efd165de89262c2","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-DWYZRr3m.js":"6618e841c43cabd94236554a392a8a9745d2d84aefd55dbd5075628e0dc8243b","assets/SelectRecording-C0PFvxcU.js":"84acb1c92a66120fce60474d9c52c10995dce40db0ceb37341f1dd5a6d72bc3a","assets/SheetStudy-BK2oGRvC.js":"f8f0021ac9fba331427ba52390f6d58074a24a229fd3291dc11a8c8e7ab2605d","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DqyFQR-e.js":"10b56cdc18adffa68beae00cc9eb13036cdbf1fee28de9c6639ca865328dd1d2","assets/arrow-up-B-1cgtWJ.js":"44b042355e6b7209ece80896c1a2909f99cc3780bd2b2c14990a14b1f55847fa","assets/audio-BhUDisyF.js":"09aa7284ef6acf95a1dee2f18e4e115c568afc0bd8ce44a711912d5841b21141","assets/audition-Dg3_5eAE.js":"83d4bb3c09ccfa0cb8771dd89761070ecaa308ecae97e74f1a12f51741a89afd","assets/backup-CKOTonx_.js":"33728a07755229fa4021073e10dbe2ddcb36763c5ee4a9f4213b33e093f57c6d","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-Zd2tH6a_.js":"18b1915a28f0061fcc43f6b5a6ed7d7cb7eb0579676f6e511e6d2654136aea12","assets/circle-check-CNdql82_.js":"36eb4d262f76b5e5ce1ce4ce24ef12b213da62727f3adc38ae7ab06650831ebe","assets/copy-kndh3gBm.js":"dbe79ec44c8e9223f7750e56789afb61794de2f885f1630acf39b724d85ffa79","assets/external-link-CjaLq_pS.js":"bf8b2645767808670c1443c10494a22090dc5a801531395335c8ca4158a91b0f","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-MWeJyfwP.js":"a780ff1f626bbc4d291c2fdee2decb30b81069dbfb74fdb2a0eb355604385c48","assets/finder-NXytKvvh.js":"e5c914fc0a2a6eccd524a163391526c971ffd34eb4139518bf62378b000942ae","assets/harmonyPlan-BZUqOmtW.js":"4cd79523ab5ba7a6d18011e47194e5ac2f1692cf0df0cc7701c12a14f55b6459","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-CnNR0URA.js":"701279743d41ebca6cb01b3affa34b54f656359c3d8afd822f52c370b97ce9b4","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-N74tiz_J.js":"6ee3cb8a3cd2401ee6b07359f92ae3779754cc503540aab6c5b68a11c807456e","assets/linkCandidates-CqI8b1ta.js":"e6db074dfc80cb81d33cc41e78892d40409eb3eeb3c0f6516dcd7f597113c5a3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-hzytxX2J.js":"93046d6694a1f80d7d4d9133c50fcad59fff07cae8cd5ab50a243a784af4d764","assets/pen-line-CpEQPYPD.js":"03b1eb2c4eb8b96ddf36e69d4359d2a3bfd4d7de6c2e12a3b8c6f31f4be42e0f","assets/printPage-CXraBb7i.js":"c6d75c27531b008b36c8f9c272a3f8ea9f4cb4c9ae532f8bbb51da527b947088","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CGR3Lwg-.js":"01ced3c06cfa57f2dcc82f610cb9f1350f0127ba00be6ea0bcbfa73bc6815b11","assets/repeat-2-CYUEjQK4.js":"3333110ae3afc45f4bfdab23fcdf554a0401ce8991dce935a6dd670b14936da9","assets/scan-line-D-Ctmk6n.js":"2caa5d1b3cc0c4243bc2074bbe87b82dff3c727592206589df21bb316759ce4f","assets/zoom-out-6_me7MIT.js":"1b6e54e0eb584d68b4c5e98604981f73df6bc6b040045406e0a6f9268a8f6d7a","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"195f266f4b5055433eafc76b177339a0c101b1e888aab0344c9ba549b7ee89ab","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
