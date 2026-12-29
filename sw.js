// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b6831060c823ca'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Bb2p0Z2P.js":"3bfa12d2f6594591841fe762f1d5b95fa87610861ade7e282ef710acf53cbfdc","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-QDXZZ8vc.js":"206a3bfabb6209b924bd135832da299ed94c9e8bc0fe32aec125227874c5dfb3","assets/EarCards-CSQvi232.js":"636ed5f678f9e1e2b803a203654a4a8c8bb569a7cc47e9c102f21c0fbebd6d2c","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-oeg-V3lH.js":"a564f75e66c75bc70869e59cd7d69de3b8eca04e8b7c1dcee185bd2316f898c6","assets/FindRecording-BXWaIUqs.js":"873093e0fd89b8294b13673da988b89ac3fbddd62fb3ee79dd3672d4d0846cf7","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-aJqbXdIc.js":"cd7a89dc21bea6f31001376c9b2f03a6984bbedffaf634a57bfa82342381ebc3","assets/Library-CX-xMufM.js":"179c1e87c0dc8f80cee2d9e57c144c941b20ead27a2696ef3c4ed9884a2ba5b1","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-D6bms-2G.js":"9e191153e580ff4f1e83ff753598d1a0bcdf1e6594f1396a8df96e2a0c78afa3","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-CeJnZVY6.js":"b86dde40c7c552b89ebc748d04ddece41805caf5cc0767af883dfa91364fec46","assets/ReadChecks-CSCigixe.js":"1e5eab5b802a2df6655dced837d212e387e302381a2f9df43092a4b9c1d9812b","assets/ReadQueue-N35lxPHD.js":"a39270bd15c5cb6dc36f4d8998761d1ab530c04a93eb8dcddab830a54b78e2ec","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-Dmbf0UqY.js":"233dea73205a14c108904b54f680b2575929ed5c9f84125015b55cece10f1cf5","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-CaPxQ6CJ.js":"cd5673c0fe9a12d4c8296f31400828e22a3bbc5a7ed45ede9605156a6accd39f","assets/SelectRecording-Busskxjr.js":"d2dc2d28e6bb3fbd37bb4ed18fc12ab1d3a92426bbe730971704b896573b6279","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DpTCLzKI.js":"289ce547341aae17604451ea8f48d93ccfb48d4c0f7e5e57e9e948ca5c700ba3","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-B23F4Y5g.js":"01fc6b56baabea1c3840cc0aedef139aa997a351d381c572664b79239f66f33f","assets/arrow-up-CFvW1qUn.js":"44d486f16012ebddd91368a6f0210157277800eb8e4b735f137eddac3c6fc5b7","assets/audio-BbMhUuv4.js":"8189f577a41317b350c102572b26adb620ead2da291aac7477644ce305756600","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-C5HTXR5I.js":"3b6ed7a451c9167ac690e28e261a736e84eb761f0f6fdac563ce8092a94844d2","assets/available-3ceUDJtV.js":"1b1b7e2e958ebaf62317bef0b3c0a291e604d2efda0de49363649390b1de6ed1","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CKcbSXy9.js":"e4c1f7fe038a8c244552256f44dc769912efb632aa8d519c63016180edae88ba","assets/circle-check-DCdbVG2k.js":"f5c648406c6063f088bd31257e090d5cdb1b6e0de9372a6b7e8327f01cd80d42","assets/copy-DuMKjY08.js":"96e174ad73b329e48fec1e047283dc89aaaee51b5b961998daf117cf5ede7deb","assets/external-link-BeORnPeG.js":"c960136031a3634fc5d6342c4c0352db7ba7006a0a4663c6469d12477482858b","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-DZjW_rBH.js":"f311a61b4c6dc640cc3ba362637500ad53d89bd92d97a2b8da488f33e3836546","assets/harmonyPlan-Ca8SSdwU.js":"cb37104dfbad85e7b1195fd84bed893021832e2b5f6dc9fa1d879ed5dfb27886","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-3DcOJptU.js":"606f920fa28a67405f08a62ccede8fba571a2532817e299b8d4bc13d04ab625a","assets/index-CyRq4x8b.css":"8cdcf73efed1422f200077dde96f27cbd6e83b6bac53e3709f5c9aec1e830cbd","assets/jsQR-DErZYtbZ.js":"c2518c8230ebdaac54af044929c20fcc478cdd4a47452c1e1afb1d3c1d8c4d3c","assets/linkCandidates-x7I_KzZY.js":"84014d750945a8a993bdb08fb53a5850d0c1cff11b4feb4b8ecc442aba1352b7","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Dv6ToVOn.js":"4ee5203d53bcd0d5c9cf5c837c9d7bc49979ad760bd94a14b3e5eed932e3b672","assets/pairing-Botl9NRm.js":"b57db61433eb232de86bf4eecdda0782e513c8c45a3489fcf94fade68b3d3024","assets/pen-line-D66DU3DW.js":"f132578cef8aad14cec939079129d76715319fdf751bef2246b3d7faeca6fa47","assets/portable-iym9PeaB.js":"70f3481ff6d4d5378d2c694ceecb73b78d6ed045814c4d18db775085d1215c7d","assets/printPage-DusCv7pQ.js":"31021bb3f8443390d1b2291b98d7910492c61a8e27768a5866c12a7cbcdeed60","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Da52K7CF.js":"b6fdec4c6e56a113c60194079c0513599582de6cfda9a4486229d7c150fdd457","assets/redo-2-iwUDixlN.js":"8256a2b4f48b8ee3a982c20e194b5a727613ddf85ace0096f4d5dc255cfeac94","assets/repeat-2-CBWIB21N.js":"83621e0e08bfb7e3d47c209dbd3d048da7d0be83a823da72534cec29e202eb27","assets/scan-line-mRT9A2E8.js":"3b6426364953206a651d03ec1ed2b5bc9a18658c4e68476e1f60245566ba7bfa","assets/submissions-C6MybgG-.js":"8b6ea92f515440af8bd0e4039051a4ee30b1498b92ca7f25cebcbb98b6f1b585","assets/zoom-out-DWYBOpm5.js":"311e425bc76c1cbbfe8cf9167a5cea14e24f5644e65344ada3abfa2f7406ef2a","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"679d6d1381a0668e253fe50027d3a2840f13def7bea52a8f7ae2bd80c4baa466","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
