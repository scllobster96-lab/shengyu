// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'accde737c721bb'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DjCPCR5U.js":"b64575b83a78da13a6da7fdebb8c22214ecb2d63e24b3ce07fc8f29955098879","assets/Catalog-DK-mjmv9.js":"ef8355482f873b1e981492aa978ebf711313711aae8ecfcd76596a3fe0818055","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-B0TODnOS.js":"4d597fcd167424a4b2265c5d1973abc9f182304950473881d55ad159e79cb494","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BlmTJSxB.js":"44f02e26477ba6afcb690ef88f8d9133df809830776ec420e0a6f750c1be3b2c","assets/FindRecording-Wqy0A1Sv.js":"1deaa468c367c91529c1e9f14fe4430878769cc2dc386fc0792605017b1f2597","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DVGl0YHN.js":"daee538bb9f999eef9cba2028be52e457ee5c38d8b8c7dc4406c1ac7f0df918c","assets/Library-Ci5moCwP.js":"f0e24aeae6c83c04b1b653a140c002a8ceeb7a2d9ea6b3a9286bef024be579e5","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-oU5_6bT3.js":"a7c7adb8b35612a20a00c3861b18d509427406127dcfcf78545aca446638f030","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-Dk0zOqR-.js":"a5294f98fd01fc913491d8d173366d5dc177f67d2d8b9bed700f935ece10181c","assets/ReadChecks-DidP7P7e.js":"7ef664283ee37fab7da33277eda76bbffd93f09e97e6b1deaa2cc3c82e98e512","assets/ReadQueue-gLM2ulL9.js":"9c26459b3c75266afe7b324eb12142c380bddc2b7bdd6eb55fd2146c09a47c1f","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-CbN8CHx3.js":"e947b2664bc6c13f8224bb164f89681f878ea7704cc076180de671b3240c80ff","assets/Sample-BCqIzw8i.js":"6dc69ae779c3804d12e55546b0a0135da9e1a5594b8a1a85625c2edf12def99a","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-B7XXIk_c.js":"7ca3374514f424a62cf2bcab4beffe7e3a9824a3c8413394e9a3e5323904f6d6","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-SNS0DTS1.js":"769b3a9a8e8bbba6678e79435dabda1e38d2c6dd2f9e778c6c9e5ccce35d21b8","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-D-p5IXvF.js":"b3e2730015ff98d4941ed7948226b8c03c966f21a1da47c575673fdfafb55b25","assets/arrow-up-BJWOCkut.js":"662eb59cb275c84bccc9f99f1cdf8b963b47484ba192170b3bbb8969deef8653","assets/audio-lqwAvypr.js":"ef4428c35b5f0e847a69c58dd3eb6c6b73fe006d42cfba208a50ca0e32c69a5b","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Bhewmwbh.js":"1c5ec5b99fa21813cb5cbaac71c4077c80941fcd158a94b1883991aae6c2da52","assets/backup-BNHp-ZlD.js":"51785dfc4777b040f8259ec5a9c63fbb34fcf9696287bac733c2bea0af1239e4","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-D-CaePBk.js":"4d0ec74c35696ba55a0f96b793b12bf74a72bc2013ebafe43ffeab32f0c7830b","assets/circle-check-D3FlzlR0.js":"66abe00d3005c6303fc04b8712163ae2127be0d72a60f27bdba1c23c3bc33e20","assets/copy-dQmfVBiA.js":"c91aa63bb44f2ef9abb5250c849b275a389c6ca714e41b55bcf3dfb0e380c985","assets/external-link-DSMdC5AZ.js":"caecb491a8475ef7031a0b516b08436f2a221ae4f1992d1c71049166538387ea","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CkcmxMoB.js":"37e1d1adfebf8fbd9ae56d233c1108cb31f6e4514e9ac3aec8b43be32ca8930d","assets/finder-yOMX0DsS.js":"7a0516e4f16e3dbcef623ba3259d0b60e61385cea3515de3291e73017c49e2e8","assets/harmonyPlan-B4kyssvS.js":"116f5f38e83cfadbdbe03a2ac4f9a5e7870bf5f952cb769349e83b1deb556830","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-Cw5jDGJU.js":"3a2c03ef843fbf4a7d76e23410ef8f9b630e55cef73a5c893ab6723853226af1","assets/jsQR-8t80ibtv.js":"97ff6bc2e6dc56609d4402b7dbb1268e2ca96634bdb7fe0a704d6d1af47b9237","assets/linkCandidates-D2Wl2Ldh.js":"a0003fb19af0dd950a588587763014f1ef39004ade031933d64cef9dda648971","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DiYCEGsH.js":"de705cc37d4d2198cf2f0d2ad9947db237173ca953ddac05f5e35855066df5bf","assets/pen-line-CJhPBHGV.js":"c1f3614a42119330eeeaa19b1ac3ec2c2061714e6533b3b308576a0857d26f3d","assets/portable-XSYh9Z7m.js":"311eba0c27b14bcf8935f625cfc19a5f94ce8aed520b19bd25fe081d7a2f6d7f","assets/printPage-CXNhi7tj.js":"3a98e370d516ac9e9858efa42214f6d387cfc75fce4364ce659f7bf60740e43a","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Bh2lJXZl.js":"0397cc4ce24b94ce689c2f5009f68be630c87b7d353ea3df3ec13c775f227520","assets/redo-2-cCedrIGB.js":"f73775e59dba37d221604ad97a34e5be9ecae6fa99939cf4a0da83e382bd4d76","assets/repeat-2-BXCQV3Rn.js":"87b762d3cff76492d58ac00234134decb78740a818642af9628eb7a32a17c37f","assets/scan-line-DXeFJpnf.js":"4145c6cf4e18e81fce6b93ad1413fe16f33c7961d49af8bf43510c2f0eb20bc7","assets/submissions-Caayme-7.js":"151ab7294290cfb948807341ea6671cf2dca70b409be227c7cad6b3c075fc2c8","assets/zoom-out-C8Vr9c_p.js":"2023e47dae8abb48fef1fa41b0b6080695c9089365c5221b273f8187ea799bef","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"ceec169ab2e96e1e0eaf16f85353a828a34a4f89d0cd00cda256fec8898c9a61","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
