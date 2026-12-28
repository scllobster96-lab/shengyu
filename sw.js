// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'bccf8f3a2b6980'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DvitJaly.js":"8cf82b78ed2aefa4f6deb2d2aa1b96bee301103a1e4b6f8dc12fe14a3e0de9e4","assets/Catalog-5RY4kQFC.js":"51909335eec024b97b452b743b19b244e05def23b56b117ee5a9aa705d88edf5","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Bm97tWOY.js":"d007e969dec5503ca1c4f6be8290d358ef121a98a91ff059b3b4bdbab2fa46bf","assets/EarCards-COOyLVGF.css":"eabc8c4b4c3e089702b917d5baa6ee6ff57599a15114b03d6a649be8a998cee6","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-ChL675Rv.js":"7deb83db4ecca0a7298dee8c6fb07716ec4510a0ec65c464cd854252bec44abb","assets/FindRecording-CrfkHwvb.js":"888743e6cc6185b2ab4f4a6610a2f87c37bda3f2e1f6ab2aef2e85dd1afcb9d1","assets/Library-BNJePtLj.js":"ae0b7aed26557fa2424b8e143cf8b130908a65293cae11f36d363d93486eb006","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-DR2swg0s.js":"26c7d3323b4718bf70d7b0335486230826a83d5a4923e6b31fbfdc1e6e35b25a","assets/ReadChecks-6sUYK4iK.js":"96b75b9eb7385c15e0173a660c7736f34c6e433643b887b0b237e30cc597c046","assets/ReadQueue-jV5AoO-P.js":"f09596f6d5f311c2293bd6c0fc3e3ff5bb28d26ec9f7875cba2eb79605f0b849","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-Db3v6NJ-.js":"5c3662fb92b2335bcf1f5e6f9ac54582ceebb3845e09f811b5183923fff78762","assets/SelectRecording-s0U7yAyk.js":"f9f7cba447cddbfbae8b281ec2c5743b94be8bc3bf7cf2e0cc2173dbb91fee8c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-y82XjT9U.js":"bd84c684c6e15372dc48f8e49a552196891fc153a17f2de1308b71cf18f93404","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CR3RMpuF.js":"3029e5a017e1e7f06a90634b86ffbcb8e19f0671fbdd7c0faf6655b65426140b","assets/arrow-up-C_bi0unt.js":"9878032c6f7bcc3182a7af310d683ebfb8093be39c82a4ff050669aa2ae024de","assets/audio-Dun-RO17.js":"fba79ab8c3f90c03ef34af6693ffd9cbaad94547ee93edbce1bb517bba9d4b96","assets/audition-DDJEDcNV.js":"5c5a042f0d1f012d84c42693a88513ad67f8a5811e235a8d5770420ff558317d","assets/backup-B2nkVGsu.js":"82c8fb3f75d5641c71ba31673ed1ce85c0b3e154da21448d85ce7dc79b6135e0","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-5WKemGUu.js":"7107f3018ec72a2cceda25d37676aa437ae8aa42c16bcb30cad8c48dc53a94ce","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-BXVWl36F.js":"f1ee08d89e18e9c0d50ac4f887f26899a94fb9e2fbab2d795fb1c8f5d9f84704","assets/copy-D4apYTM8.js":"68faa1184fe084fd3db4c501b1f87fb76a18ebd2ea5fb392020cd45c0cdb5aa8","assets/external-link-DiYE1K64.js":"70436df7492c5b39e5b324985fc1676e5fa9b22f403132082f156c53ae52b1d7","assets/file-music-C76hndVY.js":"7dbbc64c4c74651afd2b8a49d0ff057559af431791a1fa0788dc750bcde97ecb","assets/finder-8JexN7UV.js":"fc147846186955fc2707b0d838d03401df90c3f66d2375695085def879db24a7","assets/finder-BGDvgIP8.js":"919d60a8a970db26415703062a03a97cd596adc855dd1e8a9eb461fb2c5f4478","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/index-BYTftqgl.css":"c477c698f58b5f5c478d1b7454edb04da85b07bb9f58b08a2b4fcfb166f15259","assets/index-ot5UW8nj.js":"fc3de9ba75080a67109a97598c61a1de1c0d0c651af3ae787be60206b40703a7","assets/jsQR-DXlGZN-S.js":"c4accffc85f19512ed21c20f19ba9761dcc8bf30a6df35a4ffc1d77a4593e223","assets/linkCandidates-Cs9Rm62u.js":"c443f39474051ccfeb89c1202478e270bfcf07f5daa19df649dfcab71f793e0f","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BcV6Nxot.js":"5123967666cfb578a318709e05a5de4d216d659062fee0b3fddc6b737d7cfaf1","assets/pen-line-By_fN2fj.js":"fba995f01ecacf06270be3ebedb5f8ab389e921109a8c3e56d4c32436cc628c4","assets/printPage-DhbbaTEX.js":"7fb6146e10bffc35a8711cd1391a17d4575c253049fc4f875eac0fe9b8a5b606","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-B0bng2ck.js":"99ddba2c879dccaebcee205e26401d3e01051e8c124dcb0b4855f08a4bbf26ab","assets/repeat-2-DTD8q1se.js":"bf5cd0ca2964b1a9a982cad32b85d2fef0fde738aa8f63e16b3a711ec2a61e5a","assets/scan-line-C_KpBOrL.js":"c784fbfbbc28681cf3ecd7c8c7a0dbb9e3e3ac2c51d38527cf2000cd633a316a","assets/zoom-out-DECMDCrN.js":"53aec9d7c600406bf73c96080043646c8a1f5b6753b27504e1a03e1359a1c485","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b90335d21796f3caa6af9567a1192d93fe840ed25a85057ccf8775ac981bc1b4","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
