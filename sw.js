// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'95a46045b8fca6'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-MtdJLTKd.js":"397e2fcbd5a16d77d28a0ab673e6e5efb3f6d3ad067a2a608e15337bd081ece8","assets/Catalog-D9vCkuxo.js":"30afb58ab908aa9d9376720444e1b9305bbbc8bffd3aaf8e6f0a075a2d44a9e0","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-iHVIb-df.js":"3a1202e9f71d3469380854133a41c4aadc13868c38c76ef1231e01600f69cd8d","assets/Edit-B3_m4OSF.js":"7c705a3aff925f23213432556e86585998e61dfb8d18ce415582ff9497d53ebd","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-CVaVX1pU.js":"569f61b80f5aad19d72840333f34a00bf1757d5c90a2eb9326ad941b3ae8d130","assets/ImportDesk-CtWhDoAc.js":"f375ab77b62cb60cfc604a258fac04ffbb4133949d9398d1f4aeb2caf0bd7642","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-DAzwz_6L.js":"6505d4685feabaae42161bd116ebefdcf8957b65b51539f2e747f300208a849b","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-BDU0LIoR.js":"ea79a63fe89b2aefe96f65e508fe9dc778f811312f15afcbc6bc44a65296ae43","assets/Materials-B76NpIe2.js":"f6a0a2c4c142ecf1b65c5c5d90c7c987bb7e813f93c1222ee89db547a92e8598","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-Zj5cCiG6.js":"8cccb7326a36c4c85194172970bf4c425d08e9f681050571969742371401a3e1","assets/ReadQueue-DoUNB_I-.js":"5aa6002214ed27cd1a2a642f0223f5525504384eb0419c0a27efe5062ea17108","assets/Room-B8wW3udX.css":"09d0bdc5d9458b930b9dc14a80cb28fef05f50b5c2bfe8eb00386391a589d40f","assets/Room-D1xgY4XL.js":"438a44e8d9d32a0cd4eda5e90c2d5ee816eac97ce1c37e9eb75b285c11025f50","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-D-haUZ2r.js":"e6ec7439680484c0ccae3d198d80331bf47b752adbe2e2ab8d1cab8e5a79a08e","assets/SelectRecording-DpU_eiA5.js":"f2c3e04d4d9874ae0d3b70a308b642523db7d0f1d5f0f6c5f752a68c9a184660","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-cvYWxK9r.js":"ee9c207621f54de90542a10d1e7f30b1747d4575d31c80d828ad695989030a32","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BYA3e3Si.js":"d2c2b7bddf62c748ca5ce463ef2f42370dff1e004630da89a9ec16d853c35b59","assets/arrow-up-kTjc46D9.js":"5c6d9dd249b080daeae12b2a6641d0b11c24123bde314063871e3c880df21f67","assets/audio-DioKnLUY.js":"ffce2c31e72aaf1d350f6277d0fc9c8ba4668bf73da22089a6318e1360135c96","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-B-WsPt9k.js":"20ce8a254abd06e98e6269245f114464afbd668cd7256c57acca2423d196b125","assets/backup-CWo83XGc.js":"e57d0d659f3ce73076da0f56cd969a82bf2e20ffbc4de2a31f230e4a52c3a3a2","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-Ct19suDT.js":"f1bb4f3f81a2c6b13ad342c5172fa2906ead696ba042ff1f0235ff5783a2f890","assets/circle-check-BzGTfJ5Y.js":"59ad70ffc8313513695025fe16040d12e6694d199674b21dcd019ea6ab6d56e8","assets/copy-BdiUjvsk.js":"c4a0b8a93806f89dbe4efe02a7dbadf93d6113962472ac3c4e85c4a3c688b558","assets/external-link-DmsSVNtU.js":"464ad3d3ecc5b3eb06c51bfa86c99f114677f1af8f99eb4a6882bb9857b10d3e","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CDLVYDHS.js":"921a8891bfaf75e575e322637724da7dcf22474bcc45db84ccdb4fcb4c5cbec1","assets/finder-DpWdBIWZ.js":"c60706112dc5edd7bf4c25269e88eb9dab1df466aa511f925bcea591bded1dd8","assets/harmonyPlan-BBhcWDCt.js":"5080db5e56161205d941c2f3e803f99e197dffd2e11627d0aa5c1d939ff41c6e","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-CJunN5GG.js":"1bd1f6879de350dd6fbd0e26f8aec6dd9f2fc70396378ac0064290e6bac53703","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-BYN0aC7w.js":"72f22f1bb473382b376d32ee4653d2f4e2ce8cad66dc1e869c0abcc287606dca","assets/linkCandidates-pNnj039O.js":"e801d2962f1badcca842407cebf395ca93776e315f6d0b03d28d1ee4097766f7","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DmSqfbNT.js":"23399b3bea0d25ca2f098dee551d0890ca80f1dcb8ec7525c831e5101b122d06","assets/pairing-DoN5OX4m.js":"c937db5b8279a6cfd10e31fc633a5c2f5cbbce8fb68b8d83bc8764cdcc2b4cb1","assets/pen-line-BDwxUAHa.js":"edb5e05808f6407bf7a3203c09411bd6baaa3e482628712142099160b360eab6","assets/portable-CuGRJ9t7.js":"e4a70a0bafe70ba5d3482859142674096e14283f8baebf2566e31be2ff415a2e","assets/printPage-CCc7cXU0.js":"2dac74e18cea5d6bb12c94ecee422b19d5588865d41dc271e2c0f5af05b301e3","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-ClUlJUnQ.js":"a26f7dd34a5c97327276d33c381c1b8f85da0cb64129f231730ab39022c88e8a","assets/redo-2-CoQSBDq0.js":"93f726f3c02704c598b081e79b8d95d143614cb79e0620e8b19507412fa36be8","assets/repeat-2-yIcM95Vr.js":"926f3131a8110ccd476d8e9d0cf50ed7597fff07f707cdb281d9299f3c22f435","assets/scan-line-CQj55MyO.js":"3248729c82f6757482c5300ac58b6ab925b09e54022171938d6c7630fea6f05f","assets/submissions-DibIBLVj.js":"2e0a6571531e1eb11d467e85038c11acb3095e5c23005b7a2036201cffb03c65","assets/zoom-out-KSFj053X.js":"51dca04b5a88a8ba7b40bf032387f7a15534c8e70d5613ec8c455fc8ad44ad36","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"94a6d32020777a5b9a3990dc6d9796166bc0a3d6d43c0af1e757349339e1ba12","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
