// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'1ff426383beffc'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BQYxgqrd.js":"df21e8476170affe1ed3586b3c51c55999e2a7a55cc67113753d88c31d86a5f6","assets/Catalog-Bc0ojQFp.js":"a54a920dd8f400ee5f92c2916a4a221d310e2b410e7138976dd0371715b2210b","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BXyMGtCs.js":"39c78b1530f392f700ae96ac97c31cdc0f3b7401588785f5ed33e1f10d64b78d","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Bkxg_s5k.js":"1bb3a8570c80b6f7e6c4fe00122049ac000d505ff08fc117dfeee022cb32e37a","assets/FindRecording-CtpC7XDZ.js":"250257f77176dc5c74f70d8b3cb2e58184695e07553aab7b67de88ca030cb5a5","assets/ImportDesk-B9t_lEgR.js":"5ab1bcf26fed6870aa49834692c8994eb1385b47e7106e8fa16e4593d8dd075e","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CLFpN3ci.js":"1f219255b19346c4b80f96a651c99bbe16cf19cdd94eed7fc9c33430c312b47f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-RX5qgjHW.js":"8e9cc42b656b496faa7e4d9ad1bede7548dc84ec4bfad89b12a1185986927deb","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-Cf4N5Y_H.js":"31d11d66565c74496081e83ab56993d636b1677b5dee89800989bbd22e53d3b3","assets/ReadChecks-5NX0CweF.js":"5032f78993a48a88680f505c37ca447f50a7b147cfc6cac480346c40f17fe273","assets/ReadQueue-CkDB_pBV.js":"a0a5bf0d51c6baad6fdae6b7c7a31a21559f4de6adaf7df0cb02dca1599b7406","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-BqEwmYRB.js":"a5c748dec18393015e5bad787ac5f8a7d14fe0c95fb5254372b7e0efd67a0e04","assets/Sample-2KjAGuEv.js":"8cdce3ad7ed8a246c65bb2c031e8beec6dba6d5b7c523b7241b2c48857d94b6b","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-DQqmL44M.js":"7c9ed430f8d05bb27397c3f0cc5e9bc4320c4bbeb9d7ff392f4a34e945f560c3","assets/SheetStudy-Bt1hOgVw.js":"29c475e8bf0eac793a5c418baf3ae439712a32cdc7abec8456764e518b5e59fe","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CsBsXvcK.js":"651493a13f24048f3599ba71c5f4195085a5cfeccacfc1eb196fca66174e00b0","assets/arrow-up-DA8aALE7.js":"3e466666669aae768d1d080893d1914692fd4d1a50bebff8f1f74826bd0a26d9","assets/audio-B--Jb9QR.js":"fe096d6800379c162dd7c25e131c05ceca910a4fef058ffebed4392ae08c800b","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-aHBe9y25.js":"b17c941522366de47be023de18c1923e035360e9c36e49c1c465b52397bf61d2","assets/backup-DBO6DmxY.js":"734a1743671880a388f08bb4090d0c6940a49eeec2ca6e7b4256bf93c54a304a","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BX5BhDFr.js":"2ae1e3be6695507e27f00ffc2b997826e0d6df10549825124c28383dd04ba980","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-D0dsKc7_.js":"0c7252e856169b8f6ef9a66aae9987ff89f835ee17db47c8a350646772f1149a","assets/copy-BcBRoON4.js":"06fbe4aea232c00aad8cb239fa0f280424fb6ffe97c3ce23b7aa7bcb397517f1","assets/external-link-qjpAKzVX.js":"cfe8a8ebc5745d856d28f7b4bdc0a381b32f2a27fe36382071ec9623201f29d1","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-6cQPjuLP.js":"eee41f1c7e108a59cb9ae69895572a76978473500ebaafbb261089d8340a41c5","assets/finder-6iEwBtKa.js":"5ee0102e52e1f49bb695c6afadeaf57f7094fc007d5f490d4578cb6b33732c17","assets/harmonyPlan-8WZfQsPI.js":"3b80ba83c05be4c5401822f4b1ba28352e61ac6a708734e59b307d83c3d69fc1","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-BCaIA2eD.js":"444384d874a887442262b48eeb22d1227bb3c92ec98884d4f5f0a59feb5a630f","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-CNNWNwgi.js":"8140262b7b89b53740e22d903c21c4401b355c8249669eab1c8eb9b26213f521","assets/linkCandidates-CPYmmyIk.js":"dd0385d7143cd0d6203f70c13eb8130e9077a03b0ea487e5a521799395f0eaa2","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BtYDU9rK.js":"809985dde14752e2b3b74488a874180c5631597e6b362b10a886627b9fc9f077","assets/pen-line-BBFUcrzN.js":"2aa596f6a79301cd7a3d918cb5c15f0ef7bf8012426d3dd82ca97d06408f32f2","assets/portable-CeIG5-j_.js":"e8751c2bbde7e7723f98d4ace10c583bb1db83a72dbc390d506a6689bc2b489e","assets/printPage-iHJi3SJh.js":"ab0aaaf4ecec91c1d06c5f118a6b1a9056dafd86131a26feb334080fad67eeeb","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BVWhdXfr.js":"ad3529a546bf47f0ce6c8b50c08af0132c3f2b81cf96c6dac0f71f17886e7166","assets/redo-2-gjRvSUXJ.js":"647deb725984ad19b321cd4e2f9527565be0bc604c1893747a00b57a569f39a3","assets/repeat-2-CnXdbxKI.js":"3fa97b864a4801bdb61d8d3058cba0bccfc10ada0fd509f5c214dbc05a2b50a5","assets/scan-line-B0dmaaxc.js":"eb6905a05b4ff16fbb711817824be3ce4feb738e43435491bcfa534ddf678a61","assets/submissions-DaJMfsVv.js":"aee3ffa986ba06117be2dcc1ecc89d46d68a07daa687e4ff58bd869dc070381c","assets/zoom-out-itx88ty8.js":"99711d3e739c2ef7cf669b09e1f5013ec52efc80db640533755ad84a9c1c66a1","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"4840179125a04aa9ff9ba96a29bdaedc0ee004fbde907e9b297c642d6c0a445d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
