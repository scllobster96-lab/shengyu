// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'08bde7e08f4f4d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BFSSBfvx.js":"d75b1840f35f84b693f03a45cb59509eca2734703013d78c3d20f174ba03cce6","assets/Catalog-DV7ufolC.js":"93846cf3831f5bf59658463cb4cbdd5b0002d114de8a5b1241c027edd13a83ca","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-C6FT_iHa.js":"8a5aa145b9fc4203d3790d7cdadaa1c8cca436f5701fd3f243df7370eb028fc8","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CfRpzTZb.js":"ad8ef2c07e0e63e180e007d8949b9647ff57a002d1c165698cf210bf2dd6f886","assets/FindRecording-BbkcvO8W.js":"ae0a009b7827e98786c1e936930e39cd29eba4afaf2e416c39b15e595d1e1659","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-zXRLiMOb.js":"5b4503bcc03d00704d85c456c5856e6f273dc84996f33fe94ea6c4dad99a0dd9","assets/Library-DEG3H8bf.js":"5c117fb04795504a26ee8373999702f19e5549ac498f166e766d9ad0d400edf2","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-C8NkM7o7.js":"c78b2fb22fbbb09306384975e2ef687a354a86a7d8a54710e83f69c94a67234c","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-CnSXhMIM.js":"2ea67e4531724487747da2f49865a5ef2b22aa58862a34ff0fdbc18b788a445b","assets/ReadChecks-BJ21wpVc.js":"6c47e192b8d69b4e7709f09da2984f5ae4d0cc0ed399c731b0546268c63687a5","assets/ReadQueue-BceBjF4i.js":"6691bfa272423e45670ce7b6016a785e2edb9763c009f6b3c1ecdaf136b5188a","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-NjAVaNdo.js":"bd2cde808b1404fd55b2f21a085f8e12d0c7e5a9d7b6fbdb90eeab14971bfb1f","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-ChUfPyO_.js":"6a86b50ccbfe76263de6a81cfa4c62a93400f3f8a9f1171a2edd00e4389787f4","assets/SelectRecording-DXB96SbU.js":"e30127955cf0bb547146f43cb8bd2603161d4be3580b8217bded5fddb1f56862","assets/SheetStudy-C3b_bW8r.js":"50be42482b66b58559118c92ab727272942806db51f8b17e73bea9e3a22a980c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Bf7QryGk.js":"654e3cd6a2a887e30bba7fb2a9b48846792acd2d87f24efe7f8fac3012c917ca","assets/arrow-up-CrRABIVD.js":"65846f26f7453828608a2c6ea3c3ad09f078369eb1daf49550eb6c7184815203","assets/audio-Wws4fVNB.js":"97796d0de7cb2cf97f1ccbfd0ac268181c070d22e00fdad7a546bd70321a8a27","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-sk7T16O6.js":"a15c7c0318ce2cbb0a21ced1c88d89ce1c66889903e27e32f7cfed05aa8f7937","assets/available-CaqOM9jU.js":"c0994d3081b38cf395eb59f7b2d5dbfd3384ab14575f9158eec2e63dfc2cc1b3","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-U5EG-Sfx.js":"70b120b91f0b06c26f8d1dd7c44270aff2d301aff5de99eb28f957a6aba7fcd9","assets/circle-check-cXEW1qh6.js":"467d53b96e03549f8045250366f7bfbbef7688c0207e38ec9840a6d1952ccc7f","assets/copy-CPCHuMYl.js":"d46d46580d7a473d5f81e76659a182cf6c593cf5b9816858c2e1344d676c591f","assets/external-link-B-2QcFvX.js":"1bdf7926bffcba7cb176aed05d6cbf00ceccbd1e0207ec68e850d1d4f733b95e","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BExr06-a.js":"3f8a9108e921608040e6681f05525920dc41f97b2905a0ea3613166d69938ce5","assets/harmonyPlan-Ck5bZeY9.js":"193163f7327b7aa1e4e5d7208236e7349c925c03fcf738a6401caaf6c2becda4","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-CyRq4x8b.css":"8cdcf73efed1422f200077dde96f27cbd6e83b6bac53e3709f5c9aec1e830cbd","assets/index-_jcuPaka.js":"e74cbaddc2ef928ec422683f1eb7a041251c6b8f94bfc5490931732eb3a28de8","assets/jsQR-DVjtYFfb.js":"03155af4c2a45a74084e038f75c3fb0d02d7561b0d914c5e3f8b050ef4267c3a","assets/linkCandidates-DSWT163O.js":"1713a316daa2b7b71302ee7a53b480e3fa36db464bf12e416615d2064515985a","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-GD4Ha7Go.js":"49f66daa302393e703da403031bae8e6b3441fed730df6ee3b07ca6ff224829c","assets/pairing-CRREkCx_.js":"719961f99da824ccfd69cbbb0b998e25acbec99933176313c9104298cf5c6822","assets/pen-line-B9TzcCJR.js":"8fac0db6060f48c3527430177d5199be1ff98c3e83f9e78f51b70fd2c2f3e2cb","assets/portable-DlQOU0Fw.js":"5d224f56c8f51a8094d9e9d7f453d5dfacdab1f12e150a048562c5b0cb5f73b1","assets/printPage-D98rWQ0R.js":"af62f8cfe346a0815fc71797e8c6c6a1bba73c7dc8364e9a2c8707dd505b0780","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-3TZWJHpr.js":"b5e83c48e7208afd4d3ea87f949e3a24d93dbb41a16e471d2408f67f1c6124ce","assets/redo-2-FngN6iNu.js":"d4ccdc726cde9de9d823d8dc7a5ae84ea4e3f8edfdba376cd80529802e98390e","assets/repeat-2-CS_BUqt3.js":"d7634fb7b97091f4189b0ec8038325ed06adffa5a3a7e44a9d2b69cf8ec77235","assets/scan-line-6-nABlnX.js":"0ca6da0706577742d94f2f00bf6f6eae96f36e0958516c57e3986abb42becccf","assets/submissions-Dm0LS9Yf.js":"0271ccc2bb4191bc2f8090ec802f2d69249cfe6c861d48df2df65a4947e2a1f6","assets/zoom-out-pqdiH-sq.js":"b4d21341bd339aa4df28dd64688b40bfb47f9fd78f6cbba0127a90e04e457712","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"ff595b415d5893c9b64112114b8a3a029bff82b4a5b864590785261c9326a42e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
