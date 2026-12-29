// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3b611c703514ca'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D29Ur9ag.js":"4a3abf46f59859445aea64b79ace639d813a68050bac6d20cd8b8927e7bbe7ce","assets/Catalog-CcXciPe5.js":"63c58854b864c460643c547c39ff489690c39008f4bc62409ffb5c56b0955433","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BzPQI9Fw.js":"b44ee4fdbd97b52692c9ebc1740447d7dcc10b19d119b0762a447a5e54df4ca7","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Ciw1ovyl.js":"be60e4062a01737b226583ba783f647135ec875da7a222b921f382d8a5218679","assets/FindRecording-D7QXabhs.js":"17cf3c69509ec1fc90ab223f318c79db072d2d7a5f4e49791c6357e4df2401a7","assets/ImportDesk-BzicRrOw.js":"fb8313fa9c93f103dd3c5df96390191e68dd6c965ee2a245a2b9309e6cef3ab4","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CDVhFw-3.js":"5bacb9d0cad082e9e865158436022e24d9c3bf7b09b7b1f0851fb16a16dd111b","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DvcIUngz.js":"0308a04ba1c52b30418a4e6af6e08c0600fd8a648af4c8a3a040b78e4b9be96b","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-DWYkHUAj.js":"1ce151fe24789bcc0d0192710b2161c13057aa71ff9bbfd209954ef68aa26709","assets/ReadChecks-Cy0p9aye.js":"44b2a17f90bacbcc51b9b74bff56091cf66891d2a8d81dbf4adc55249bf55a61","assets/ReadQueue-BMx2_2H6.js":"96f874f6b4807896729c42273f77ee944187ab13e0fd5a867e649855a064a723","assets/Room-BT71zKv0.js":"06edd92db4fde63239b2111332d205736096781ecdcbe7db6f32b38b1e58e6f6","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-Cy1gdcmG.js":"2d6265d398837665c1f8626b695c18add25e9365a5b4feb48566205fab6b53ae","assets/SelectRecording-BIt3jpvX.js":"b7016835f24a91300d0ceccf37b40261ed40a3d480a1d2e1e163a0190f96c942","assets/SheetStudy-D3aqF8P6.js":"6aca0abcf5653fb62d9fd80b7cdabbb696e548bd218894731158e5c2bbbfe5aa","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BYGCjVUL.js":"ea91484dca450fcf95305e471c9c4192389ae83bdb8ce3a6b5ca9fafffcdb3b7","assets/arrow-up-DtM1M73c.js":"e8afc8b122332b33b4f4145eaa486cb91f708b7153591bea1ab3b28fa3e54a76","assets/audio-CQypDXrr.js":"01f981777001a53af26f4a4e6c66179abc977bb81a88b73da80b6c418f9fe3f4","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-OWQb-Bg-.js":"550198a4de9106e22c16ad13715c0dc5aa5bd055b931bfc882f89973f757b48d","assets/available-J_6pzHEG.js":"c86318f4bc4c215f015d99d68ef7c6944b9c2d6d9dc1702e03d71fcfc73d2eef","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BhLb6erZ.js":"d7fcf7d1adf75fd47c93362333c97c8f55f669451d91f27500070f2b0b37afa7","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-jWgJkEPZ.js":"db0e45687f2aef95772d198ce5234ee2c8f3a10ad331c985773b8aa1d46058d0","assets/copy-Bqb_4Bw4.js":"ebe95123826ec33aa5f811ad46588bc907f3c54588722e42efa38c50dddeccec","assets/external-link-DoMOJ7Yc.js":"f9f033a8837c2a4d948436273b0a0889eca4f36d0179cb6ea0a779eaaa041d3b","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-7Y_TVykT.js":"3670e28f90ee532b7cf08a25dc9791ad6e13e5948750eb2052a0129d9d8a53ef","assets/harmonyPlan-Cnmd5Ikv.js":"fcdf1e8a53563cdbf45e51830261ad55023f7e6af85b4c32467460c484e20294","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-BeNngB_0.css":"b76a565200bff7ed8f38d0d9ba1e018228eb3e32853a63f5f6e212f502ca4b86","assets/index-Bx8KFafp.js":"6d01f998297595e005c0a4a7d0c547970572e9eb3f0bcff92275f3a6a254ab18","assets/jsQR-rMJ0eO3Z.js":"cbb2f7b71375d15970fc53e37c6c9bc54ec91268c81e0c0ddc474f1620e8d22d","assets/linkCandidates-Dh9AA0ae.js":"f262e546e249120e514b1f2142331665f4e5cb6387f2bc3950edd1622e3f441f","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Bqx_9Msb.js":"1eaa79a50dc416ea53843eb44b17806d92189c96cfde12f043a860b0d62a29a2","assets/pairing-Ybhz1viQ.js":"e4cfaf4d11565def4495026a7d2d284ab0e141260949ac6f83fbbdbc9981ae39","assets/pen-line-B7buv9wL.js":"4a07680ce198756b625b530c819a647caf7fa1da37a843f2420a23f15a2adc1f","assets/portable-DKt1sar_.js":"1f0feb36d0b005fb230dcc09390aee52d1cec472e6ed15f99387b73f2060a6df","assets/printPage-CXIAVw3K.js":"c5ffc96b82b38ec4f20741197360eebec71c4c23284c2d941ff24cd4f18a0993","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BlUtmD2z.js":"69c363fc39bcf45f46af757abec99642d45b6ecc6f9e4829f3b7e17fcdf3a557","assets/redo-2-CS3PN2hL.js":"863827c8eab5e2e3db9feb55253b26315d65a60baa1a037bdc45c2e977ff6c8d","assets/repeat-2-DTCrH6nB.js":"91d5270fe70fd3c6f8da05284ea77339cb3bf1b75e318bf05906713bc6976323","assets/scan-line-DpcJXuf3.js":"484d55e362a553e745e2fb7b3758a21d57aed66b6211d163c80a6511cfcc34ec","assets/submissions-DrxbNSSJ.js":"d96f61ecfe2c4078e96705511f32bf31f1f496614c86bfd4089b9b81950e3a50","assets/zoom-out-ar2KJs8B.js":"d11a3399cb6f70bd835e379f8929916d2049d99bee17b4c8d6176eadc57b0b4e","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"81c0a01b2ad1309a5cf42019e15e1c5836d6b5e87ecb52420ebbbd9ed0b5dc0a","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
  if(e.data==='APPLY_UPDATE'&&e.source.type==='window')e.waitUntil((async()=>{
    const send=value=>e.ports[0]?.postMessage(value)
    try{
      // Activation retires the old manifest. Another open score can still
      // need its old, lazily-loaded modules, particularly while offline.
      const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
      if(windows.some(w=>w.id!==e.source.id&&w.url.startsWith(SCOPE.href))){send('in-use');return}
      await self.skipWaiting()
      send('applying')
    }catch{send('deferred')}
  })())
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
