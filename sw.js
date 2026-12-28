// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'dc5c765e7defe2'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DWtUtx2l.js":"0de8e51906d6897e76e61d6946deabcae8b6ab9e5f993bc2e8d250efea22db46","assets/Catalog-BpSVxSDi.js":"cfeb8c6c027fd9fb49856ffa7f555e39b695f49511835cd3df434f209a0e65d5","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BtaMMqwz.js":"1ae76829b333ad8facfd17fda7ccd14c059a08b92fc51e543469987ccca4a8bf","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CNVXVlHa.js":"a065f36f4f436989a87de90df41251e2f419c4ccf090e537441a30ccd1acecdd","assets/FindRecording-C5WTxqP0.js":"3c3231fd0b715e92362c61564fa8765bc5335ff8d8b0571747699357e3850d10","assets/Library-BfR3Jr7I.js":"aef365886a727490eb4b339e5cb4c9252997cee2b6035c4a59d9fcfa2b7c826c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-BJH0IIpO.js":"781693db192bec8b0bb17f924747b876a8188d0a338baa47c6ae567faa6178df","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-v3Mw6HWk.js":"1af90eab1f95e574f25faa689fa1ea3a519f784f6afcb3ef9b7a69f415cd2690","assets/ReadChecks-WGJw09sq.js":"036e4886dc0995f89ec615bcd5923a60b6bda95b617c95a8f3e490c7d08c7b0f","assets/ReadQueue-DckydWC7.js":"3835c56a0c78bd4bc31621bec0d8f1973c68e4627a17beaf963b176100a7c9e6","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-Cd4j0OF0.js":"e554de7385868daea37123ccd870f809829e4f11b9e5e72989f43e7db060b1de","assets/SelectRecording-DoiV7_rK.js":"3a55181e2c17837fab858dc8c9c7f6593da6e748f8b5741e2ecf3ae96ee42dec","assets/SheetStudy-Bofy2h8p.js":"f27386f6368ea64606bfe31b19b807aa2bff65790a5b786a32a00a5c6ea35588","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-2V6vY4gH.js":"45323050a8358472ec7e6234c61dfc83c7d413924328edaddd117478f1701a96","assets/arrow-up-DmyzBAWf.js":"f816dcf27dd8e86832cd5be4f7509e1f8a53a7051af81af7d1d568a1a4941fc9","assets/audio-BtDjnDfV.js":"656459c2d4244b4fe6d75af3cb224ec67846d9a76de4a924b16d4687a75f8a1c","assets/audition-CGBEmKSr.js":"18ae84a68ba21adf95f21355d1988ecb2079920db00c56735f0aa19cb7cfb6cb","assets/backup-wLOwAwo_.js":"cb4d74b37db0212c9f38fbc70e9c5e4ee7be3c0b009c51d93255448956ef7e24","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CdiB88hZ.js":"03d24092e94f8b73cb5e30e72cace642ac363151faafb8c1f7ca93fce08b1442","assets/circle-check-DuQiCCpR.js":"c37c6caa396f4d9098261cc8c238bff969b57458f4e60a44fa991fbb24f044d0","assets/copy-CQ6kIbuA.js":"572b4a8ca0debd5721ad07b7358a183da36aa78cb37d2f5fbbd9a66554b476f0","assets/external-link--P0h_FiS.js":"4c2292149491f3e61a10997fdd75c41e6ebfd0768095b894dfbda2054f6c2494","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-C38cJC9M.js":"54c099a8841e80f04ec54777686303c2cd6a70e28d4bd9ac79c5ecc2c1fe880f","assets/finder-uMHhnIEG.js":"cf0cd9c97696961142ffe85ff603160b1b43e243c796daa1127a11a0d8ca22f1","assets/harmonyPlan-SVuvr3QY.js":"da7aae57db2483487cf50477712d37572992adb911e4158905f2c785bd289b76","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-C8nFhQET.js":"d5d30c8cc7f54fab245ae238023c373b0b979fe1507b08d9d8e19f055b31524d","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/jsQR-SIUHACTe.js":"9f36775176a44af0cff9f973dae27b2f896fd535faed50ea38777fa1549791af","assets/linkCandidates-CC69r46D.js":"c23eb79f14dd2ec11931430cdcafca4fa09a6e06c6635d59d0bf2dc72730fb18","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-B_0N5Tqt.js":"344ee344d65086b6443d1c387a22c30ef7aa78ff3443fd9be8e7c5b7586f082f","assets/pen-line-DQ8vuCAx.js":"5d825948a55b978c08a6b200954375ab91e0908d56e0ea83bacdeb6c0a7e8ea6","assets/portable-DMLuwb8U.js":"c9536f3e4f8ea1b40528519b649a61d45900f8bf41fc47c0b5c941add03e25f3","assets/printPage-WTi2UKmf.js":"b13518875d35f4f765686ca9e8841d3e075ee4ff517fe4da8ae47d4c5af44850","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BkJiu6XK.js":"6fb51355125d56fb9a35864924c567472e0e65679d2b9ffd48bfb7beb177a10b","assets/repeat-2-XuIIJq4S.js":"0a57cf92bd46ea5dc84055356b2ea67a2657cff54791f2aab66dff8958e9cc73","assets/scan-line-V0qtzeqA.js":"daf3aa7f499ba990360943aa06d359819beb60b8d8d067c2297838460c9dd0a1","assets/zoom-out-DLeRLfy-.js":"806dbe4c09ffc8255967edbc64e54196461f4e7177a07252d924469168f8fb6c","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"996b9a3e34cb2fa288a2fee96a9d04470028eb281866d4a848e06791f216280b","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
