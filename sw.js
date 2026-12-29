// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'4cea5c4bf97228'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-OmcrjNjQ.js":"99d9ad4876801a532969285d18428727ae3bab073583f6a511286458652d2015","assets/Catalog-BVurNyLO.js":"82d3eec55ff4eb60cd50d733f62e31cf9488deffd54120bfdb199a7a9bf955af","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-DOQOUJ7b.js":"d19da369b105c5ab9d96fcb5caa8a499b98a7cbc85f2f8f00155bf5d2c3e56cf","assets/Edit--VGm9B-o.js":"a2cb57f84f7116e6f5b2bb26ec26a890d3109097cebb9058c3474461842c309e","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-qqbUspXz.js":"538eee26a3c7d88d0ae79de5416d8f2bd7dfac60fa0a8f5a6146701d695bed51","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-gebi99aY.js":"dff7557cf062ed0f2e05d5b891fd3eb9a6d2f3beb862cb228958f450f48554c2","assets/Library-CQWlYlPH.js":"12bc0166500ace276114ea67b3ca8433b9f9f5447cef0fc7be52c328feefd021","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-CW0gFh43.js":"816cb79d84db280f3ddf5d030b07f4572e62d7b8447215aec6c42b1bc3b24f33","assets/Materials-BdvF26XP.js":"4ec100a167335a76017e506342d3f88fdfc247ef19752ba3c6c29c89219b7763","assets/Materials-C22LXA6v.css":"e88f4621f166189399ac64e9790f7474e3aa3eca8de5d89171b7289aaba756c1","assets/ReadChecks-BF-4cLWm.js":"ef9f34c20d59596af7c642f0049a96a4496a3f9faf40a53b0d6387d0861aeb59","assets/ReadQueue-Bu7gHmN7.js":"c71b61358d4244446b3675f46d6394e7f05f5681b60b7448c953e9906ed8bf8e","assets/Room-BOti6RI4.js":"0d904c65da5295e93acae2e8a9c399cd8f46228e20c9f1c68c02c5f2666f99d6","assets/Room-Dl9lz7Fz.css":"a29dd502d4c8b63d8c26a090a9df8fef80d46f9917f46f6323890c5a6aaecd6d","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DPH-TTJC.js":"a44c8e1b80465e0a247bf45c1adafd6ed8eae5bb4f81ef0ff332def9368c6d09","assets/SelectRecording-DJo8XDym.js":"43887e45b3e7ff1ad466237450dccf9e8f1ba5c90d605e0b5ae0c228aca2f370","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DlbsBDxL.js":"396996d6ecbe55ddbc9464111176520820ef7483c293cce0449b85e4f1769d7a","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BMlemC8l.js":"c007c615f92516c5008ff3ba7aea57ee7786baf1cdff1b6b9cf3683c277592ba","assets/arrow-up-CoHFVaJJ.js":"cb5817e5f06628a6dbd4d528f797987defdd1ac83dd5b505ce3869364a3af6ff","assets/audio-bt3pSVcK.js":"faef49cc25936cda77556162622e6d7780534c2100f7bad015408958809ab61b","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BkfN6gP1.js":"0f4216be435a54d27766de583faf6a8f57ee63b3dbb5f552bee8c04c0cc1aa11","assets/available-C5fquvhB.js":"24f144e7eb8cf7ce5ef86380c98a0620d34a3077129ea05ffc95835860232e14","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BuR0T6G8.js":"1ddbb7786131a39cc750fe5b30e2e2fc43c25d20330d6d7d85abe0694e425d8a","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-B5levrbV.js":"f11db310c5e6963bfc7448a28d32875f58d150e07acd63bf88b6fed0142ca8d0","assets/copy-CTiFdT45.js":"ed0e530dd53ed17923feccc8434375c67e188a908b0389b16ec158600e030081","assets/external-link-DyQ4pSx9.js":"0425b5fa967984c87755bcf62c020a0b8621da200a30275e7657ff210f35aa51","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CHL2iCXn.js":"29f499f9e0dc392eb2365a513c6de9f4821030632bc4601637ca2b34aea2ec62","assets/harmonyPlan-C_MXGsLn.js":"dfe9510b3e38353792c7462a03e140e12165362ed63b8510e38cd5b07f293030","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-D2BMjQ2e.js":"2d6de4b5d901ed7c55ff4a9e4dbe146d7180cd13ea0b7f1a155a0c32a6ea27d8","assets/index-EPG_9bnI.css":"faeb18de3590240b6a1882590a57a2a4a4a5c574279c8fe9c05a670df65bf3a1","assets/jsQR-bRjeOxfA.js":"702ef3e05506872cf17169b9fffb5dbca6acd5438684f7578a8e3ee6ba82455f","assets/linkCandidates-OtovWX_G.js":"7cd683cd83d497e9a14dab6f65dd91d7d329e182d9639145d352fd44534a98c0","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DYvf8TU6.js":"ebffe0259484b808f0a6d23cf28b8478b3987f30b80dfef846a655c07aacf0bf","assets/pairing-DPcXMHdO.js":"001fea9da155134cf7291d96d94b72023898db6b3efc79e1b8de63ecd8bcdbe1","assets/pen-line-BA7KxOTn.js":"ef27bc8384a0f447bdd8639659df0f46a6a1475bc06e68b90fc10de129d20309","assets/portable-Bi9eqQig.js":"854d20769209d60bb8e0ebcd5a9cc4382f6b7405ac75de4384d337522c63bda7","assets/printPage-DauYX6cu.js":"ee76e02f080521de1b17f8207d2e2ade5a8ea5f27f3d389056fc95ebbfbf4744","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Dtv4axIW.js":"f97f08d72603595ec37eaa220fa48ca23e2940460d3e4475a04d82bd7332f52e","assets/redo-2-B5ibFM3O.js":"7b434bce3b6a85492af333ecb2823e4991319f20c48907c95ccad2222a2e3bb3","assets/repeat-2-C_33cCvZ.js":"d19743123fb7cae4ef085b2926360cc72a86ba741dfa3942b3ac0255c98f3414","assets/scan-line-DBKdD5Bl.js":"476ee285e22e11a1b103ce246a1581cf43922ffe072e282cd787045d2ef8492e","assets/submissions-CfOVOieX.js":"42a5b6d17c67dba2cd6107df3097cba0fe671b29a0e389a9256b43fc6a1ff54d","assets/zoom-out-eJbQL_bu.js":"20473148a6f4fdb3cd4f8099c6b578c77f237f85b9bb94fedeffe64a48d9f34a","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"d0c35897166e56207202fb4822c40970ed2b8b8fae39899e5223da998e5c1bc9","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
