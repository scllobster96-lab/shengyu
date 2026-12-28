// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'298828e8f98a10'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-6HT0bKa8.js":"c211312df09e488a80c5143d17bd90bccf4f84967c3dd156dbef0bfdb2d70455","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-csLk55jv.js":"7785cca292dff7d89b3d1894cbefb6b01f219faa8f82e7f11d2487618096cd29","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DXF4ReHo.js":"62811d93447a1b9909efd94a530db9b3df4771bf590953fceacb00a0a75bcb22","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DyWE8n14.js":"d1fad6f8e840550a62d3160f0b492124eec80a79d6479c203acdabd019a2f715","assets/FindRecording-317vhcRI.js":"6ee031a0acf723f1a9b009f4790ff139e38e4e6a54d49f14d761e37e30ae092d","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-bBuGymD1.js":"c0bebe7837de9c0bc17799d20d90a4bbaa964c4bf4be686d17abb352beef8e4b","assets/Manager-DISiJDlW.js":"11b77bd9fa18a06cee23ea3325882f09df7b7c46cb42f346378f634430905e4f","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-fENm-Paa.js":"928d0bc426ecd757e0290775a4a6b3c2a29423c587d2621dbd840530963f113c","assets/ReadChecks-DV7BLGI7.js":"ab5276de8867dc76314f760788f25100c2217d4ed0a2b445729b71b6f8af5515","assets/ReadQueue-BsQ416qA.js":"4b296da52693f929b9673facdcff8e85743cfd22bc30cd1b9d64a4bcd5898edd","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-CY3f1NoD.js":"e043301ba031dffc97b27d8ae57636bb0c58da7815d7e498ea37858b6dea1b05","assets/SelectRecording-DzqykZ5m.js":"b1c53df1a3c2f6ffcf5480bfe37a0ac17486c36309af4dedd9f5d2aff3840a62","assets/SheetStudy-B9YU9v9f.js":"fa49d540e3e43a6073d84b236880472eb8bdaa63bdc21544fa50cb705ec62a37","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DYczBUDg.js":"28d9358b084652ed3e5bf3009de3181e0f45224525871df3d50296843eb8e560","assets/arrow-up-UuR_1im-.js":"8caa0c952fa3d4ef962d875aa14d11ae9238793d99345d19ca5def37585e2beb","assets/audio-Ch5rUxtq.js":"54f16f73a2bb494c7b5c89cc5b507a4231d69b4477483addf7fb4ff6366e028e","assets/audition-BV1kK_6g.js":"dc0644d1edc49ceb22e1ada703c6efa3585e3e4a2c0bc11abe0cb28be7c95b7b","assets/backup-Dfs1HFdk.js":"265e12a56bba5abb5707b3f2ef4c658e2bba54c934d422309fdca42ceaf9ad8f","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CLBNMnVz.js":"99cda58caef8bc19f6a682ca7d00e2125b87524b81e0447f824cee90ace7671f","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-DFzHNQWe.js":"531bc7d709a1db2971b3829ee4f631e9194440849c22a3c5d5cd13fbac2bc9c5","assets/copy-DcalXOYj.js":"d6e9458533732c91ed2f95c322033f42c05863abfd5d1f7b1eac9e77efbe15d8","assets/external-link-By78DIUz.js":"bab2bb8f1bd779f834578a6b117d91d8217d05ce5b4d36be0a103c3c22ba470e","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BDqRXYZt.js":"057a3073962d02878f027f79cda0dd54f35fcb5436b76f735219ff58e58ed981","assets/finder-ClxeQvSS.js":"ac0a62c75d543d2d97efd44c255f7c7318650f3145b9b93723f7a84905554824","assets/index-CoH9IIPo.js":"d149a1804769bc8bccb3c4138c4e7ecb28ca1525e917db7d5f9b8591bfc7ae08","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-Dbd8fMyW.js":"c192594df0bbfea19f179b89620aa3c4ef65b332a047ff3917e7e3c540a89e5d","assets/linkCandidates-CkA_L7Wr.js":"85130b84d2e89f08f8ea094fdd972b66856ddeed38c76559d603190abc3f6921","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DvyvCz0Y.js":"7ca4ee75e9ea1e737cf2b8ba191f4488b6c44ed64100e01f6a9b1eadced48bc0","assets/pen-line-DiCagsoO.js":"d09c131e374fbac6d78edb052e0835cad71072abcc2696f953675a4653ad6136","assets/printPage-Dbzjjsds.js":"c71af4564d1d5da78426555dffabbc3cd1feb7c377782890a7327eb2cd129057","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-D-4bCc4K.js":"4d3241fd8ef97c6869df29f3c97f5b7790b8b1e78f6664664ed675187656f1e1","assets/repeat-2-DLcQgs_5.js":"814b00def54b5ff695bc288c44e2c1d948348b621a0d9a3420f242d57e5be31d","assets/scan-line-8wdCpKE7.js":"f6815f925dd0b800f6420dde67c7d3cd9c0323635c7b60a4d88412c9de291db9","assets/zoom-out-DQB24JcJ.js":"cb66bdfb8c286de1332df60fa7b8ece1a3572fceacea455aaf60b1126e6708a1","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"481307c61513c714dca70a66f83f4f19a527cbbd33f9450b1b715eed039e9421","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
