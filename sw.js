// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'7c04a5c0249ebc'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cg9-lAEe.js":"cac7c61194e3184c82745ee4b83bda0e983f6e9f1982fe55dabe3ffd77bd956a","assets/Catalog-BJnmKZPq.js":"32e10da061c6614c06d0644e252e340d93b577e3ef81fb007a69e579eb33a9ce","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Cb2YOvan.js":"03bfa5d11606fe7ec0f078b00ab0507cc21c73b22bc9586f4932718795888562","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-By6DeABB.js":"411ba66c2370b83b88f223ef20aba1fb0e22712936c8f96e9939642c683c78db","assets/FindRecording-BlG-d9gK.js":"efa26b7f199207695346888abe048572f5b82b1d6377643783f08fc82af0675e","assets/ImportDesk-CVSw1AfE.js":"0b05ed57af5714f50d73278dbb05c976685c2c9a5e36d3d9b540163801227e1f","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CENp8QwL.js":"5950f2d6e1e09514b6b13a2aa204aa2dc05231f6c4c76105c60ad1d502ee2371","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DBqojE4R.js":"debaae1065428bc3d6efc320119b991bc3c482b55d82ebaf9d82b2de6210d6c9","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-D5E9pE3o.js":"219e6844d4bbde9b06d972f79a7595eebb1b7982a4a660e4d548d0cb3febd8ad","assets/ReadChecks-2hJIJyHQ.js":"c4e586381fd12d3ff3fa9b8f137b73c73ebccd59414b59cbaf64b12446949841","assets/ReadQueue-wLwRyQds.js":"50f40ebbe0e74ca75515bcb0eff7f55c13bfeec6a922ed430264e0fdfef99018","assets/Room-B7_dDwnM.css":"45594cef7d53eaee10c2cd7b0751407a577f137d22a8f687590907cabb09c74d","assets/Room-C239L9M2.js":"395fbbb3dc960835e01ffd844e5afea9dcf2a9d5a9c18789ea2ff7e17cbb1ccf","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DYWrsgEb.js":"bea03857076e5181495632abc779a923f989e90b71797c0be468edfb881d4181","assets/SelectRecording-CgK1eOCR.js":"51a77d5b84edc20613ba7f43d2e0ae87b22e5d72b27944f818f65373b2dc03b4","assets/SheetStudy-B6yOgPr_.js":"725735660ad484f8dbe0dffd6ed8314098993ce76a93c1a1fe8421fcc3438bfa","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-C0vnC9yC.js":"40d4b06f5413ebbd08cb5a50370ed26a7681a63a934a0b271592e31e4806b60d","assets/arrow-up-CS3yaxhd.js":"f17043433814c685e0ab1f9c54e0b39cc90ccca5215e3577157cbc21706bcbe8","assets/audio-DMJOkjR8.js":"c4b22f45fbd1fc53551dfd872176a0ed0c7b8ef1ce6746ecc25fa5f2bcf24fb1","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-By4weAXt.js":"872c722f409f3db65129df0f0ee011f0021a5bb28e0d2437cb350a48e5028aae","assets/backup-C3AvUZY8.js":"854e500f28a87e687c5fbad3c234c6c65cd3a797110d0a772285339c2211e583","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-B_6UxhGc.js":"1e510d755ac14513acf1bef8341738fd1f75e1c6eef28b6ce1dc4038dded5d5c","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/circle-check-DPLQ6PpS.js":"0f2ee9a684641f56ad358ffdc44db1d925e95d0c26ea5ca4f258135ad0d6963d","assets/copy-FLh1S4wQ.js":"6f232dfc3313f4a20fb793b839bea651741415752eaf5c39d1264829ea1317ba","assets/external-link-Bj0Us_Bw.js":"c8a55c09b0c872b1f7a390336c01f4ebcfff4551e9b0bcaf225fad9b53c9f31b","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BlOLMzHY.js":"57f0273d7de84bffee6f82ff4241934f0f56e95739920e42f5e66ce934b887e4","assets/finder-wQ-YjTLL.js":"25aebdbf3d164dfde428de8030150fe94b2c9c154d23ff6d57d0926af78c7857","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-DCzh7wmA.js":"dfb3d144a34c8a015e0833059c0ade7d722684ff3d054d62890d6c2d82316f0c","assets/index-B8Dluop1.js":"510ec45194ad4ea49b38bc2611d6863b9aeab06e2c8bed1071ca2cf41b95a507","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-DOWIAXLC.js":"45bc557d15736f1e228a493423306bd124d027d2faa8b08a18e9ba2b8b8c6186","assets/linkCandidates-SXsP31wi.js":"e79b9b2140d949c410093cfb4360bc2389b1e8017e4da68f9ba2250e6a6c67be","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DWfuZKIQ.js":"fcc03edfb1620f797b90cabd4acc9ce0bb99c46c775620f6b1198dda16119eb0","assets/pairing-BXUPuIQ2.js":"9213ecbe6961390496bc463b661e319e072bfb68db6158ae3d73fa2932756aed","assets/pen-line-BxkwBjtQ.js":"dddba06d53888ab0d04430d897d78c6bbe5a4ab110dac817a2ab93a50ce2dcef","assets/portable-CZwHvXLN.js":"0544de3911b1c96ef28c7f2850a756fdc9009a734485c9e836c5e609afc2adf4","assets/printPage-xbKA3b7z.js":"6ffd0ddb8ba1b0f05ff4260f642b46eb33e79c18cccfa97c2771cb160424e2e4","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Bkc7Nd7C.js":"4b005bf3fe489ea2689cde9270d3f3feadf9bc6d61918ae025e4be5bc7409cd7","assets/redo-2-djnWpHjy.js":"0fc11b20c5539390b72dbee2170c16f1f49fcd862eb063a477b2157ae141a15b","assets/repeat-2-qFbqy2Gv.js":"6b3b9f2b031b3c219fcb1f67d64248abeff75bbad05a5395113423098b3025e4","assets/scan-line-CY-2zM3t.js":"61c110b64fc37e71313d6b6283bb65dd184f7bf6eb1b7b181f9c6814a3991db9","assets/submissions-5Es0TJ36.js":"360f7a92d39febd06be05ffd01bc7b151a215d2dd1ec31d32f2dcb17b437fce4","assets/zoom-out-8OkFVm02.js":"c7673a16a465f4dc7f1ba1f8c54014623e57a5b06adf78afe031ce7d69bc3d6f","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"e40ab4f9791a994affca3e0e702b04dd2b832eb2a6b9a743257ad855e90ab86d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
