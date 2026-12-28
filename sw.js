// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'9f6d656be5a4f8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-B8YPPixY.js":"cc4f35b429f1b4df0631b6c47a47be9aa26a083db6b017036934814d93e52877","assets/Catalog-BQFd5hcz.js":"18bf25a716e5c9eed5a6674bc1963a89079fb0d7530ba04288110d8f8b337075","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-bvm9IXqM.js":"727367b063ea0e3755855d4114ac77b327b66254227e8911ea7165fd5d40997e","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BoagnbZd.js":"fa36998558e6f153d0196d07d9adbd2d385f74256520c17a4e8436538b201767","assets/FindRecording-BEOgnH_e.js":"c9ecd46a833bdc0c0d8d070fbdced9ee8cf6ba1f0bf1ad4e3aa21c7437a7e4eb","assets/Library-BvgGiDT0.js":"7d3e06ab1f0e24cd114698ee81ebcbe93ba47e1f0f81787f13165fb7143ec2cc","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-KYFLWTy5.js":"538a9306211d6dcb2b3d4cdf7a94e8267f2a706e0e42cc64e12844767150b36d","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-Bk44dU5F.js":"dc6829a7dfbde3b45de4ccc4ba3651db8ae8d636f76b5720079f52e94180d999","assets/ReadChecks-CRjqgTQH.js":"2c9145792d70d5fbac77aafc30aabc6b4baaa93b566dd6d587a9f749a2ad8e89","assets/ReadQueue-DZceWFml.js":"983d704c3869dc2e452b06f1d96350eadc4a4a6f4e9bad0f40ead12500dab4a2","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-C9ayyfXc.js":"7d7c16ba840455cbc7883fb850f8ec65595dc6587bc737d7788cb0c3e85eff34","assets/Sample-C5FP0p-l.js":"c776177953ffefa9abb431a743f7b25420e9f499bba9bcf08423c4921e0a99ca","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-SMiKuBV5.js":"41a59dc9b2ced8d39c414b22fd3ae6097615179e633d89d0e6a090a7cd39a35a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-uhOJdnW7.js":"ff5a9c581e939c1f9477248159521241c03f0f3352001fcc79d2d7d1eeb0d830","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-pzZDUf9J.js":"46f927a981026b8099c751b218c1af1704f8078ce28dedc25f7c3888adc50a88","assets/arrow-up-BoJMhVGF.js":"cd30d165388f7d4c20f076751b95202b5596aeefead4bc68ea1749b0aecdcfba","assets/audio-Dk9dN4jP.js":"9ca120b66951467dec63c7c8d51cfe7b685ae7d65cf5cd5f2bb58950abb97a81","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-DFMWpro7.js":"b4d680b37750b1193bd6d54834ff162d2987fd8bf9de551d0bcd59c576acca46","assets/backup-CLPQh9fS.js":"503ccdd3cec305870d6db157018f3bcb98655a0c047df475e6e9564a582f1db5","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DdXXvxAf.js":"34c45dec57a1f392490b7bec87bc7339067a7a4dac32ab061baa4c039775cd2a","assets/circle-check-BefzgXZ4.js":"ad0ddfdafb8b6c575ae8723eb084670301af6998aed90d56ee40e206028804cf","assets/copy-DnnZbFc4.js":"f0968c9613ff0fa6ccbebda97e72324622d1de1bf2bdbb01a6e5ff8ce6ebee47","assets/external-link-CPFppiC7.js":"e50497bae430f37b1ef2c768a4a119af3ba4803e7ec3cee1cf907565d8446d6d","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CJnQbUFS.js":"ca02cbeba8b9d2d20ead89abf94b7ae9129a30b255dc4900155839101311054f","assets/finder-Ch4V4XYq.js":"e3edd724514cf6393fdf2a7f99b2197ce2449c5ba2f4f638010f363c2339ee8f","assets/harmonyPlan-CNoyXJlW.js":"604d5a8fb4a6ed26373314f8a960503fcbdccc1e609fdf1b06712036a490f743","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-DFcmoKWj.js":"580c77bc14e411919bffa36a0a1bb5912fd03e5bbb1f2fecc5c68baecbbbf2fb","assets/jsQR-DDx2qX1v.js":"ac938b9b2ce284a45752aa5a42a2d712d9846bdbdb60f0b892e731a0f61b7585","assets/linkCandidates-B0bz2FyR.js":"0ac6ae16ab1a82fec024589a3032ca48014316b9f40bd2bb058e6c0ccbc431fd","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C_t5XHPD.js":"a72d9a32ba220172f80598b500cf2372902f7fa43feea6368c6559318e70b3ca","assets/pen-line-DD28kdgV.js":"be98a53b204acd8a32f856400c4cbc9b4464db5e5ba1c519b218948a33393230","assets/portable-tWOLQ_up.js":"c8ffa2677d6057faabb3d29a49133ae6cefa264fe10f03d3b1e337fccf3b0c60","assets/printPage-Be2zQb5B.js":"5365aa3522aee357ebdebcaba7847f5136f001c344279aa7c765d08f1bcad1bc","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BneyRK-0.js":"abda324bfd11b7ad8f7617a57504f48ded831f4a0479989ab44e71c51d122f7f","assets/redo-2-DD1u4XPd.js":"0272583e07e1f7cc8a4a992caedc4c1bc0206da6c8d06bdfe425eb377384c81d","assets/repeat-2-Doq5qnBr.js":"1d8d802dcb77602b63e2f7ffb2ca2d503475f5f292f700beb1cff0e08b526956","assets/scan-line-DD_KMhgS.js":"c38a3835b8132eff9154d44ea353677de43439cc16afd54e559fa1001d6deb34","assets/zoom-out-BStRGj-1.js":"bfea7fe99b7614c742ca33b506f3024176e1347cb265563468c29e4152ac238e","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"ffea0c6d9a554c7d0313115668648689ac5814fc00cf38b9465498ac9af04c76","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
