// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'2fbc44418d53bd'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DrV2Fk7M.js":"236c13448cb810fb36d077b916e82a3bea2979b0d7d69f8979932cc7a54a6f5e","assets/Catalog-Bb1OFTvK.js":"5c8fefbc6c3d15a02857a3cc224498c88f97cc1095e84b40df8857f1351c8de7","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-mNrXrkI8.js":"f30d784cbd26672d7e443bba723d825ddf00a1450887c83055345d80385fc280","assets/Edit-81jwSmKz.js":"0d6fe7307cc4ba98902aaf12562a51675fb4c070c73b328645ffa51b3c58d970","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-Dk_9sDX1.js":"86ae172c08c93679805130e04d6ec30dd98eec029b9ba08d50cc36bed17fd956","assets/ImportDesk-Bf5t2NZZ.js":"6afebe688e4f8797550087465e96f36230d97222b310acc5bd4da749992e9129","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CWmrqu30.js":"d56d00b18e2ac581c3c5b0337baccbef708a9bfc64b494b6810254b7bcb9a821","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-CdWlmYDf.js":"3679a29c97c5c4544866594cd7dda6f09a97fbf25f735c04d9968b0f71a5db89","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DMpxTVkT.js":"2b1110ed68e4aff9d7ba835f833e8d7a64ae24026c26163da42cce77f8907c5e","assets/ReadChecks-CihfSj-g.js":"52f933c4181b97255b71c405c776c42dc0e37db3b74398beb7c5732c6c337996","assets/ReadQueue-jomC0vL1.js":"afebbaa5698f8227279709a3ddbb7bca5ac83d5accc15377b97ae8e8b65f1a4a","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-rNJmuKn9.js":"5a5ae260bd4ac2be9f93979420aa49ffc3eb36590adf85a636c01be1736efd7b","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-WsazgUNJ.js":"b39c06f10d94b40fdd7308a5ff538b25e775f95947cb1d1b584301d8e407578b","assets/SelectRecording-B_g79kSy.js":"e1712cd02c5b41437ffbf2dda2b349f67b3fa57680d85aa613cb03d840251f46","assets/SheetStudy-DUwwiCDr.js":"9a18e04ab23542029f5c13adea2ed74dbf257fdab01d5a49a5a7d17c75bce303","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BujzYfm7.js":"b58bb66bdae3c9185895fd5ec009ef568510737f2904890931a45f2abd60c75a","assets/arrow-up-CWYogV08.js":"a1d9aba348303efdf0fde4842446cc20d20501137609dc9c55339c4d9ad1c262","assets/audio-ny1sZMvf.js":"e82e8208f3e1142007de2bbcd1d6fa3ce14ec7cc3ab5317d53e2820db3d25a89","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-q2MKVgKs.js":"6e9e66f7df6eb86f19665b3d9f0379f34e238923b52d6a82af2e31063eaab900","assets/backup-DHGq_LAb.js":"ef58e9896b2920ea7b221fa8057d0390e56821a9eb3c69d5b700e5c6c6fc3f07","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DV0O8e1O.js":"d977c808de3299eaf8db5e85c22e945070d878b5c08dcfb85b2a57dadaebd808","assets/circle-check-CQjLfi8t.js":"86cb8305bdfb629de830ac6986bc30ec2e4fa5ed68d32aaff3838f1384dc89ea","assets/copy-CWvgxgMM.js":"a9a4db43bfa85811e0f8e15f5a45bc29a9c7a1c691c7e5f7393037f66fbd3ef9","assets/external-link-Bn1c4pTy.js":"4b78a48b88b9b648374e2a3cebd802f4d39b30232907caa9185ce463599c2c20","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-8colNZN_.js":"5e64382829caeb612cd793a3caf094dbecc294a743a0b085d12a205eb1742732","assets/finder-LAKMopW-.js":"5b1bd701a20623c39f4a824065bf31c41fee111bcbd84d321311a68ebcb935ce","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/harmonyPlan-qgIBH2sT.js":"adfee8b4a04eb275808f195505c2aa676cd08a01855e79c2250de56c41e24edc","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-DuOEQG2V.js":"6383e874a61de897dc1ba437023dfd4f2c7a8bb2481df4ba7ca9ec3d57aaeaaf","assets/jsQR-Dk5_HCiP.js":"0851afb0c31339aa994b3b8b3276a07eeb46151b6a6f1b1446fc0403bc3a6fff","assets/linkCandidates-CgWvJY3f.js":"169dd678787fdaecb6194c6c8ea7a54d852a988abb770274baba84e15ffc0d6b","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CZ7WxtML.js":"936dbadf258ba60875ff337eb9ac282ee408b7a2a3d8ea8403d708369a44c8c5","assets/pen-line-D52VY_Eo.js":"a4bbc07c857a68142d5650970e2fb94170e8af6c200691007f59da459425718a","assets/portable-1RFHOO5X.js":"a2ccb7e933936d605ddfe5c7dce8a1500342ff7109c64127361ebfcacba337a4","assets/printPage-DDj8tv-s.js":"0bb1938013b07f9ea740fe799adfec21719d402f14915502e4010ca64b50d986","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-HvOOn80R.js":"43db9341f47c600c37eee037dede143b758d6989b4b797fddac073cb76841f31","assets/redo-2-Dk1d9pBQ.js":"48ed6660390bf731a06866a4f6a80d57b32836137f717d8ffa3b094c4f86e93c","assets/repeat-2-pegv_TtX.js":"1f1b7d027ca0bf1739d0b23a0fe54227314b7350202a3279f90a9c974e9bb4c3","assets/scan-line-1s0FJhh-.js":"9cbe02bba37959fa05147cb1b71b541219364cbf9e7496c67869ee8b18df055d","assets/submissions-pCMAq68e.js":"601d33830edb3a2b8e1fd46350713f2c005d001b32eac27a40dc19ff258646f0","assets/zoom-out-6w4H17Ux.js":"e5daaf798bd2c7012034d0dbf975239393a9f42567630b1e847c5ca72aa37ae7","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d924f39c9f30c34df76a7c9d805c3916327f222c1326ef1eee2efdf6a11b9b11","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
