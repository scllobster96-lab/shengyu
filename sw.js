// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b02bf4ea6170d6'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CVJHbbwZ.js":"6048c89c7cdc597196181c80d2db9bc8367b3236a3a66b62e9f6f8bea2ffbf18","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-Dw6FgnFv.js":"c959ab969c6aa03664fcd433b6521836e5cacf33748793bc9af038ce0a6294a9","assets/EarCards-BabGPswq.js":"68b5e9115b6f7ba83632f507a610c563fdce33482befa17f4829da426b6c4993","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DXqEdPW9.js":"13ad06eed2b41812b531830e8c588ce354fbd040a9d19e7bcc4b9b6c3d10dc15","assets/FindRecording-DjnB1_Sa.js":"2f3b9ef17a47c968bce1fc0c498a9cff813cdbf5f994fef9ff6ae22966dfedf2","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-ggsUC3Tm.js":"86c80f5bbf6320f46bdf1d4400d77c923933ca8ee0e81cc79177a78740f5079c","assets/Library-CpQxxiEn.js":"0b59f5c31a853e94f0f3d8d304c173e372b8f7e920591b8eaa22d6cf8ae26b7f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-BQYfUIoY.js":"53db7133945060efd281c9455d0ed8810f45e4bfbf6a9286b168ffc85b43a017","assets/Materials-C22LXA6v.css":"e88f4621f166189399ac64e9790f7474e3aa3eca8de5d89171b7289aaba756c1","assets/Materials-DAs1PtgV.js":"2d5761a87b23094dca24a5bf5825e8a95f2eb3fc744fc5c03c674ceb3e0ff4d8","assets/ReadChecks-B_5-_GVx.js":"12440eed298de1460e647d1e70006a3dcf3b6c43113505abc36325be16e9afd0","assets/ReadQueue-B96g6NHq.js":"4d59faaf9efb3117b9f8e342184da8c9200695232dc963b15b805f859b5aa631","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Room-D45yG73A.js":"18132d1b2f34efd8fd118a0c9aace9b74c7600cc0949a580971f714285eb97df","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-D4Tqx_39.js":"793742f27338c5a4d44f1af3699f08c43f460e2c8366c3178e8393445bee565b","assets/SelectRecording-CaDdalbw.js":"325e8f71d32c2a8ae872100c6c7a2f08e3509c747f3034ccf52410b2993b803a","assets/SheetStudy-BLxSFkYY.js":"a9321f89be5689cfde7ebe49c3ad47f1dfd32dd511ca97199716cb8b5abf05bc","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Ce9UzazP.js":"297ca2b9d9a324f0f5cf9c2a60ff97d8b1b8384fb9b37554fecc35219a4e0a68","assets/arrow-up-BhtQhzts.js":"aa1d80e5905e7377385ead2403a38cedb69ff3239c7128b5434b00970615618d","assets/audio-xc0GFPFA.js":"a7d7d80b6a516b2fcea7e507f22f361fb73fd0396054513593eb6c9476962531","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-DmsIbiDc.js":"b0cb0b8f6390844f3c0464156deadfabbb8e48af71d33c15b4fcabd8fa5b3b72","assets/available-ZKrm2u-p.js":"1a4f93382187c2d7c8eb24a77a33e28f999427ae97198500705fc97d36df9a84","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-Cg5Z1AtF.js":"b8a3bec39e2457aa421ad06334e08e067c7d6169a30435d3f437da267c3e34e8","assets/circle-check-CgvePwAg.js":"aa35bcd9eac6d0add677ba0e7ae58b53c4bf5d66b47039ff9b7abd1c84cc767b","assets/copy-CWnqTsJz.js":"f0ef5af56c6dc3206200bab9ceddf15788463d13437a1d0ea06e22709f99442c","assets/external-link-D7LecmzW.js":"37bda313b09cd45b316aaa5323fc72d42fa5c44de974bf4b72df3d305034f67d","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-yWoNN29_.js":"c7d67f1a33a52321bc1cc4bdf064505d6891822be9ca457edf9bed1c861d07de","assets/harmonyPlan-BAOlo1DV.js":"fb0267c72ee6e41980d63a0f7a364b7ea9a7ed81f3872944f8cd9bde9c506b6c","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-2yzRNG36.js":"884f79dc55daae6590bac5d9ad9ff5037ea35bee5b396aa5516f341e4ede2943","assets/index-EPG_9bnI.css":"faeb18de3590240b6a1882590a57a2a4a4a5c574279c8fe9c05a670df65bf3a1","assets/jsQR-CpZu35f8.js":"b9f69a4bd9c556a26b43256b57bd58483b5358e7a14a934b44f1bc370ea6fe9a","assets/linkCandidates-BQzMS8zE.js":"04b82ca7cf71af14bf645875d8227207b200307f2fdffb47d6c0b2d4dc9a57d7","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BvKleB4D.js":"caab3a15b939a2aa0edae978fcb47a08fe03c7a013ef27aae948f6d1d203e308","assets/pairing-c_2_8av8.js":"4f97404f6e3f127d21c600a1882c76a728ce65a734de2a217d379721bfee24c5","assets/pen-line-ZQHndpDS.js":"a6489560b65a4e6e8f28897f48cda7f73c6240caa5064f0cce8369abb9517f72","assets/portable-sb0LpltN.js":"aa7fc2ad11b8c6e68bffe57e292ce0b29e3b42a4c73f4d7c43bdc583e570d6f7","assets/printPage-LidoRkEn.js":"c622704b2459586b74589ef6d26e1d2d62ac4bfd622a86699ffd9184a5d819ce","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-DxWKfYlZ.js":"d15b0f3dca0ac20b87b2eb119d545317eda19644f667fba11f14f993dd26b25d","assets/redo-2-DtiBtEHV.js":"016317aabf50f1409d4b2630946616e846ef42ff87a2a8e59d4842ad0ab4e81e","assets/repeat-2-C0DKONuL.js":"0021ba2c926d7a6e5aaacf9702c07230af594a82696ce8bf2c58790e296be67a","assets/scan-line-BW--1Vd2.js":"40a8c6fc2713ac76d9174d03a636531de5e5d655548fe9a3f9d8f34161bc57ad","assets/submissions-BN1hB6DT.js":"57d535ec44d313842d67552d52d8470905b16280875459a24d4f11b373bea265","assets/zoom-out-C_0rYmow.js":"a05690a2b7cbd1bdbf8147f4e29e2cc5b469ab526a91c6836a09454b0a52d051","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"14ca0419515056a57c47af52b1d2a5d395ad65418db3e73eb88b51aa28c3bf11","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
