// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'eed25196818965'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-ChORSCWg.js":"c8ecbdd8dfe3476ed606be97078a9a06165d3d624ff50fed67eee71f66c3efa1","assets/Catalog-BUVuYd7U.js":"8a619efdc18d5123c9613b10f0ef7e2711e0db0643a0dd1ea84e2d18fe0d81af","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-CSq2P9Vp.js":"ddb1e5cb8fca7f099ec93ebc56c3863a703444b98d3f5d94bc34dafe78421225","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BgJYi8YA.js":"85c09bdf76ddb4ae43595ffe6e3048868d14b3aa6a8e295a1c82e6d31eb1b167","assets/FindRecording-QwPKwCWB.js":"173f356cf58bed6ca52d72bd6de79bc7d9589429244964c43c721da8a15aad12","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DH8grzau.js":"63e84b83190a2319f1e53964709f5001246486e28cc5d8e128ace5206915f69a","assets/Library-BzNmFx_L.js":"94dffb6fdf73e9711097e2b1c0022ac79c3e2019da85e55aad381b975ad26692","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-Cn-kQ5yF.js":"583d731e0953529046e2f76120d8ad162e7af0fcf4a0f1b7e3fc63023c156bc1","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-BzxsgDbC.js":"c171d41fc8dd9877589926d490dd1184858e6fbc2a0328001cffad6c97caff46","assets/ReadChecks-D1eZ2a37.js":"e34b94ee251f23166680e2fa9ad267dfa1607f65ad2c67c6449a3ec97cc2437e","assets/ReadQueue-Cv73vEw3.js":"f004f822591603ecaa38588d9db1e238b2605b01a9e9ef6c813514f727cd9b1c","assets/Room-B8wW3udX.css":"09d0bdc5d9458b930b9dc14a80cb28fef05f50b5c2bfe8eb00386391a589d40f","assets/Room-ObsVQToG.js":"df9f655adf809787e1a3d6d11a1318a32591f9f3e3711928cb5c33f8aa06b457","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DKhS6Cp1.js":"88585682fccf1abebd9b32dcaf6c7f5f083e46ccf97f0feee12f9474d16a7823","assets/SelectRecording-BdEcUyMH.js":"87b3f69df63251434d5be488939f340aae779f66dba193647cd93b8fdb96ec65","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-QowDCyqM.js":"cb6bad3c06fe8902f5483929ad3bad6ec4f8eb1bc65bfc77d684c7f93175c6b9","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C07JgEwS.js":"6f1df14087fa2209a6a7fb41e656871f0b32b701ceaeef90da209263b887ec0f","assets/arrow-up-Buz_MFU5.js":"2dba28fe6926d1a65d76fb7bc7d03c9ca4881450b1ff1b33daa660a05e8971f4","assets/audio-C416xVZq.js":"f90c3b70a6a379fc434b073ab2fb9fab2d88434ac8b9194c6025c7b4c4d8f05e","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BhdHmEWz.js":"b165f279600909ecefbf5028ba293bf9744bfd8b1ca319a2ae6b7bb31da99b8c","assets/backup-CUr2NVQP.js":"5aa78827780c44cb46feabc2d2cf9312945bf6cbfaab80e8ac96c70a98be9af8","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BB0fw2-u.js":"268744885e4679fb4a2a0cab1aa3725f1554525d28e52b42c9d9fc11eade8760","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-CKVRge58.js":"28a688234ee800d9fabd0176c42caf69b16b0e988637760547549998bec7ae41","assets/copy-B0d1c9xB.js":"b807e0eb3bf9bc78cbb7fcb0dd7536cb7c94bb33bfd537f9059401caefd525c3","assets/external-link-UtrBjEvH.js":"a2f31070b6377cb74ef6189e2caafa81547fa2054279f1a2d9714068d8ef861f","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BVQCrwTu.js":"02483c52e806c148b9bf394fa405a9c20de986971dccd0191379513ab2bfbb6a","assets/finder-nZ_3ByG8.js":"427ebbc907425d15697aa5b5cd1145efee8c70480f48a0efa153c2bf078204d9","assets/harmonyPlan-CFux1atV.js":"a68b3eb6136e3d97a2b9a2ebf6be5868a3aea6c74bd91865229a8472773e114c","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-BZYNZ7rU.js":"afccc8a208a264c816039138a7b319571b3ab0ec4c0989fe0b67d0e111b28edf","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-B_P_cnTI.js":"5af8e911f178b4a8edb513808c62b90e803d7a1ac8353cde9dfa1ced1b4ceb81","assets/linkCandidates-B88XMY1a.js":"e27b7a98b3a910503de133e68aefe441b3434a2f731209e9fce7488efff196b7","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DfrtU2IT.js":"ebf887c41f67aef6f2f4c128637d95c1fc6cf1e8d30cac262ecbd50913d1a9bb","assets/pairing-D5YGXnfl.js":"04dd4953e21f325630fa1ad9cc4aec20a349fdd2d50fece9d6414155d371be71","assets/pen-line-CxG_7d-p.js":"3a0bcf636e14f7e3ce39a7cd9fa29d8b83fbbdea5341ce9c61a3e2e4d316fcad","assets/portable-DhRXGlEf.js":"90b0618b8768bc81f3c5c1841fe6f288064bf968500cba44e620d1a2c29bb47d","assets/printPage-CT8Xl4Yk.js":"5833a4f9e7ade7ba7779911fb4eb649643aa5718339f22d417dba897ba7df3e3","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BDvaSJki.js":"4d04c3e9d369f9c3d1052e6dd2d1591f15b2ed34759f5df61bd11ed83fb740e1","assets/redo-2-CzCxJ-DL.js":"f95ed8994a9ca4385a9fd5044ab98e39e6c81179f6797b7d725e1695ebc108c6","assets/repeat-2-DO9oQ4HO.js":"a9ec87c74d4aa9bae5da6e8de9eed626cbe7a5ab345f4bfc2f31ee55369e2083","assets/scan-line-cvYPGv5Y.js":"d0b7e8803ff74284433cf7f74090a8b4e3ba6b3334900d9d370b5622e9ad697c","assets/submissions-_xY9kYsI.js":"caeede3450e1fc79238817ab74f6069b9b56255409a57eaa0ed7afcc93c1b7fe","assets/zoom-out-IaWrYHXK.js":"a1c5ef502cdfe934112d13b812bb609e1dbea93f147490842fb9e3d6c98348ae","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"1543f2f347807052bcc269fd4b99531bc77d873dec4a9348a971322e2cb04783","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
