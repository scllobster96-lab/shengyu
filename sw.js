// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f013d03336b138'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CVxfQNRg.js":"e618c9940cbe76b60df763f3d8f54ab6900a95134c36b0699f6de2108845fdf6","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-a90EL5q2.js":"233f56db42684009cdeb02dfd6ce157f622bae5846cabd5de48d10365e6c4536","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-q14PQdqk.js":"67fb3f989cebdc9468a6c4cdfec9b2dda4fe5a239df014c6b48ad7bf2d8e35f5","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DMLVoXy5.js":"1814cdea88eb08eda6133ed003c5900bc11c49fd6ab049b3bd3ba36fc5ae8310","assets/FindRecording-CUfxM81y.js":"794099d9590129f843aa87a88b32684045e78fb265c0803d26155fb45af7b67d","assets/ImportDesk-ClDWPbwU.js":"d88ee6c8bdc1d552fb340b4bc92e9d7dc3d4eeb0810dd29411151077906c62b6","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-BwTkKkh1.js":"2d2edda94d71d140f6cefb748aceee4545b45b0f22814399ebfd956fb4edc7bc","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-BT0SGzDt.js":"fb86be2ca5c2e99aeb56198cc6ebfdfd62021712e6d456ae2fa5629926f6aa1d","assets/Materials-C22LXA6v.css":"e88f4621f166189399ac64e9790f7474e3aa3eca8de5d89171b7289aaba756c1","assets/Materials-DsrdUkHW.js":"98e1278ca2499f7e6b53769eb25eab2a86b7c93adbae87d76dab715bf569869f","assets/ReadChecks-DLpvaPrN.js":"1ca4f996548b431a2312e346e4582283ad8fc21103884ed519c6b45a0ea92dae","assets/ReadQueue-CYzKRkcU.js":"72a3ba6bfc3e28cf5cabca1cfd1d5ee1ae189860cb0a5dcf980fed5b36513de5","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Room-DNmZEIhV.js":"eeaec770813aae17dae87e037636af838f1897a5fc7ec6185e3300179564c76c","assets/Sample-BJ4ndP-C.js":"a8ebe215453cf7762d5c3f6633812882292c902c6964fd0ff988f442b5879287","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-BGJZD_qX.js":"92dfe292de0d59a451b077058003f14c8e77310f936da89e661f5a88e8bbf94b","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-g7_uU1xK.js":"0d6f604c2965fa4ea431c206489bb5254f037b6241e91b808c7f5272a4ff79f6","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CvGc5Nz9.js":"55ed4711a949d8cb2110127559d8c921ffc85fc80519fe1393037fc2673bcea0","assets/arrow-up-C_iR-Wqe.js":"c83ec7b256b7c8121fc84925b5eaa4fc10d340f8dc8df91a32ee99183f899ea5","assets/audio-Dz4erog5.js":"3a9c3490c63d47e216d6b370851fe36d33da008f2a12a15696c7c383223f0dd6","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Dh7EtnPR.js":"ca77bddbcd44ffdd9bd128e0754ecf59a86b493eb85d4f370b7c1f3d6d5ea068","assets/backup-BUvsvDIb.js":"7d8ab7424f81b5670b5a79e61347fd387920c6ac45c5be61d55c1c8e17de7331","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-v8fIp-5d.js":"4e912b54857b00574308a0281dcee14cefee7764f5ca4128b68c809b8d9152cc","assets/circle-check-DiIdLCJr.js":"ee5dd845064c6d5b0db2e89895910f836d2287ac376e87fab82e3a8e6114f00b","assets/copy-DUM36K4N.js":"ae511d3d3d293a1b77fc09dff77f16448954e04e923d53210a61f9ceb1e0694a","assets/external-link-TAS9xRE7.js":"7198ee521d3da5e09dec7f4e711f1d873b94f6043a86f5f7bfb4266533e30e04","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CGo869n0.js":"8199c2466e9f3b474e31c4f21ab0d9565458ab33c92fa4e4dbd8f30d2429fa29","assets/finder-CmiTLnen.js":"1834605f504e2d78c00655610dd06a8dbd3268593fdc26a005b6bd9a5347a0c4","assets/harmonyPlan-C9mazF0b.js":"8650b7de1f9ac49cc363fb6683513310698cfa619cfc041076069e21ef5c5d16","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-CV_Dr7EP.js":"0ef15db700cb75435bd43e748e6c09c377b9a4ba0463f1c46658160315999b91","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-C7UwyyMs.js":"91c93e58926b781e3758e0a50229d3aa79118be1874acf48cb9f26acbb0e5b09","assets/linkCandidates-DHMJXhJQ.js":"9a92e1ebff2b4954d777390d087f1010ae25ceef4d17b8d137cdf02e8e4e3913","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DzP6sXb9.js":"4d1a2d68bc39c0b049629e8b59923bbecc3f63ab7dfe8d0e75f9bbcf35ef9afc","assets/pairing-C_mwvn_q.js":"8548acd7ce4710202ad97d7bcdad78e6dc0e792ed1d5d8b7f2134de232200e0d","assets/pen-line-CX3KNKqm.js":"acc91bd74ab357a79120a3f8e4ad7c342fd223d60168ff895b2e1fd2c6de87ab","assets/portable-BENF9ebq.js":"80bb1a740c2469b708916b791d7b743b8ed47c876d7e9400b3602ccc6e30a2f1","assets/printPage-DdqiM1XQ.js":"36f6939a75a9062e4d75797c3a62a402d69b2a74a2029d603fd780a8627635b0","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-0bMccjAD.js":"431c0578610a7f3d7b2fa6d656360e889c46e2c7e54876e3957fee727d39fb58","assets/redo-2-BFdyuaof.js":"3ff522da0e2bb9f4dec99bcbcc8ab9a6897f1c92a889e0651605ddd571b7b714","assets/repeat-2-Uj737kHU.js":"79569b0a55907d44352ae3b7042e714b23c57e62b2599150fde5245dd76f500e","assets/scan-line-D39ldyKT.js":"4541cd96dc8239ed0399c3905f1eea4cc20421b5a9bc0fd91399994b83578cff","assets/submissions-6_Mj4p0A.js":"340c6897362ef8969fbb68d19a5279f963a8d81433099336962addcd53cfb95b","assets/zoom-out-CzMuQ2na.js":"c110c13ece7e5c2b2af91709f5516aefbaa2c239da3cb58e38253ee9783b71cf","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"bbd4824f882e981d34a30455d7e0f499b7f9aa38246fae89dcb3c176e8f88bf2","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
