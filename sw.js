// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f1e05b996e5a27'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DPhpGiGL.js":"b657af4336866afaf9e933dc05a413398e77c244d2bdef3a7da619a73bac03d1","assets/Catalog-B5WQwHZV.js":"007d8965923f8979ea95fd4726a05817f2b720e6cb3932c88f76515e8114e21f","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DlcWQUNk.js":"56f1aba3fe5fda9dfb149ab1e289dc160c64a66125ee52da1d5ea4c5726915b0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CA224Vme.js":"00bfb34aec269ccaf829fcf630e582291566a04050505eea2443a0af5c684c5d","assets/FindRecording-BAKMQVYg.js":"90f14ebb70dea3aad9413a6dfd2f34ce77cfc6579df205cc068eb7725dd943e3","assets/ImportDesk-BzESHDTy.js":"57ceb2bf07c1849d27a722a2472cca09f2afb16fad1e7236ae86098bbde04f14","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-D7Fla5Xa.js":"82b44ed4c9696df7e59537551a997934cf08d7cb7e9ec570d9fbd2726dbee9bf","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-cROC-g8u.js":"ef5922d241000ef28098e5a46763dc2cdfe5090908d69f0cec053d3e865623ba","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-Dl6uzAih.js":"923b6acf6e1b15a41ab678fbd8a247968cef913473b85fa576a40179d795f0b4","assets/ReadChecks-RZ3ge_Gi.js":"c02d73fdd2daf57afa790422646493cfb98717aa70e3b0c4e845d22376e84398","assets/ReadQueue-UaV5Rj9E.js":"3e86069e167209a7b9fec0fda29119c08cb492d270820c65a72c44b83396937f","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-arwnPZI0.js":"f32622ecca3eb3538b010ccfe42da0229cabd6521ccf89a6ee96f04e9d01c9e7","assets/Sample--k92LJaI.js":"a4b79ffb538dcc6da37ebfc0f938c508126a21709be4423c29e8656a9cd52eb0","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-Cc9GEYDb.js":"38befd3f2eeed333b930b1df3356db592ac0d380c7162ae9bb507c9e203bda34","assets/SheetStudy-C-6EQvq2.js":"35c2a6dc8333ea323b94243c27f6f6a564fc250ad1a7c4353653598bda6582fc","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CdeF2p8O.js":"b66cfedd495f9f92692ec598689dc4a4d9be64ec8030b24aec63a83b78cac25f","assets/arrow-up-m-AnUf4u.js":"653bc1c3f7cbd03bd4f85dc32f2892ca1fb21fb0728f0bf74df033580efa13e7","assets/audio-CbkReRoV.js":"3cdf39328247c07c50e976c4aeb12ca7a0fcfd8e35323c2dd49000c90dff25f5","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-CvV3VaNs.js":"f6674c8550c1eed1fe5012865bf55a4323b067e98f6deff31c24f136db1fad35","assets/available-B2Dj0WBQ.js":"798e64727ef53a269c552e976c58f8d769d99be92c17a256558ccfb7b8554ac8","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BUJoBdrE.js":"87b5979fe6a8a87ef0948b7cbe3339b8ba0a08b6c2ea8f25558c62e69531460d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-ChtGAX84.js":"de571941e1ba0fdeced06b7708c29d00dd1dc00f45aeffaa66148cfe23672dd3","assets/copy-BhaiPQyi.js":"af8290aebe5683bc74846f4be3845035fabd564fe997e70c4f7f27c2368ecbde","assets/external-link-D-onhJ1n.js":"93e68151f97d6a9c07d2f1058d2fadb72542b02442fe8da8f79d2b5e01e2acd7","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BsJiuImI.js":"4c97b7ff89360d869c69bdeb77a5e3b9d0ea84c183d1bb95dd7784cfa95af1a8","assets/harmonyPlan-BY9HvthO.js":"378418f4002093a58cb742d9821392f5b2c1c396e5780c5ee7a7eb62f3e1f19a","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-B5jtVAtw.js":"e80d4086af1f13926a071108112aa010a258efd00059866445c1784ba48703a5","assets/index-CyRq4x8b.css":"8cdcf73efed1422f200077dde96f27cbd6e83b6bac53e3709f5c9aec1e830cbd","assets/jsQR-DlnbN06L.js":"e85d2d60a83144221d1fc6fa478d43a663130bc1da37e4adaa99d598ccff6d74","assets/linkCandidates-DnXb2-Pq.js":"a62f8f5ddf58d4002795db19a16d98a7689e994f131dd05f47e1ba035e5b1408","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DMUWULNl.js":"0c4c59e389e8a1d84caffc1fbdfe760e8581ddc5453b07a542aeab24cab37233","assets/pairing-BxO_dOhQ.js":"1d71907bd234d099425afde4dd21857e210fdba2f6933bdb41291f5841ea00d5","assets/pen-line-CiaJ8xZR.js":"e26892c32945440e3c76192ac9b025d6f7ae059ce45033f22f28fc6202c6fa75","assets/portable-8ZOEVmx8.js":"b5fdd72fe9730d970dff4909a6607d247f8103177dec2300ce6e46fa63832446","assets/printPage-CAR4Q0hB.js":"614d971b8f9eb441f77e60318c759e29091bbff05ad545ee79daed350f14e323","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BB8dkW-h.js":"78d872473d29e25ef24faab81bed45b766826353d7cbe41ba7859f16a763b196","assets/redo-2-D2k6_Qhv.js":"af6cc96575d0fc702972e63f3a66d04de86d639067a2552c6236e3274e087ae0","assets/repeat-2-C1K5VS3P.js":"1555f3b090f5b32b9cccc12e707e4096013977f6c07b951797130bacac9818d6","assets/scan-line-C5E6b11a.js":"cb3df9cbe4132f5b8391879b405a16b50c703cf34b802ed5d691b7564543f597","assets/submissions-BJuHjj7l.js":"184b8d6cc8e384032e40072b259bacb7a0e8fa510337b96b58ee1866d1edc3d5","assets/zoom-out-DgZGM4om.js":"e6de39555d6ba8b885cd4873bbefdd575ec4a16aa9a5e79c403523b0160edffa","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"fc967efafcd688f7c6022f8c3a21cee5eee2d176062b8ca24b5d3f9c9f9a4fcc","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
