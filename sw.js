// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'dc9141ea39645e'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BFeu5Kk_.js":"cca05e8d339f2a7b313de842007a1469e98852540bb70288c32d4c980a837a1b","assets/Catalog-D-DaUU2g.js":"d5a97cc3b7f0b58ff9759fb1ac0055202c292d30828dd35d86bea7092ef0e6ce","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Bg2l8W4a.js":"813465886978c4c15a9c06b8f6f83c8743079868ac7e1081f15242459e0fd008","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CiePUSxP.js":"e4b56f840a4443e4336ece2f0f9270245bd658c701d816b31809639fd4532e95","assets/FindRecording-CDObm74a.js":"5b82f0b845cbe3380f6ade4bfae6a4836ec17e3d03171c46272aebdd41ec5372","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-bTWQmAb-.js":"646303e7d8669a15c55491db42ee8695f98dfdf4c606c8670ade7651c8e311df","assets/Library-DpqlfcO9.js":"1958454e082e7a6116767ebd04b07a17ba7d5f0994eb6ff706cbc43e31dc3d06","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-28x06Z-J.js":"3754f60b0b769728426005950a6829467cc9e25b46107be185bb77133910b522","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DrZy2Pza.js":"3b6a4903522d6a140122edf426d1fa2d88c2825bda9f7286cb135568ce6f87da","assets/ReadChecks-Dh5SIso7.js":"e0133fa280da14589a0d265bd35bef03f3b019e516a1258e70aa5df8e4b977cf","assets/ReadQueue-CdqWFzBZ.js":"f9bf405bf191d23ce451597883ffb78c862832c242b0f631006d932113ec4839","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Room-CwfnUfCB.js":"98e91d4525ddbdbdacdd485b350a4d1238e75b7853d11a0e466794c4b7aabb19","assets/Sample-BlXZ1GLw.js":"a603882aafd671ce428514bfbf9c41ba398e067793e92cf6926da443f33268b6","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-doEOTgp0.js":"e722db5acb4bf98f722d0d98aebf7dcc90ea97d3f475bcbb09e133c3d8eb410a","assets/SheetStudy-CVb4ROZq.js":"b4907b99d1df73df684cae9283ab110740217dfd39b29b06bb020d4640c46d36","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-exqSn7wi.js":"8c98ea02c820b356463b8974630cc0a4706c75219d32ba5df2f9cb4c965cfc8f","assets/arrow-up-C8FbrH4U.js":"820716586ca7ed453bb6b232062c7f33944aa186e7af0df8c3ce1a4e006ef477","assets/audio-BPiq77WC.js":"2901ae1f1e64049ce45a9d33d79fafac42ff463cd777de88c431b433f3c3efc8","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Q3WQHphF.js":"52c5d4d35f536602ce97ff91d7958d3c9b535fbbbb2ef7611a6ce5c93dccdaf2","assets/backup-C3FE4ZFV.js":"e3ff8f2b2dc268d62cbc6a9e6d4fee59227e59042df0ff6a9d0554c9b8b37ac2","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CMIbk6aX.js":"7c46adba900d66787c52d2a36dfdb9f9a54b4d2aa04727ae731ccdf18a52bf88","assets/circle-check-D4Id_FiY.js":"f5164de23870a9628e0e885797db1df09d334c4ef9ef66deb3ca0cfd9e06a40b","assets/copy-CxdKUZ8K.js":"dc13ea7c04d29a135cd01b291d8d015b387f52f4bb5b305368e8513028124a8e","assets/external-link-BfYtms8q.js":"9897b351bbdb9b5d5e79438cbcaa39ec83efe76b250531c532db9d55ecd1c793","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BoKyATe7.js":"087cebedb3cea84c6e0024cd377f991df24a87fc0a8e9a040d45efe0e0c14912","assets/finder-Dax9Jkh_.js":"d3c57201448d1745f7774a62e3955856d1d176f8144ca4a3d746f6d72e3c2744","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-DgyRq9pQ.js":"f6ccc710d38c4e9c1e4478bc005463d77f7f3da4df0d56d3fb4a0f2d3e542ca4","assets/index-Bsalm0iS.js":"99a35bedb9cf6cb04743461cd2044ce2b2037374deee8c44e58de1bec667f3cb","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-DKb6dYRf.js":"9ec7113c3a1bc3bd0b1d23a5365d091c3d32ea79c83028f43e62db644c23e152","assets/linkCandidates-B-ODo8cB.js":"121a6ea7e5835862b4d1f743162294024c25431918496c98a802b0b2f14fee39","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CuZ3yEzw.js":"f8c1664de821d80d082143816b214df54584a402cd51fa891c36eb474ec43994","assets/pairing-Cev1VL28.js":"28f23a0177a0d978c02a3e4e3e3bfcd9056db726cb91a98c5080a741c551fcdd","assets/pen-line-BBeqLlVt.js":"ed11d65148982ba5b87af17cbf5902f3f9e38d5b4d2b4b96a1d1ce591b90e4b6","assets/portable-BvdgJiUG.js":"605b09cd1cecd485a92a9341e4afc45086995f4076cc0d20049018c7eb93ebdc","assets/printPage-BJvNedPQ.js":"31ecf268c2bb3e32af0b3801044c85c41b7892871319224c2bcc11efc56797db","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-CBU9YljH.js":"b0bfd92ad0c38ace9b69a81892634ce0d9b720173658ad67ae3c0e0d1098b769","assets/redo-2-BqSg2iyY.js":"8ae493bc5baf982c91d9f395b2adf2801401160d69c69c4603bfb141fbff3b67","assets/repeat-2-Cah07ngt.js":"acfb3c4b0ef533f2e94966edb618457200eb66bcce1d3f8d0407656613778a9a","assets/scan-line-jj6T_VjW.js":"9ed74f34c07a754d589c6a5a87e841bdc13ac12f3c5de2803af4b5cc6f2364be","assets/submissions-fNhhDbui.js":"7938257b53147e2ddc8b697879fb4c6cb9b27e7f807c8379a2f46ce857333ba1","assets/zoom-out-DGNhI0a6.js":"53c5382c4a830aa252e04fbe07896e5764a0159fc2ba12fcc4017fa553dcc0ee","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"ef6afde9e4b4c89185f04d6b90d2c39a302f0c2489f58f68d68d64fe2a01a4c5","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
