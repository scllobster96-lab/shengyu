// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'efe06d39ec748f'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CgYaVRaU.js":"40267e45e4de675678b52b8d8f57d1a2f4832b88e4b3d83a53505c3fb1c542fa","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-PR9975Lc.js":"9ffaa3f76c5b1d40848492fced305538b87878ce095a1a5b9b4007d129ddf117","assets/EarCards-CPU8tauE.js":"4642f72e875a832e2c476e0d3dc3282546ad43d0bf922e60a629833cd3586dd6","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BqxPHd2C.js":"d9889f8b67cd7a1a2222aef80051eb553e9752088a7941e6f5aef0f4b5cf696d","assets/FindRecording-Di5Qdp-i.js":"27d595b79502a6c13804af5660aa95db6dd1afbdd97c2a97fd7838bbefac91f4","assets/Library-84ijko0V.js":"2dde070a78667a662cf8e81afd0826db1357b7f57376a54dad812f12db1aa678","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-CQIMSl_G.js":"104d9d302648398f243957c80696f55dee89ae9f3f3b684da64d4bbae7fd0b0a","assets/Manager-DBbJRKla.css":"ad718b5db96fe542b45804ca18e9847125714d2ff3ee8c410bcacef53ce3ccca","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CEeqnAGk.js":"19573e257275a4c4ac39dce69d5308d08fbed34470acb8ec1476ad42cacb43a8","assets/ReadChecks-TeGGHyEj.js":"52fb6ab150180ced28b0d167b77bf84f8a4f3d10db33f19491e097d65cc45feb","assets/ReadQueue-By0xdgbr.js":"13d8aa0dee20b9b0e84a2adae4d7ea3450eff3178d5042697a6c6e142b2684c8","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-CdkOkGFq.js":"ea715c2d8712b7f3656baec9b14f05daa9b8bcac504b8707e8046d59511fd145","assets/SelectRecording-tnuXvxfF.js":"9cddb4da5d0df6429d9699d52c08dd198607a78fb121a08e7aaf8167d213f7db","assets/SheetStudy-BlnEzDr5.js":"baec8fcedcb129bf94134ac2544ec0e1773636d9d4826fe2238ce3b931f64f68","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-cXgKT7jp.js":"a1f2993415bdbde21b1257947fe8cfe3bc0eba6dc831c0b2257a2960690e9035","assets/arrow-up-B4yqbpBY.js":"d4aa268faadde54739946de6f4e2e069097dce60b62c064b540e76d522456bca","assets/audio-C351rB0s.js":"e4d2accfba4544d1683c9efc5d87451e4329a1ff9439768d57ccb852723dee1c","assets/audition-mU8Jc3pM.js":"e4d4c24bd268f6c41d0620fa0f660cd3de499daa0fdcc392f5fd8dc8bc1d5bcd","assets/backup-DMOvD4So.js":"4da69342d7640859b76c173d0b63a7cdfc2ba9406acda723cfbbbb0aaf6f36c0","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DIlK6Brs.js":"e12b7f35502b5c93819ba875595e078dc20ba6bb5959ba3b75374afa3eb9b4d6","assets/circle-check-QlrzoN7i.js":"cd9d7787aa9c2f8afab42a7e9a1124ac0011af0c7f69274da53e7d40bb1f1118","assets/copy-ydiu_wkE.js":"6fbbd2aec1a4399ebee8d700590ad453d618a54abfe4f1375c917882ab2b9dd4","assets/external-link-BMtF8a6B.js":"d0895832383202574b35438403e0fc368ff7ba49e2cd5ca41bf3780a209142d6","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-Byh_PGnD.js":"bfffff698a82380c988300cb20e64a9e057094d2153d7d1cfde9b05f134f4833","assets/finder-Txw35kzU.js":"929adf744887a4acca19b70b237a98fe1856c09633dd78694b849345aee9581a","assets/harmonyPlan-ORUEx5wC.js":"5c0e54a81cf5326bbd562ed69d53d1400a790519751a5a2d57b1cd8c1560a72d","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-FyEij7p8.js":"bd0ad6cf73dd8da693066e618378bc326106f8b6b37b415721163c16ecd30c9a","assets/jsQR-DSz-BKCS.js":"0062170720f605458bc81c1865000a413ff49ad3471f1b73b7639a301eea7c3a","assets/linkCandidates-CcdCoTkX.js":"ac5f0dadc6017170c7eb277769b604e96daf9abc467e57f999012a677f67efaa","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C7mV-3lN.js":"fc7c46249d145d1e696f46b3ff9d303d04c30335cc033530d34419c99a0d245b","assets/pen-line-4ghm-2Ev.js":"043d33fe2122661d6bbe66ef83166e7ad46d084e046df2f1b2d168e3ace3727a","assets/portable-wx8H9GnG.js":"3ec5e47e7fc5a569092f2f763bfc39e4b695d07326fb3688e90352d6905dedfc","assets/printPage-DkOL66i_.js":"0f323a2b6fff6dd04cd3973e332eb555dfdb16d5dae5f2a2510df4e523b42c16","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-C61TcTPb.js":"967720de692aaf71d7dcb552188e45609f9c826b8b1c77b8807ebe1005d2affa","assets/repeat-2-MYTKW_D7.js":"16952af53c5f2ea734b45d16906f2ef23dc28ccc21c6e9aac079d7cc9985cbdc","assets/scan-line-CK254roy.js":"1f72ba39d63f52e46efef476dbff57729e82d425cd8034cec0c0625768a21719","assets/zoom-out-BOZuc4-Y.js":"c19c2c93951298f9444c7e1f27f429deaeb4664a67f5689bb1928628a612541b","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"cd1a3909f2c9d84aa9d3b2d969bffb4657c660e5d96ded2beb682296d953c082","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
