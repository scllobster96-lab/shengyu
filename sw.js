// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3aed0376487630'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DgO_Lt5k.js":"df0b34b4db73cf67699067a30ef61a80b8ee7b2504b25046833fa95092b0c13c","assets/Catalog-DPZusZ5-.js":"efb04a9331ed27ee27068d9ef89a8b6bd39a480e94a5c78f0592ae07a3f0a1a7","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/EarCards-qWuR0NQS.js":"b3566a21ec79346a3c6d5b73b832215b1d3fe60e0da2ee260cce84d8271c222b","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CQGUc4I2.js":"d3718ddda378b8a9e13ebc509b4d2865336f8b6ee9413fa88066af65d8b2461a","assets/FindRecording-uR7nG18n.js":"33ab711892db642cd45f784f423141e3d37364bd4ddb8874cc0947c1446a0565","assets/HealthDesk-sklsKV0r.js":"9e0d05c1423457522bedc129fa7f9783a86030bef7c3bf37cf37701d340649b4","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-YIK_1dqe.js":"d89080dbacaefade136084bfdc1bba531ac1cfb5d36dc674a931682d40e522e8","assets/Library-BsvRvUjv.js":"eddd32e9b18c9cf7dece034be97589c57eeeece5baca4ab2f3be30778b8b1356","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-D74wyF35.js":"c6d556deeb73281e58642e9eae56805a5023319a0368b7e3ddcfc7dad8626bea","assets/Manager-SYrSQ5b3.css":"5ec9a8e11422a1ef14369036375b073f25cd34d9ef69ca464553c97e2cf5d83e","assets/PageDecisionPanel-Cwr4Q1O2.js":"d1e4c1890c932bf6c6c4a92c233f6d44e8bec5ab77dea3f0136e21a77c6ce72a","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-CKvOedRA.js":"67873113d750154eb5d6f1ef56855e633adea76c0c6533cc70cf0ae7040101fa","assets/ReadChecks-CNm8sQKo.js":"d6d322cbedd85f01881d60c0508b8cccc1ccde4ff6dac5a810c6e8d74c673bc1","assets/ReadQueue-CiQ9yFby.js":"fb7e7ccaf93439584644e4893d07aabe0607607b771fb536207d073d8428a368","assets/RecipeHistory-CffOZ2kj.js":"bf00f0103bb4fe459e252c47f71c447dfec3c504c8ed6d4bb5dc84aff7009e47","assets/Room-B9ASNaZ5.js":"3ec91c072d5c84ab031dc63c0332dce69b16f6ab2b3dfc4b03377d9c61d0cf5b","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-B5isVmNY.js":"0377fc6888c96594e10a57fc2617a7624fa0a704adf0fedea509a23c48d374f0","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-CBellrtc.js":"25bc918a8b290a4b41e230457ff04d62262921c66e27e4d33722e0e250410f41","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-iW8szfwH.js":"ac9d8b0531f086bd3d1915efdc88a607bc37162c17a8a2c6357faaf9a474c267","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-BS7eoFWo.js":"beac611532982bc8c86cbf421c910e2382d3abc62bab28413fcb519543035f6c","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/Storage-CfMqevUW.js":"97fb45111cf82156e7dcef2dbd094d7f9534f1b43b75ecb01d0b1d6a350baa75","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-zzXraRn5.js":"9c46d211bcea7c1019fa8e45e77357e11714f276685f2146c04d26714be47528","assets/TrimBooks-Da0BJLck.js":"70c8404b16c9f296a3ad00e60d15cd9ac99c71c57586f0ed7ca13c6ae4fbb0ae","assets/arrow-up-BChQziEF.js":"5ee196ea7ac71107e100203fe12f77eb553f3d3f8bb5ca16520c00fcf24b15d7","assets/audio-1ZDvIzLj.js":"1001cfb8e8421782a631e1ac1c0342ca56dc3e5abf0a5ecf74eb274d0c17f579","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Ciw8dMJH.js":"4033167056b98e7e23d68e710d3106f2f2e47b431572cec06c42002cb9fc6dfe","assets/available-xfV8CmUB.js":"1412f1a336167f27430852e5e944f75fd2315d0555ec0442beb3606c9aab681b","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-BL4Asi6P.js":"2af4e03e4dc0dee78a4f86e831ebd7e5bfeba6e9447b8f191e9c9c1497daa018","assets/checks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/circle-check-DCEL9R3f.js":"c1fda37890562b3f7edf8508e241d7adbc5edfddf2b06b95378a0a3bd40e728f","assets/copy-BLP3phe3.js":"52c6164e56e5fda5121fa93f0236a418551bcf282b6cf58b066d78cf0a5f2013","assets/external-link-DSyEoTrU.js":"58af7e492b42cc819dec57e02ee20ea8d7e6cdfe378564c2d901fc9423ea5f14","assets/eye-off-rD7AzF10.js":"532032c7a800a664d99c241f4c47c510497c93b3d321089f30276de32172216d","assets/file-image-2vwl-ui7.js":"d885d87be7462aa57600f25228ccd313049ba62e6674695eb270d867fc749583","assets/finder-B3LchU24.css":"ceb046e16f7ac9a65b1a78420980916c102afaed2b9b465ae690f0d67a669198","assets/finder-CIOmP3wo.js":"87121cdf443bc4ef8f39bff02a1b6de4629a8c5c733bf67d30bb50fdeae23c5a","assets/harmonyPlan-CpyAL6jp.css":"66c4ccf4116d88727657d8dcbbcdbb1cc7e1997f589b53ad7b65af519a80d3ab","assets/harmonyPlan-qJAPP5-R.js":"111cc22ab46989c605bccbdc4f161199bdddcd7757a15e9d2cfbe7cdbabb6832","assets/index-CBZ2LOk7.css":"0a578eadaf7e5a864142dda07dbe20827ca3bdcc5c2940f1fd8adee955b0507b","assets/index-kbcM4V9W.js":"398af96d8474cafc5201faec4da662605863984f2c0e18945bae000702df343c","assets/jsQR-DtMvEqvM.js":"7a95c1f3b6becece160369f3836d43aa39272433b363955565dfb3e0c2726d03","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Dpcv42gr.js":"4de2a19838c6bd0009a8adb210c3d8a21f6318d92e93b7cead110af58684a17d","assets/pairing-cf6Q_ZiP.js":"9afdf0a29050f87a22e2281c9bad107c32cc125dd0e1e603b4ff1e7c52ee6878","assets/pen-line-CJYVsiA_.js":"a22b7ce176b0a1aa472aa0f4317335e80960d6c62f48f03f42aa0185f112e062","assets/portable-Rzp_t_mh.js":"039a6c15f9208ca81de9ab48113d9a075c328c8bbd01df95d01ead29e6b4b84d","assets/printPage-vNrfr6el.js":"afb4b31383641592db592b1286b995a7e76fa939ae8d97652c18835f738c3715","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BF8_X47_.js":"c615f179953ecd8c50198b888f2b2f9fc3b605f67b28202d58cc139d6e06c9f9","assets/redo-2-my2SE8Qn.js":"371c0f426b907b20efb594690e6760b3e18ba3b9f5902863b4f94aef79552adc","assets/repeat-2-BP-WzwjR.js":"6d42de8fd7de818b71a7fc1e5a607879ed41215ada8e58df3e64b7dc195c9cf0","assets/submissions-CJyg_pTs.js":"9efeddbb0e208d0892e9e4951461ea9b137d4433996e76f1df9c2d88e761b6d0","assets/zoom-out-CVeWwASM.js":"5ae7fd0b1cf556dea259ffbd77f93ab9a9bdb8e8138df3538583b968a30b50df","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"7b6625885599649ec225b875bcf14cf771ec6b673b7922368407b11f4d43fcd5","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
