// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'54d16531bcb089'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-zAA-nESS.js":"5b5d2f83d9baf2e1daebc92e4cf5bca20ac0b4dab8e52d8cc13ac99231b667ee","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-Cb9emDNM.js":"6dae651a7b3043c3068875d3618b3086917b2a6eb3de21e1ded30b68beaafdfb","assets/EarCards-CWNG5eSH.js":"e6fad0e58f46e22d8f91c6eff924f30987736c3a6b0979fdf8b7607f0c025a14","assets/EarCards-D0ISJ-eO.css":"41ba377f09624a03055280e2ceaaf3709bcfce18b2c4828657148acadb2d641f","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/Edit-IvlfSklU.js":"4d57e62d026eee1de1d9f1d53654ed32f20861d42b4e7b34d487ef1a2297dcf7","assets/FindRecording-BoaCF3GE.js":"a9aff9c17c289647ffb3f092eb11f3ba31a7362130def490c6c45a5fbf4d2482","assets/Library-CSiU-Nar.js":"8aba6988bb8d6f32059a3e6a352cd9a251679f3a00c6f181df94d55a96c6be24","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Dzio8cRY.js":"4295c5ca6d0b57d7c060236d4a209ee1314fee491c02b89950dae547c6512059","assets/ReadQueue-C7SAWW2Q.js":"1bd77cd746071394eee0b4454310719951327746f4843c3e03ad73f83d726ddc","assets/Room-CfSFAT8K.js":"3e92d69ffd1ce976cd6ef31160c2359cdc8f54c47316e64ecf882e53cff3ffd5","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-C1zkShve.js":"26f39b30a053836813525acd67d813e2a2ee960153c727f2cecd8504f26ca788","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DizIoXa7.js":"f423e9b14a72334f8d38f9adccbb22f0434292e20d0c0954ec9d27374ae1fff8","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CxptbdS0.js":"c2745aa4e5d3f3b39d8e30ebc6373db3d99a4075107e80cb7a23d9023a45e9e9","assets/arrow-up-DE7YM2xH.js":"c1c01faca5219e64791367385a4ee82f93a64d54942e04eaee49b91ecb0ebdb4","assets/audition-Dz_EMZ0s.js":"e6f3cfe97752a00a01f44f65f47d7bef9a86029ed4eecf69980512641820671c","assets/backup-BWzDhgZQ.js":"98af8c79651637597b744951e90a8c1ca46ff52029dc8799b94feefe21fc2f17","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-BV6s5Tre.js":"df3e37982ed86dfc21848b860ad8d6b607bf25ed026b96f8badd0f927ba5e076","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-DgnbIIzE.js":"d7238200a9d39ca68fb5c04cdebb3cc56e23d86f54f4e574de3c4ccc19dfe569","assets/copy-CZUW0OHt.js":"eb38ae8690fdb41da73968aba4cc2ab426945b82c31cbaec8877b9b7865927e2","assets/external-link-boNZIJoh.js":"df09f4635f2371e95ccf0aabd40e4bf4bfacc7832a0cac09c8c484100eea53ea","assets/finder-B3FYW2HT.js":"0cf37887cb313d547e9a212aa30c689985d78b72b5f9e8bc2871e8b92e250d9b","assets/finder-BGtPjqa1.js":"9d72381cac3d7c86f4b6a2c820e42219044804028ba618bad34e7e5ed785208c","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/index-DH4vD_ig.css":"8bb67ed47762875287c63555221673b1260000117714c011cc94ca55981c7961","assets/index-DojnHG3P.js":"4698db44b163e2ed4363ee08cbe1faaa6a0819f203c5bc4554aecc64eba023fc","assets/jsQR-CE1s_mSg.js":"839818d65c58403a5fa2f3dac20f4711736fa547862c574abec436f27b362e3f","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-2fb1-WOO.js":"59fd98593f833902f3c64e25841eab00176a4778dd98738124ab9c5e889b7d20","assets/pen-line-D0OlisGK.js":"5fb8b3289dc71bee5ff5e96b821ae6f77af5665c7a4a2905e56e10edfc7f369e","assets/printPage-BIjcPw3S.js":"7e3e3fc1c3fb9c9a9d3dc16b34912a1d24ca740d4c3330cfd7bf41888f311689","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CE-k2Kce.js":"7f14a93bd15a214772c42858de7607a28c2c3c9d9ba1355dc0dd7ebc55678d44","assets/repeat-2-CSFVgUiC.js":"214547d2130090414c3fee5ed429bc0a9be5f89cec776d9851ebe476f53648f5","assets/scan-line-aYyboFHi.js":"da44879a98535592b38ade1ccdf937378a098eab07197bbdc716c7e6205900b3","assets/zoom-out-BNRfW-Yg.js":"6ba48fcdd6f983ea550e5013734d9f1ec13516bb69d8fb9ec16761d3b2452ebb","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"9e7440c597e7b7d6e6937126318b1aa99dceafeb21a271a9e90890630343229c","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
