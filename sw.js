// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'eafbc5366bd060'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CEeeH9zX.js":"8c5281a39e56332cfa3e73109ea78eb40e4c3df8359822d74e72916061c950e2","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-SRPiYpQA.js":"31a840ecc6da4ee8330ad0b9cb2a7a8dd27798d83321ae2049e66be548aefc86","assets/EarCards-C0TaBdK6.js":"60673fe7d46e460861b735d96b9d3d48f5e64b552dd0ad120df67fb9c5d8d63b","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/Edit-CiS4jJX0.js":"726a60f3bd4acea12065bc7d2c0e23a4691fa79c8c652b95f0e59b48f432433d","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-rXMoszum.js":"b6fff5be9814374cd37f163fa658f21085b154efd97a2443d4c9cf39acedd428","assets/Library-DWc7Y-a6.js":"775f3e4d8e42bd4969dc2be814543771c92c2d21a24ad32ddbc7be855fe74c1c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-C5T_Hdhy.js":"9be57041a4318b42a5c65f6ab548b8c8056afa015780fcbd19b39dda78bb8f27","assets/ReadQueue-tMjQTuZL.js":"39a7d49be9dfdb48f55019d3277f830a2615f4b3eb510e3dad1e30afd2efe0ea","assets/Room-C7mvGicJ.js":"5520f6f06d013d0c51a0f294143be6fcf3d3526183978b0cfd5f0cbef5647968","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-n6cSRA17.js":"ca2d2cd5051110568a24fcbd43608c0d6d1ad82f7353090f0697ddb829893f0f","assets/SheetStudy-BwNdM-E6.js":"54cab947c080e91acd7193cc64b753789cc8a7c0a5d71d7de23df61df598f18a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CO3bawK2.js":"a21c9def271254a36f20d568ef5f33415cda54a43264aeb2875827a1dd9c3fa5","assets/arrow-up-CKfOqZYZ.js":"6b0770d5bef64ccdd14571db2e41f731ef6fde8c580537a087b91326fe2429c4","assets/audio-B6qlPuVQ.js":"22e84769d28a85e9bcbc8559150200586d12cda928d6e8157296aa1422e5055d","assets/audition-BjiWyaHE.js":"99bc4390c7e7221d045d244f0d6788fc1fac253cf8d060863288e2aab5500f25","assets/backup-syINtUs2.js":"17db6149031389043c7f0f0c5b648d4bcb6c539b71dcaa644adfaef24956c158","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-3UrQ2KeK.js":"32f9920ae4ef1ed3a6d2a54f446489b4027b8bd1c079b1b08c77b94f5fcc0592","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-Cy4qW5Nu.js":"0f93813ec9dea9aa60dd529c4d60155f7a42b1860c194f9683add86c18e72866","assets/copy-ekfSMjgJ.js":"62f41eb20a93739c0bd000df76d3f3a16779baf4b7672d7e39a1fffb35677339","assets/external-link-B4Fj3lOG.js":"12fae75d4fae02ef22f3f74a1fd344d6bed8d74e388c4c4105df8f256ab78f15","assets/finder-1Fa5UTim.js":"490c52e7989399989837549979aab339d577aa1cb32c7031c62c951950e8b303","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DxgJsbDl.js":"8957b3908c9dfdfe906814a22526527fb6151010c706511cc9d5f9fba2725c60","assets/index-Cl7gRV_0.js":"772b455e8518fc7001f63620b5643c74e8bc8454e60ce31037da3f584d1e780e","assets/index-D7qpkmcY.css":"3bc47bc01bc689f818344792c54338eed2a1bf7989f56a15df0f5f30594bbea2","assets/jsQR-ECa2TRqV.js":"8cf46e5eff5638a31447e735cf0e1e0730d8771036241b337185202fae9dbf61","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-ChoQRfjR.js":"42eb552483eaf2d7a58551d8b6d8cde847cbb5b439c2d8c7c09e9bdb8c6d8d23","assets/pen-line-BMLtXK7j.js":"802f15ad1ce18d2059caf46a2ae0575acf2c6f25cddc837cb8782936fa38122a","assets/printPage-RrpWYIII.js":"db7db9f76e20dd92060ad1450ae63b30caa4f6d27ee6e3241f24b4b592b3a8d1","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-CFRUy0Z0.js":"07a7f90b9898a7fd0c4cfbf1508c64dc37e083a623cc79fb626547aa63c9d344","assets/repeat-2-B8wisFie.js":"12a6ec245d0cc8158933e8aafe85a5395f5768b3df5e1e2a599eb377aaa27571","assets/scan-line-B_GS37A4.js":"57713696caf527afb219629291ba263472bdcb1b81c5abe499191e6f0829f1a9","assets/zoom-out-BEkCIs2v.js":"c60dc207389ea700f56a80c2fd83902fdc61d0394a12d9a9367dcf60b6390319","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"2748fa14e594359565ebf2daa8cd51608407e79103c818408920ec0434611cb5","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
