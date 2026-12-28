// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'8ecf2d4c4ee69a'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DXJTcitk.js":"6f65fabdb052d8f96784838089099749b5c7fa51a32489e6d4ceafcdf82e492f","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-qRg7xPGJ.js":"a5f78f17b63eb198092ea36ab325a4a3c9ab97d93031374570c862aa803b95d5","assets/EarCards-C5vRxdlf.js":"72ed03007b1eb7be5fd1761a8ad0b623973c724b6dc2d34fe744ee17e27d8070","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DqKZrhND.js":"c62bdb5eba4945696b027f84900a51bf37281d1ea2e2736b664681f67fa49eb9","assets/FindRecording-DICnAMkf.js":"b3b453d7664b2dc89bd6d9d8af4ffa421103b0c320ed4697667dad6d552d57f9","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-iEfNZsfj.js":"195ac71375ce2357ab5b748ea833d959d9f312dbeb6b9986d3a7f880f3e343ad","assets/Manager-DBZAl8VW.css":"25dba18d0daf326415af094dede14f812e10653606811e9db5d6865e1e3bf71c","assets/Manager-i_IHoABb.js":"fe995a8efa7fe703c56c599984a86fab25666290062fce913475b54f96d7fb44","assets/Materials-B-tC1HYP.js":"1997c0ab05aec2ec160cab3364c0c8e6b5f7d48a941eca11a2f285af73820080","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/ReadChecks-B_5kRRrX.js":"f39ebc34ab39856ef84ccbdbd3cfb0052a46c1d78fdf19cdf0dd4b514c866a24","assets/ReadQueue-BCx3GamF.js":"8952669980ca9eabe98b43790b43a496c4abf42111092480581fe8bd5ca673bd","assets/Room-Bj2-ISGW.css":"670933fc8abe9991835c6baf2cb14b7bc80e6abd6652aaacc72479ae9988a12f","assets/Room-DFT4a57r.js":"ad67bc3139bc7af0a5ee2c69b5cf0ce0c683487bf51f8c7b43c6c979a4ece4c6","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-Dk0W-u3A.js":"a52908e2f852520b6ad162481134081bd9314753cdfd564b521d4ddd8eaa6896","assets/SelectRecording-BqjyJu5h.js":"216628ddf10893fe019613832698db5d6c0a4d83a5cfb683c5708c388014c758","assets/SheetStudy-CxLkR7yT.js":"2308ed5d2d19c03cd188a6831d2821133e8ebf54594eb14913ae0ae53065cb6b","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-lOEqDpin.js":"368e09a352d4c191c669f0761ed7d05fd250131d6dd37779a94d28f7c5467c5e","assets/arrow-up-BMVJRA6n.js":"9157905d729774c0784315a1ac407223bcc3bd93d867a0da40ce7f765b0f3025","assets/audio-4y7CyIO6.js":"1eae585b8f5715d94c72a337647a6c0d12fb479cf226529c6f16fb832f6932d7","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-Cz-WWIK1.js":"4d74c14c76bf15317eee1699d244e69b9390e02a0e258e3852f9a6884175b716","assets/backup-CNjYc4Yk.js":"9418def10cb680984506ba2f6bb8c68d083aa1c14a719d95a423127f86de410c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CMuUnr7J.js":"dbb6219853ad1a1721de4c4ce4f27a0a68e8687024ebe7d1edb6e4274a4608a0","assets/circle-check-wJ-Qd8S2.js":"9fec047c5fcbd9c2ec4ebcf015da71ce9b88056140679c3e03aa820eadd2cc59","assets/copy-D7_muuPX.js":"b2315e671c741d6c4eb1607b2375af7906bec2bd3ec0adbb1a4432ae9a80c61c","assets/external-link-BMkT8zOk.js":"5503505e5bd4ac7b652823b267b85c9c161ed97fdf1fff58e934939a9a804e4d","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BLMVT4_k.js":"bfe6e11ffbf560b7e1b0c7238c8d7e196edb6e3f68198709e49ff0b27e253756","assets/finder-DKVhh9-t.js":"2feef838b7671dfc806787efd68533198d8199ffe798e2ceefb1220886e2bf56","assets/harmonyPlan-CXxxMcNR.js":"b325953b917c68e3c4394d28e27b6597dd8885ad557d05dd7bf9ee0b7d0501ed","assets/harmonyPlan-nXLmeNx6.css":"d1b4ee2d51e8dc672ab21cc44079aff82700a7d1d59ae9f7e27682a8bff363ec","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-xdZ1OIcK.js":"f110ed24cf450a648e6df5e772fb179650130096e94e63ad7daca97514578f49","assets/jsQR-CzGHbU7Y.js":"ba1bcf3942fdec2f871f28b95244b12c22902dbe2d030d7838118a7b72fc672a","assets/linkCandidates-BlIZG43v.js":"1d12d1d8f524ee73613a8f4ade37e70048efe2eaecf976bfce54c26f9231da1f","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CcTRQNrh.js":"5564257d296fb47bbc61af83657c79bb0cb5a88d7be67e7cca19242ed38fc2af","assets/pen-line-DhFDAxvJ.js":"2b15dd86b8d8864a53fc6b7b403dbd82c76f66ecf339d2be6173cf8c1274e490","assets/portable-FqvBLrPT.js":"b8648202f519975298c7ef4ef458ce7dafcd6e7f4da20dda993dc0367023d664","assets/printPage-647fA2Br.js":"f6cfe3cff5f7dfa17dd4ce4fb3a6d46ac314f8832fa5990acf13d7e5560168d8","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-DXS_8PbG.js":"aff6f1ab25b5b784ca20b882a49c45a53b152831d01cdd65423b312bc3109a75","assets/redo-2-C3djnT1N.js":"114ae426c11c8b454a11ef082f4714c1b0ce81a5dd74365a4b8d5967195a5b29","assets/repeat-2-DaImgJbc.js":"11fe8bd1541cc2db19f83548a965bb5366a839c37659252fad91e3bd3925695a","assets/scan-line-BQ73-59p.js":"b828f3bc4b4b1bd9d5d7b2811d341ea86b6a16173ab71ab0f6189067b774c48c","assets/zoom-out-BESUYm0C.js":"7d00a558fdce728cc7898003913a2d7c8270cd70f1b0b4e445188094c0f990e7","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"37eccc47fd748f85c5eb2dcf09cfe1acd2afe3c3b4da7ebc4d05be4a033bdb4e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
