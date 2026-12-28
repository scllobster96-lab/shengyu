// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'44ec46c21ba4f8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CMMjL5Jo.js":"371a5babbc3f279ff30b2cd6313ce4249ad813932b57f213e236d479b31d9e51","assets/Catalog-B75OMowA.js":"95b1c99d5e3db739d6631a5d2ebfc3fe019a60cb4b7e53a60b974d391587f6af","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Cu6SooxG.js":"ab7f01f5405eccd749b9a4c13cbe72c143e5f27f152f0098ea1b23cf0406e806","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-C3O-olmE.js":"5accac7ead96d3a3c04991098dcbf1e00721ba5ecc0ed6da486114835c5fa80a","assets/FindRecording-DudpONmU.js":"76606853f029977fc7e0b099f62f1795d49c32859b679deb929e0fdfac2bebd7","assets/ImportDesk-CgedLyHS.js":"9948783807d3ae4e60f7d24fd19d05441fe6bc99e3074f90d0fd4a8aa1a28667","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-ubtqXZ3m.js":"52a5e992ead6bf5bef9a4ec7df7ef10b03c817cb870898014bed4f69772f4a53","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DhhCweCM.js":"f0a53c1fa941476f93cca0bda9b865ed42c84a88dbcc70a605271c13a68c1bec","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-CkkvkYMa.js":"8a790d8df23138406d1553a09a95857d94a5a9733629dea4694bb49bd8e9eeed","assets/ReadChecks-CyByw_Vx.js":"93c3bfe1037f3fdba95cf1cecaae67ed8d0b3a3d669c70699abe513a4d93b9fa","assets/ReadQueue-nTB8YTz8.js":"22368cba498c6e6e550f90de4b7d330597b20cb89aea2e1a1c1248a9a4d3d0f0","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-CT4jm95d.js":"b7ad0210120ff38474a4fa3efe4ce35461b65116a918fc1d84c1803a1009a4c3","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-D6ntaQ28.js":"68e6dd4adfdd6cb3f108490ca5669276c1e1e4982cf178cc56ae76db656d936f","assets/SelectRecording-IwU0GxFW.js":"e82e906919c0ce130fb03f7aec5245fa8908e07ced420532492f7ebb1012a98a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-YYz-TJmj.js":"6ba3c88f2bd023e1b84ab07bf4e40472b0d4905aea87fceaca28772cfc973d26","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-eWjMAq3m.js":"20b6a59e6befe79ec606c797a70ab9ae288486ce084119532c11f650f2f82bac","assets/arrow-up-BC-sufMs.js":"ef90e1179dbe281abf51af8e098276ce8cb757ca4a5b42737a75597e30b8a99e","assets/audio-DyNBqMCV.js":"88367e80f9948943e32e44e10bd966cb36842f127fa604f88d0c2a94614e7b45","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-78njdEZZ.js":"ca83df91102c0b1f897331a1cf6d374935bf49c24d19c4fdfa55df8cc038c38a","assets/backup-DV2nKO2b.js":"2f20718a8b712245eb026f280b858866443a1344ec1329cdeb258bfe618a25a3","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-pxwB-r9j.js":"7433c9dbe1457a3f867adfcb75985f8dc893ec641c8d8b21ea3f3acb843d9c97","assets/circle-check-C0lCpcJl.js":"f1f6dfc0f8971a4a1a7a401fc03acf1777d493658e17032c178ea5438ff06e2d","assets/copy-BseAUkJn.js":"1a104c2e10769e258167fe1d5821e4b9ad39f707a5435742f9efec2d17eb288c","assets/external-link-Dnhx6E39.js":"7199231262654c360104c71b7fbb9b86ea4d88d2f6e89b1de879e6cfc479eb23","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-AEPetmWP.js":"afdebb63c2c64d85a61597dc5cf64a7f5583f0e9c3f183d8d5323a449923e0e3","assets/finder-DbQFk-9D.js":"87156f0bf123a669eb798e9fe02389d275e52f6ad7493b73043cfbfc51435cf7","assets/harmonyPlan-DTFx_X9i.js":"73b2efc2ba5a48cd2ec8cbf80b586e29fd42c0ae6e0dea1d1cd2e75dfa466d89","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-cwuHllyo.js":"fabd95b163c0204cbd1b754748aa43004b90ae11ac3b0a20652351b78a9df178","assets/jsQR-LBpbrkTN.js":"b438c46c9265691075ffa5e8bf04dfba5b3f983b631490376f6e72f3e5f46eae","assets/linkCandidates-Cy1P6qc0.js":"6be3ac844589770a86ffef26bff266bf981e864f0e815c1f4bad3a096791fd5e","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CYNAZwlm.js":"f383b0fce44747bc0e19522a08b15f62140fdf46770f6a19eb4fc2d63a9be280","assets/pen-line-BVpXU50X.js":"385f50ae366d428cee0462a34062248e2967492062264f4bbe60829dd7b51bbe","assets/portable-DSkW8xN9.js":"0009c6ec19541b348eff904d4b27118adb953dc2fcbd816912f576b713f60aa3","assets/printPage-BsJn7cOo.js":"f336cf66917f11041f463387bb07c9bc90f3c1efc7d819b58673506f185b1cb7","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Bzm0Ybtc.js":"45ea46399bcae3e488f41c818ea936524906ecce38385ec6961c08e1fdad9853","assets/redo-2-Dg08l1nI.js":"435a435b2c19e08326e1389ec15fe6dbb372fcfe44c786d8409edfd58709cbdf","assets/repeat-2-ADqx4f7m.js":"4b4ffda1a3689deaab6a897e2b62bb26fc8bbd2541a1209b1a4c222a8eeff8d4","assets/scan-line-BFp3Qtey.js":"da9d67350e7c7f66e4ebd8b16d1fae72e71e03df77867e47ee0ca03a58d463f9","assets/submissions-BoDFqYEn.js":"10107f7c2fbf61b3a265f61cfabf16c026a5cbdb1e6de097b5e0313f61623f05","assets/zoom-out-Cx76KCqC.js":"e5e547bddc7071b99ec078087be07c0fba66ac0ab664822976f58f163eab687d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b23af4fe7f731945ab82c368b524796af4bd36faec37488e975f4e110f9fc0cb","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
