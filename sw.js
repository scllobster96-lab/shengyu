// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'5fe7b151f00f08'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-ByPi7o9h.js":"6ecfd87ab5a27c2e065cace6fa78f5543fae04835efcc35852e625dd8024f464","assets/Catalog-BRN5kQMv.js":"b36c98e6092fb54e534bfad9a2dce7fc0ba3a41cb3f051205ed2030c0e56635c","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BJ9qnXKy.js":"8dc5fab6a4a7e0db64bc46e0f33dc3a3cda22836dcb590b0a0b0facee0c5b9a7","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Cb-iNHsy.js":"fc2f1b4f4db4b3d260425fa8d57177a0c4c2e9d59afd12ea28cd901a0fefb51c","assets/FindRecording-DFrk3YdQ.js":"d759febd8c4a1d1131936b9c400750cab16bef923e3b47abc93ae2bb65eb5846","assets/ImportDesk-CFN5PUXx.js":"c3280af8394ebd70a9dff9f216b5d9d5e8cdef0cb6132995d6e2e783fd15cdfc","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-BSJhAKcU.js":"130d151012a4e536af1559e291464e93ca811e2c060ba4a1e7902f7b39473a77","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-BZGZZ_89.js":"bad6b81a0b5bda5bb67cab4cd8463c95d5eb2d6d4d2b6c189acdfe310bfd3059","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-qeQPmLVq.js":"98e0703e858a8e30cb68f8cb6047b8505b81f4342893ff87a973d5a6e63bb947","assets/ReadChecks-B2DyQOzc.js":"f8dee66fe4310716bbeeed6d67f4f6dc44eb83dcdb97c7d6ae94f20b124a062b","assets/ReadQueue-sMEjyNu0.js":"75d2589ff3438dbf0a8630d4fb61b7b17bb34af6a18f76cbda739ce9b49677c2","assets/Room-B43ssaUu.js":"4a514b476ce07c81f2b6a0cdf395910c44ec6a0ed54e1bc30cd3464e50b4067a","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Sample-BbN1Si_F.js":"55a578b636d78e49f0cc8affd7df0386cd1228c6194ded76a059615db4225ff7","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-t40DKG0i.js":"e1d4bd3558eae4cddb301fedf74d508bc109bd6947c013ed33e7e5d7b9372279","assets/SheetStudy-BVMZQHhp.js":"ce9cf3dd105aaadaf77eaee40efce2ae168a62c82abfc5b1cdaef4f5b5e20979","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BPSBRtmE.js":"e7387889a3c910288c36f878c2a453977e1415a05961cc543bfa85b0c030bf6d","assets/arrow-up-BvLrmHIv.js":"c7a10015ec43d796aceb1ab631f04b0dd8160849dc6a45345816805c76cba974","assets/audio-C_6Mn-xO.js":"cecc63b1a5e01f8ef8b324f46d246dcddbe147688ba9b248e1739f532b049725","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BcYsYrPT.js":"7dbb7fcbf124d1263d98617dedfe1180c55a4aae85f4239788a702e5ee6ac7ba","assets/backup-CawoBzAZ.js":"e59842e84231aa2815397b39e1662ee4fbadd6a821b638960c0e3612931e815a","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-xt9v6vOa.js":"69d50f5c4e6726a3456a4d9dac7936fe23131f58faaec99c00f704b6f558b03d","assets/circle-check-C0e6XVjZ.js":"0d648d89dd4089621fc9d7725e497362b79856942bf40f34ee5e271dcb4b2a8c","assets/copy-BtuGD0BN.js":"c435c2ff2c5b11041fb221aca276fbcde601e86ff430431117f15547466c08a6","assets/external-link-CtgRtkeX.js":"63a8e1df6a97bc2f721c8ffab04c74d5e296faf49a3b13fc5fbab2944bfadf99","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BRID69eT.js":"27429d8306a4ae79b4c2a430bb43ea0e0753b8422ffcf0560ce3c0f058ddb882","assets/finder-DZ8pNvtx.js":"fb4f39ebcfa23bd011ea5fd19ac72ff7e6df5eee407404898efd6ab38529950a","assets/harmonyPlan-huhE18uY.js":"84e76e9dace8a8546fafaf90054dcec81cea27a02dfc6913270317017f076a03","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-CafuAH_Q.js":"cd0d122a8391713696e478d18cbe6b7eb9e53c2e5a07c6db8926d6ed3a4f06ee","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-T9_-nUgC.js":"6d51bcca6aab41391b9d3ee0b163ef62a8ab785913bd62da76ad7636d39de793","assets/linkCandidates-U2XXJP5Q.js":"f72596a6a1812f0454964084e08fe50b2e0b45e05ecee364802d1f2725c527ab","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Cx2M32Y1.js":"357cb32d2e54907b2a6bb245b81ee6adebd2e0b165835508e123942aa48080ba","assets/pen-line-DqoR5rBz.js":"e7b9fede3c66c4780530829e9a3db20b17e19551fa6aa69e10935edd02dfd9e0","assets/portable-Viff66Rz.js":"d6660b51ad64ee0d79d80259a98b32c2bb883ea5470e076d4f9f6640d640bd13","assets/printPage-C4SaLYAL.js":"ac6d0b55dd4816b39d69ce1e30b8b2757fb1bdd6d6f1af82571d817ec6a6e52c","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BEBnE9Xg.js":"f6861a6eb6d55a4f3f503f38337f4ba5c527edaa7b8aa9ead772d11383d76740","assets/redo-2-DOBbPmmM.js":"c712467d49c2cfc1e2049e87c33f9ed75ceae59fb98a2b990699b71a9b38d5e5","assets/repeat-2-BQ78zcVn.js":"3b4545e0afe69db4ed96e88c55346848d31687c9efcd3b3363751e93faa040f9","assets/scan-line-BLytK_1q.js":"3d89cdd8370ad65a6a98d8a628ac20fbcbb50e76b40787861fcba287d43ff11f","assets/submissions-BY7Wcv4D.js":"beb35c61b9ee447f286a7eaac5b719e92bc386ea69951fee86dff9c5075b7290","assets/zoom-out-BnLGZ9nk.js":"a88ec7aaf0e48e69925ce221c04ba78210e4d8c67402bf568f2b5f484e800b72","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"ca8409d7d17b013d30534d64fa28ec01dd51482f40aa2f395ff5e66ad4bb6133","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
