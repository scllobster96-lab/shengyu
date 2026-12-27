// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'a80bea0a9683c7'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-8_rNskYy.js":"415b37214edd6c8306d59339ced0aef55d58207a5c096cf5bb9e8001dbe4f746","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-RMqJYcwV.js":"914f01c7c853e0203e12661a2e650d732f0fe3be4b3168db5a8ab8ebcad813bd","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-_337tNir.js":"e3b32bc427639c0f30d0dd57a23618d81121f482ef8c531031aae5a263137d10","assets/Edit-BK5AtDCK.js":"64842e938603d3017c3e3d27974c3191018aa6f2fcc0c290c1b2da56e8bef18c","assets/Edit-DJbD6_wq.css":"41539a87ed4c846431b8a4ac098cd2d2a9683ece12f77ea47dd19985307c9168","assets/FindRecording-Ex9UAXRE.js":"be83982db77d104dae03dd36f39746a50b07cbfadaf928aab6cf233cc0b7c9e9","assets/Library-BJ9WGz2Z.js":"af365d98084e997f2424c6ed0a1313aa3b53caba1a1ec224f3b8075e9fda5dcf","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DYNejtrz.js":"4e92f74ef4e1019dd318e62875aad91db2cda8b8a679ff34760df38086b98b26","assets/ReadQueue-CJOXTKjO.js":"76df508b97f0afe9e4fbee09a43689c00502ad713b58f7599ea64d15ed0a2734","assets/Room-BhJv2t65.js":"6caff2a7f57ee7b82b443fe3bce0835091670ec07222878806535d673ed903c1","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-BQtElQ36.js":"388a41b7f26dc8973729686b23ab60fe48010eb671673258a4b872b6a2bd7fcc","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DtUbW0YD.js":"a556b4efb96086af36e925466e39620cc695ef8854d3bf142011c7eb2e613c35","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DZesiDeU.js":"1b511794ac20318ed8cfb128950b5070f4e28b4f116af75861cd9137d26da471","assets/arrow-up-BIcMxm-Z.js":"55d4196f6552f05a3345722dd96bd8e0abdea42294bd057c77ee68e11cf6c5c1","assets/audition-BGvfwkeB.js":"0ac8714f2ffd7f86cbb563245c4dd8030dae521165ff5c98d2c68910a81c151d","assets/backup-C9Ku6wJH.js":"6757e5631f6e653a4c79b5eaa1cc3a11e68164aec2218511f1610c0eb11fff3b","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-C21CkoYx.js":"ee3b34298fd34331243d7929467375549455c8bffd59933764602524052bfc15","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-CXuhhXa1.js":"0a2026f0642ea082d09d3fa6f09a6edb549efc4767219bef0632a630897114f0","assets/external-link-q42PoTr4.js":"8f892df5a935fb99f403593caef15ab0faaaf923e233caf76edcc6bb0d5bb696","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BYe4nwUU.js":"3915296272bb9c0d548009287ef5e2faeb544f16b489a0852c92a73d1612d34e","assets/finder-C64p8mk3.js":"7aafae173512c43296c97432f2a3c1a46f062c62dbe45e4364bd82206b1f3d02","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-C9TYQyjQ.js":"9667360b86d367e22d3a6167100f87b77e127a33937f3f296b194d2761f5f406","assets/jsQR-tOgOv8rc.js":"d551fad013e6bd3493f9dbaa1d5716a15568103f786599299c3ae65ce4375a95","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CETSTJFo.js":"a5cf34500f2254564de2c53b5c45745fc743ac98fa42a801a4f385dd81eca7c5","assets/printPage-DxBmgoEh.js":"a7396d92fd6deae1427404313b4dc8d723f0945fbb09a11a311c9a32d62ac80a","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-Dozyq1rL.js":"73f02a6a7118f813696b8de7da7ddccad16a31daaa18cd5580796568b1c54a76","assets/redo-2-B3MHuTDO.js":"f178c801c7f756442fc2dbeb0825779d94a3685d244c85f98274febbc96af032","assets/repeat-2-DJo9KinI.js":"f3d955b9c1b1ea074ebe589e9613ab0889d6eea8954834532057d72a10ebd6fb","assets/zoom-out-B_hCF9JS.js":"1cff7c87d0faaf148a6753c04318c449ad742b7fd2468d7d8f9083506c194747","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"6497663adcbef8c69f65757f4ce8c3aa45e9b0b5a50902941302e9e054a78c29","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
