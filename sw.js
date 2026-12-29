// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'181076836c375a'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-D9LewntH.js":"04403fa363e1e6a5ce0cfc8c461fb3d272b20d3773d0d2f5d079fc05be4ce581","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-x_jcjSWF.js":"5024baa61bf19220208420ce2a9bb4933a8b73e1889b802791b66dd2b34eea00","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-lG446pRk.js":"0eda90f9ec34d4f8f8bf727ed9efce36fa324caf7382ab58d5dc37761392fbfb","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DbdHTTYt.js":"94a73aa3f344a006a20fb7812c7d0e02e12524ade6774c52b7799c75f90eb462","assets/FindRecording-Cf43vUK_.js":"ba7f1e68b641589e377426d94811c5509e7188067eddff62f7b176bfd42436c5","assets/ImportDesk-CeyubF_k.js":"1dfdbf1d4f20154dc41f8839d6ecbae986eb584fe13f997130aef2d8e74a689b","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-DOGcrXLi.js":"9e18cd66c3db0e2cfc4adf8968aa03b98361859e788b521dbd8a0a5fd58f72f6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-CpG8RKD7.css":"eec14242366fdc0b3590f6dcf14312a0eae067dbcad9a54b0bb93ae9509eb946","assets/Manager-ve1-frP-.js":"bb9b8f41aab1656573f20018d532d60bd5efec155ab8b1ec0499ed02acb7c7ca","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-DJRP3Rz4.js":"ca4c8aa3d76ccc8ac9d8e234630d3d05ad66210af722d6ccf561c704533aacc0","assets/ReadChecks-CDSooL_j.js":"d1b319530f0c0fb6a079d091632278d9d16e732f1ff629122701521c16689912","assets/ReadQueue-KXqcfG2V.js":"e92f309697a32ea245cb57bd35f321bc887b0515a5f4861a41388fb23faf3049","assets/Room-CqgoBaKB.js":"9682eac2a7e1f7f8db205d1f3d3bf6a6771846959bef8405a1dcd0e99cd578c6","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-I5Yd9MMH.js":"2dc5a76cb7995bb37afdc2be1ecc4136886091e5bc68a5cc05e3604681150c7f","assets/SelectRecording-B_5gYKyj.js":"7c2ae499ec6ba356e20d220b6afb81a77b65ba063721afa91b3d7861b9d89ba2","assets/SheetStudy-Bi2zrBj6.js":"ea1b764dfabc03e631253b7ee75200e779a272ed4528a8a3e1aac56031c596c8","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-0h4z3w13.js":"5f97e27e8b25198621740e3c71c9af5391cd71e7f69e36a5797fa18b5c0a28fa","assets/arrow-up-7Zzeyj0Y.js":"20c4aa99f6b0ffe58896fa1afc4aa1af647f4e5a7eba701744b03a3633ccc98d","assets/audio-DvWnRfd2.js":"7e1776e7f15c20d073328f38cdc9b594aaeb8ec88b8ddc539e30d1526b401d8c","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-_CX2xwPw.js":"bff670bd20d60c1c64a5118a8dcafd5e3321b47a489858e1afa20ac74eb27b7c","assets/available-CLVdgwjU.js":"49e93533ac072ca2ef0b315edda36ef8ef850c5bc350fd264f70c4e67cb10a68","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-Drwo90iT.js":"9bd983dd1ce89006b8021588f5ec81c9b48c06423fdda3bc280e8ff491c3e611","assets/circle-check-_5q551bk.js":"9953baf631ddcc99e3eed00507c24c22f9f60c14b208bedcdd91a6331d40d35a","assets/copy-Julmnitv.js":"4e7b6313bdc45e220eda3ce772d394506a60f25922965a67784a7ce80c6eed0e","assets/external-link-DizAhzNN.js":"26e0064c67c8b96a51b0c26f2f9ab76baf1400420a1905afe9d9aa78abadfb45","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BN64uY_4.js":"3bb855fb19c73e8eab3afdb67140139ec73ba80d08699561ef641bf65507d51b","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-DmCkGTun.js":"2596fb04b761139fa69039dd44935351cca3deba3d1eb321ddb8ffab90c099ed","assets/index-BeNngB_0.css":"b76a565200bff7ed8f38d0d9ba1e018228eb3e32853a63f5f6e212f502ca4b86","assets/index-Y3GZvdhI.js":"808f703d2d34cdf2e03162901a41fac716c8b8f251e334c77d7c2930aa3301fa","assets/jsQR-CSL-Y-b_.js":"f65ba1f31dfd5fd80ef2dbb44bbf3a4a1e0b9ff7a15a0363826b10a1f0751a1c","assets/linkCandidates-BNvap1h3.js":"29dcfaf89c0b81d9d8ed9a4dbfaa1f16511068623e76b6e35bddd6c3ecac398c","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-RGFSgfD4.js":"639d8bb49b23ecd85f1d28f2d1fd07ea1e91ba341dbbcd42a15dbcb89d2ce75c","assets/pairing-Cf0SE5cM.js":"48c02001e60f2a0b733e26cf9fe0de348f1f27d2489710d605417dcbead3650a","assets/pen-line-VzMq1bFE.js":"f749a02619605c52d7c280a2a7e42dc41f7e10ff504a5c8faa1f6e3f46214f34","assets/portable-CWsj4n-U.js":"9d0bed6b8b57dee212fbf051c80a38760854769e6c85d28436abc49ec8f7f5f8","assets/printPage-XtQFEI2a.js":"d4e62b99825e943d1cc9961d593ef7450d10249244425deabc9c11d46dbc9983","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-DukTuK5_.js":"edec7b74d742b71b113560bfe19c35deeb8b17a192646e64af7d0971dd634d62","assets/redo-2-C4QkioXY.js":"7906187a36a13a3255c0c08e6e51e70f3685e59841e673eb3a2e841aa9c98e0d","assets/repeat-2-BKQOLIw8.js":"c14d8146b6bbdc63181246e381188169a1a80821f7eca01eb1d2a6964b362ffc","assets/scan-line-CLBurCGu.js":"8fa48a094e9d654b0d5c72691c3451861db787231a335da7a3901823a0fa94ff","assets/submissions-D-MWABF0.js":"05647c2df659067d8df00cc3da6d004cb1f05bde0209bd75a1c7b521e0276ac7","assets/zoom-out-DS3LCuSb.js":"353456534a015c98d32caaafe07d36714b26d1b759b5a75d6448f80871fb7948","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"42264cb30c2b026e96f6cff9aa8657e36a452d4459b80d63db5f6fb4e0ba9f83","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
