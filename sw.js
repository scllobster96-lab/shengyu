// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'2e3886e431af20'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CsySfLeM.js":"0b3658f7033a843e3d13357ea822d36c4ee412ec952c9e397f7fa113589dbf6b","assets/Catalog-BJ0Qmhnn.js":"db8b5d084ffa73e02aea80050c63aa798b10f9f7639394859091615f2463a439","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DtFqJd-4.js":"65b8ac1ef65ae668581a453bf23625d551fcd8c1493c76acaf858c324f8286f8","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Dub19ILa.js":"d8a89d934c8a40370e06f7787eed8446b7a28723889a50059cb0ce5c98a71af1","assets/FindRecording-DsR8PoK-.js":"02b2c95c991555eefe2a02a60552f31f9ea7c7d28b9cf117fcdf35bfbe422851","assets/ImportDesk-CG1N97gQ.js":"e5f8cf375622a7af7efbf7a1829140db9a176921bb19c5b5192a031804e0a178","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CRPbcY3T.js":"336fea0216e96371525457d2bd2cef8e98558535bd2f3dc635bb454fb0d09eaa","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-BLbWiaLi.js":"179bdfcc0ce6ef908d010c8b74913f176b1da1f3951999cc26b4c7f2064670bf","assets/Materials-BK2DdAm1.js":"efd62bed4b18891c591047abc2eebdd6c3405b898d786d2b24b1b57404c098b0","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-CbAVdI_t.js":"1440db0ab4d32aa914eac675588f1d7f178b87708ed87d0a27017144d74d0ccb","assets/ReadQueue-DYPg-XTB.js":"d8bd9befb76e453da65c5d6fa6fb0cd10d05f0055325ee08df94d8abf7f2fd9f","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-BxBuunrV.js":"e57a321fac964d7a978fecad48a41b7269e9c123a88e8bcf8fd54c5173f9424a","assets/Sample-B8dwzPCV.js":"791724395085627ce42802150efa1b86d496ead893c0850ded686137eba0a510","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-CMH6c77H.js":"c21229fe513837af75f9c6c71a1aa5197ad6ebcd08b719ac4ff909d72a71c62e","assets/SheetStudy-CkzybOLC.js":"3e998e266a17af023e2051d0d8da3c988eecd9c4eb38863ccd589d524a36e2eb","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BeAWyDcD.js":"b2138189dbc3c202c4e581d5d31b48176145254b7e65d64f0453868349cb89da","assets/arrow-up-CdWTbnP3.js":"d86c37ca3177b3e7e6e92009271ff3aaf7b6378437015f3aa3b39e58cc02b47a","assets/audio-Dcz-FB6U.js":"6097e3fe566f4ecc3857035b82ff5ceb9dd100ebde434e0e9514ccad934a7624","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Hi_3OpQB.js":"c9f4fafee41c66e491697fe1beac0ca7f3a3c90c98255f751f621cf6744c0d15","assets/backup-BmxZCjmW.js":"d619bf9b423ea098e7a7ba5a9cb1061d476029a6d20fe4d4c6fc335f5c91a060","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CjoCTOgw.js":"5eb63e8205fdde3e98e7da4d9c43b3f7f960a90707ae4afdc64619be54875cf0","assets/circle-check-D84ofqS6.js":"d919aa919beead92ff38f1bbe3714206db821c915fc1a1e0480977712f905456","assets/copy-uF2k76_c.js":"149312fc853e87b12da805540f389583cf41d705bcd8df8f89ab12e7edcaa5f4","assets/external-link-C9S1wber.js":"c92957e7ed98cb690bdb1de26e639c50cfa88b98e054200f28d321e3d6f9370b","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-DTrf0nK5.js":"adcbe885b97e104391cfd7d13b44eb0cca6657b8ceec7b2ddad67b6cf92b89fb","assets/finder-DxGnU72z.js":"2b231a213e007062a6a78e660fc82dd0d30f95464fd9d489cc86a47b2b2e46ff","assets/harmonyPlan-B12cyhl_.js":"028d0fb0d19984af62fbe8d555a42a0cf7bd7357786c03fa445ec35628f938c0","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-CM9P0aQO.js":"56d377d7997314b87a58011822006b1d5e163d377c5f2e14a9f64eaa2583eff4","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-k_qlxlhr.js":"00600471a9c486b9266128aea090c29ae4f1c792c0f043598d0df4e27439d1b2","assets/linkCandidates-CQC0bMIv.js":"ae2c83f043dc6e14d0e7c82b8ad29898e1e19c6daa01a55cd1d25800edee153d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DoDSyahc.js":"3ab35966dc2ab7fd997422fa09c24b606198b632121f023815d1cecc42d4e9f7","assets/pen-line-CfyekIDZ.js":"33b9b5b70ef44294e98096bfe334c8bcd9190145fa565c3f6dc1c2ae9b5d8e01","assets/portable-C3d6nBuB.js":"639a774dfe1405d8e68d73bfb37717cff587a54a3c5f2b3de2523c9dbe962d25","assets/printPage-BOZ-ZGVC.js":"7da379a852bc623b14a9e523eb27ab9c71f450fe4320b39c4db35f495959dead","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-zSLb-nra.js":"9cd873d0ab776c4e5e8966307b4c4ae48b76cea9580d4d9e2938fba990270aea","assets/redo-2-xkzNNcHM.js":"98faf59225c28fe3dc644fb36a4540a53130b5f476fe20dc1357fbbeeba9e9a8","assets/repeat-2-BywFs71A.js":"c78c2144cb4890eabaebf42742783d988a1d2c2275f1f5759fda6e7e5be36ff9","assets/scan-line-C3Q62IuJ.js":"b64c03a27e5cedb7d5810795a6114fcea947fa04a4a170380dbe94a9bb9f1c55","assets/submissions-B_KT1FLn.js":"de361fdc2f98edba176c298591d05e9ec2d55c7ddc864bd721580ae34f8d7922","assets/zoom-out-CzA-_VhR.js":"debebaac55fe75075988110d6ed09e601b30c427cac5ac47c0491ed5dea291f6","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d8f654c69dcee4b0f68b8bfce3f76c3dd1171569747289327061f062fee9c9db","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
