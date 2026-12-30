// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'aafc0b51966bc3'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-tQQN4vIK.js":"969490ae6dea2ea9f78c66bb7740c56ae6cdf1862b342f79d3b5fd5eea4c3a3a","assets/Catalog-B5__EOth.js":"31ed305007e0c733f7d2325585b1ba32cd3a876810c65a9a0987955646270df6","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BFro9TwR.js":"29e167ec79b76f89645013bd7d89367b599a2d9949ada9fd4daf92b62f1d51c9","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Cs6jF0mf.js":"ea4311973856c5467617a325f2644ab12cacd78b66248944fa5bdff7cf25f5bb","assets/FindRecording-BVHQ3IaJ.js":"a9d12aed1a79dc352caad03f63bab83048a682a629f97911c1c1b3149fa22cfb","assets/HealthDesk-DpAfWQah.js":"98a5732845d669de0b604ce91c4e884cbde977e1ee673320c63c73bd97d4755e","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-GTIhPG46.js":"222d4208cfd87593e16d2a94e9d1cbfc52072d3696f9b49fe7d0ea10f081c294","assets/Library-DZQ6cmgU.js":"afe5f77529b16b4efac1069a8ec6fdfce840d9013877e785c690bae74fb63828","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-DF_Y2u3J.js":"fce7cf62050f644188113dcebd407419e69d1c6d0fa2b965a407db86583a7374","assets/Manager-SYrSQ5b3.css":"5ec9a8e11422a1ef14369036375b073f25cd34d9ef69ca464553c97e2cf5d83e","assets/PageDecisionPanel-B8AKo7dr.js":"b5b3e968d684847153b9992b20b8453da0b8f384f01beeb7842f7a021d4b3832","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-ClIwbBOo.js":"302127c4fe27529161d326ed8239051781390832aa7039a08d7cf1512cd3ad66","assets/ReadChecks-CAGRFoAE.js":"619206de33816aab10396a244516cbfc4777d4662e21a631df7b9a4e240d5526","assets/ReadQueue-CQ3OSoHl.js":"7f5df7179ace6f74cec7dd4f212ebb69d5b3afaf969462e7bebbb8334db5254c","assets/RecipeHistory-2h0X0YjT.js":"efd736dfb4f2c8c7a45bec703f8282c378bcf55bf3059c1b062820b6167ece71","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-DLLgjOlC.js":"6d7b4af91e0786b7459353352c43ccaa212fe26b022c41baed922844c3a539d0","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-ZJDnrDsn.js":"765fd097118898606efcfec292a0b337610404f41220f76d42eb8e4194790eb1","assets/SelectRecording--SaVvkQw.js":"0a68218dae72aec7b90cdbe31e1a174c9f53f6c3d8205b47419e499cbc4720dd","assets/SheetStudy-D9zmJz4d.js":"38e6791cdd7b6a29c45541dcc8b01b489e1301558ded11758f4ddee7b035e1b1","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/SourcePicture-CWkuTGpC.js":"a3a1948b226e47a4a1cf9667820a3e05bf0869331c69e1e925c1ea023df0a4e6","assets/Storage-BZSi24rG.js":"b8142d7979ad9194ded82f0d1a46348ddb78e9dbfb83e49b2e39755cef6bbd6b","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-CGnwSJ7l.js":"764bcda4a82d1d08dddb44be8962a5d2b79d4c58ad66206cd1c34e95c9d31533","assets/TrimBooks-DzG5ASE-.js":"e3b78bbb868f8bae3b989fcc54bc416506c516c227abeee1f7308e1b9f152531","assets/arrow-up-BpYtr-OE.js":"6f9f5b13e4dbe6ae78d792f8ef473ade5c76231508cc5fc65e4983026c129de6","assets/audio-V9tusz0r.js":"9ed9afc65d2ddf86e777045ce38b021896d9bbbd1f311f07d01b5e62843ca919","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-C8jPEvHU.js":"b9f30162630f4b8467ac7999a17fdff9bcbdf2c6f0752c06ddfff64435aecfa4","assets/available-d1aLL6OP.js":"2a9b4eec29390ade4beb031345ddcba5acdadf7a90d1102f2c269ef6273e22dc","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-C3zVrqx8.js":"afe199e59fca019ae54d41d188e50f67f4535d1a50a4defb7477180441e0571f","assets/checks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/circle-check-Ddj0p3Nl.js":"297fd5de0cfaf8d74c3734f1a1f575d58a097523d1d46c1ee8ef583037c72018","assets/copy-DCbi8zhl.js":"90d5f868fe0aae45412ae7e7a85c9d566ec1f62f4927282c256993172043e4fc","assets/external-link-79v3H-HY.js":"12f9c89fccf60f3234606c547c38b870838d06bc613e9bbbafe950ec0f8fb96f","assets/eye-off-BEHyxh2Y.js":"ea5cb639fa3e969eb7942924ad05134a465b96c85e847e29fd84845a09d1abe3","assets/file-image-B7dvWl-p.js":"6be03423417b2f5bfd67186ef044b9324ce2c2db4dca7fb47b95b79abca78751","assets/finder-CqVtjUnE.js":"7a16c7e0fa9dd2a3b492d30f6f80f8a32d363c166475c4866469867d3409db70","assets/finder-fgfIHKK-.css":"5c72bf2d99e17c4d494f1cea62b373863b704ba6a1c237b83adf52b54dd2f1e4","assets/harmonyPlan-7OyZFtMk.js":"45aae827f2a726ade3a4a7b48ccc6853e7491b317f6a9cdf655df77a5f88dcc3","assets/harmonyPlan-Dqg5a6X7.css":"2ca30a2ae3ad1bd7f82d868d5e09efb48dddbbe1f7a493ff49eeb139dbd73a8c","assets/index-CqjFiV3B.css":"66b1943e4f199326f7e4342fab30123203df75210cdf0719cebb10ee1d12cfd3","assets/index-D5_x9EIy.js":"97104400e2009945984d1a07ef6532878b5c8e137cb7303264a9220cf0088ed0","assets/jsQR-Dl3Xh3w7.js":"dfadf36902709d759123a5b14aa9da358c6f5566a39876da4e23c6bce0ae9f81","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-COA5p-_4.js":"37852b1ed0a8e3276224aaa21cbb7202d70aa153ef72ca3733993b56838245a3","assets/pairing-CIEuw_le.js":"e4615e45890ac75060d3034c955d9905866fbb5fdc42cc839e2b522711374d09","assets/pen-line-BbDKNQLr.js":"fa36d4a38b23e209b25e37d5adbb390178887ea42216449485be52617330d63f","assets/portable-BEWFRYhE.js":"0cf06a6e12ef0185eb95cac5635a47e4ac6075742b13430880aa32f36367ac5a","assets/printPage-D19q2-z0.js":"518ecaabe0ef36e8cddaeac270ba46965fd4910a3907635fc2abcdd1dae50477","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BD0g6iyt.js":"27199cd37435857616c7cac147b7da181ba148b7a8e2e55056af85ab97a62372","assets/redo-2-DYCNxq7t.js":"5590e4bbe20a9488f1b0db086fab316143a0764762b0f657808d5440d476e138","assets/repeat-2-DveDbHEF.js":"d13e208a234b57366db9a590a8beda04da090320fb1ee42b3a327d2f869a7f2d","assets/submissions-BiSRWHND.js":"08283294f1c0f8f045babc3e8da88b6393a3b77efa0fdb592dfa5479b8a36ab6","assets/zoom-out-BSKoB0qQ.js":"8bbee9ab4a79af6cd9a9c189cbccd3eec9d2a73d2fcd3214eeb507538d17a100","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"53477f8ef7ccfc60b44d06c45b07ff0958e4b80c51dc0489a7990605dff1157f","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
