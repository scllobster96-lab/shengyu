// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b5d84486a69522'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BshxrgV2.js":"58c5fcde4044debfaea187c32ee0e76573fe4171d0234bfcd23eb34c6cf91791","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-Dz_p86QD.js":"8ce8fefbf069151deebc9d2ef6d84a25af10b989a6e1c99604135abc23248535","assets/EarCards-D22mO9hB.js":"52bf4ae84d1e3b99cf49c1bb257c58b5497157a330d4ccb156f8c3b54847157d","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CZoYhFgA.js":"8aa054d74d3fa3ff5a7610cc296467735cc1cfcc24330d1c2480fa8b9cf1abf4","assets/FindRecording-DSw83iwA.js":"2d131e4836401f4ddbf72bb6b9674e8af2d5ea584387cec62611c9923edbf2c7","assets/HealthDesk-B0XGwCJk.js":"534c39548093067fe6dbfecd8bc942b805fdc9dbc3dbaeada9e7a01027050901","assets/ImportDesk-CxATblFA.js":"825d4ae3c9e44530dbdc231c45acb011f769ea025f09821aee38ccaab1836c05","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-CMp1lxK8.js":"59c9a3e338bea4475ca90c36f954eff8e6970008f9f2c6123d3bdd995cdb76b8","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-BwQHyuxd.css":"ea4cdfb12954077aab4f2c6ff099fe59b9f0ccd0e011fdaebade93b0372e7054","assets/Manager-DCWeB17L.js":"dfe2c15bd5fcee9159a33b13b7fa5c3ea88e114ddf83fe284e7c862abc03a3e4","assets/PageDecisionPanel-BqU0wiU-.js":"3ff9af54a1a357e3ef9847e9e9d33545277655591c84792ec9b5fa60f88e8804","assets/PageDecisionPanel-DxPODfup.css":"2e65245a35b9d61e61b283f355494a3a491b4bc9984a4d7fb656db1def0e7d2f","assets/PairDesk-BxX_ibkD.js":"e976c1180841cd543801546a8dabb0d5a6f9febd501e0fb7993beb060b436256","assets/ReadChecks-Etx8FecR.js":"b3cfcbb6b65266dd0189cdf1a0c93f23f3d08a8c6d7111a2555c669db5cbcd80","assets/ReadQueue-BUvDJBQt.js":"51021a95905df060609d60117ee90856fc8812e3df9d6892138ad4bff3be2414","assets/RecipeHistory-DwX_q-Lj.js":"4e6926abf7ef328183a5fbdf1f1c0128ef7c41bcfb9fa87574e456f654f918c4","assets/Room-BfWkC7Xm.js":"ea1811a0c27bec4c193da5f91d22bfb4bde53d160f6347a241568a841c77056f","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-Cindk6XZ.js":"f41bdc4479990083b302c94924a8319091f3b0a9849500fddeefa6f46dc282a4","assets/SelectRecording-CxQty92k.js":"fa4dda6a3a884352c5fdc7552d5f5a1ab768cb6c67e2773b41772d0ddbbd6c1f","assets/SheetStudy-B9bD9dYA.js":"5621ee5184b7dc4433d1a80d35a6caca5f612c2d78da7fd5d326a42b7757a55f","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/SourcePicture-CLZY1Vu3.js":"4d5f3ece75430b1bd2bc6bf3178410d2304b03d94702c421e88b07375995960d","assets/Storage-EUVTTkCS.js":"1073afb7aff577e2ef265cb9d3317f9609439d54d521f6d0b2cdfc98b9b22120","assets/StudioHub-01JCr-M-.js":"9028d049e30fb401ca110c70af89b3539441480d9a5aa34a1127a96ce93c4a1a","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/TrimBooks-7bpyGhx-.js":"c2c57a7bbdc246e9b61ec071be468eb3d710ef204280c763409dfe97787c4f7e","assets/arrow-up-B9z5v4Gy.js":"e92cf021cd0a439c8b8ee93b89bc7fce4728cf2d1edc6a4b5e3240a98c7dcf78","assets/audio-sNTVWSg5.js":"e0b52ff6fe9a442ce64532136356801540caa0ddd377ebb0ca6d92020cf9a553","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BO4ScjkM.js":"b01dc59f598c4414258d3815917044c015f71cb5a8e7578d2e345486314f2794","assets/available-C7JiqP7e.js":"b542749744f005e0ded389b8de1fbafcc8465a8406b4feff1baf5d75345affbf","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BZt5bwD0.js":"b42528912abfe935a60f9c2fb694bc76cad33dd87b00ae7d7bf77e31ae5751e2","assets/checks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/circle-check-DgNqb5S-.js":"ea977d1b69984232cb0b94c6e8af58a2ca4ee33d7813697bbbfc45c92d304634","assets/copy-DFXa0qE_.js":"69c26a8d0ce0a605c80e96946af749c21cfbe6bc784613779330de935a486ac1","assets/external-link-DbSaQjhm.js":"7f4014ed411117b68d9984f59060ac2dc42ed0b26e72c16129d20091977d5d5f","assets/eye-off-FLrHN6B2.js":"479baaf2d2f61bd02f5dc7716045037d88176007b8008cfe4ca2bef1160a3d0e","assets/finder-B3LchU24.css":"ceb046e16f7ac9a65b1a78420980916c102afaed2b9b465ae690f0d67a669198","assets/finder-DhkX5Lhz.js":"2051b2abe79474d9c49e85b1adc70b2b597374411deb744e695b0cb1cf3eeb24","assets/harmonyPlan-C7JvVNFi.js":"00f20598bbc71b1974b7549a3c8cc189dc6a7c2add35166b11e6984d3d8aee76","assets/harmonyPlan-CpyAL6jp.css":"66c4ccf4116d88727657d8dcbbcdbb1cc7e1997f589b53ad7b65af519a80d3ab","assets/index-57tkO3dA.css":"408530a627a6a6e5d7f7120a33da0619850f819ff12ec130b97ceffe05ffa332","assets/index-CCyeRVyn.js":"12ff9c93e2878d4a64d19a86ee28cd53bbf34e3cae72f7ba2547e6f9c5c3b5d4","assets/jsQR-CXpMr-br.js":"7fa0bdf9ea2c230f42996d8cd868f795d42d35eaf66e554585f35487ac754deb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-B-EJNCaJ.js":"a8441247f12d59e5321ea7663edc1eca2d168de021c270461f4d15e490209bbb","assets/pairing-DmjcK_Ux.js":"3a0b0aaddaa66af404cbbcda698da91eec1f5062b2e05e82175b2770fc6366bd","assets/pen-line-_M_DPcvc.js":"bd2814e837bbbc68c8b9f1fc10aec060009f66756351c56929951c91ce350062","assets/portable-pMSbLn6c.js":"9593f355b6774b5eba1af7a1894ffb20587656272cad229baf2731f8a0bc590d","assets/printPage-iN3S3zht.js":"f2490a5f6046f8320a84c9c06cd6a74993f2ba746f240c2a97a2956b08790a0f","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-DVhKP6Uq.js":"3c9fe376547a3a1bb6eb219807dbbf87d129085898a41df4c25d2776b90b94e8","assets/redo-2-DH0OaBjn.js":"ce5e1d8232f725f7b283303486083f1c9ce4ccacf4bd66cab8c11b12df972948","assets/repeat-2-DptIindq.js":"a7ed6d2aff5066410f9470e05e195a39e95d9041a51a09d39ea72d231d8542ab","assets/submissions-B7rnTMpe.js":"f98d4a1650348b0cf192cfb21ad000de38b6f4a3047de8495a020728a69e0054","assets/zoom-out-ixnevfQc.js":"06e32b1f9c8c15fe40342bc5a19fc508d10f6d5d3a09c7b555f1dbad48b05db7","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"ff18b3a3abf4f2bc822a6004c53839ffde7d73b116ad130b981ee7ee2bf82adc","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
