// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'dc7d7224e8f330'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CpBxC2rU.js":"796e07bd5a4a81bf1476d2bf5e18cc011ea2e35347b413d1a80d107274a71275","assets/Catalog-BiKSCoTR.js":"cd1eee79ad79222c44d3b1330f6e6639484dc39e90ca22bd12958d3def479275","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-D5zwiKgx.js":"2ad58ff2681e69c2aadad0b202a92cacbbf3f9264585b1a06b2470f08f417cd0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CalqUuh_.js":"a53065ec910b4af312e611b8bb6ab35646f611fb2d77d447a16e99a130556a86","assets/FindRecording-C1KJGGcP.js":"60d5c6617855bbd14cc8f9f49afc607566415254abb3d1fbc818b7c4ec3aa715","assets/Library-DeITBu52.js":"cb323f81fe56452a61feb147438613d33c07d7daa6fbdad55c8699295b72e9e6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-DkHSIRwc.js":"bd844f3bc750e20cc113b1a4fb8d4ac6c7ce185442100398167627c0604c3f14","assets/ReadChecks-c2wHW60U.js":"7ef1e5e80107c0d98aed39eb6801c4cf5048f77048153e81254440623b093f8b","assets/ReadQueue-BEDjxuSZ.js":"5db8ea2d39af0a3515f42e83a0c9b7c89c93df761e4efd4bee76bfd1119228d3","assets/Room-B4Qfh3T3.js":"3020151cbbe8109e12f40c580a824c10ee002710f27663abdbd03df52b0ef4e7","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/SelectRecording-RNOBFu8P.js":"46cee6d9f768e8c489bdc150b636dd937b55d0b0ee440733ffc2cbd882b4cd06","assets/SheetStudy-Bl7k6qiC.js":"46d9606e6e3e8e84704d00c69bb8169e852fb78605f305bce4de3a4f01eb7883","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DT04GT1Y.js":"53e8cb131861828e7ff3052e9c95896fceb0036d0a2a8c9569c43d7ef175e303","assets/arrow-up-y8-XyzEA.js":"a37d897e85f345d33453968d60a097099777859a3d6d93f63ad63ebb95728c36","assets/audio-BAiCxNgD.js":"47fea2b96f91d3cb69687d0185cb78d860185d7b24d0e9515431c8b74dcd74c9","assets/audition--MiiYWVO.js":"df95ad2ff97d9e4a8e327a2a37997b1268e44b79978e55fe759184dbed737b5d","assets/backup-VZJrllqX.js":"f0cbc47536da6b6523ec997616efe13de6b2870a7ea43e8e48d338d41dab4daf","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-t3Rubbna.js":"b5199870cc3b90aebbef40c8a81225cf557ba0eeefc7ab7ba2cda1f7b4917d23","assets/circle-check-CWWozfsl.js":"3966b16a7a98e93ea43f1348154e1ece2895385d684883aa5ef630dea30f142d","assets/copy-DyMI7yFp.js":"3cb148f807da82344d48397cb50ca9118dc048c2e75aea47cff1c061426a68f6","assets/external-link-C-6iWeVr.js":"999327032d4f4254e699f6c1841a38dd9216bcc35c3cb7ca26a6dc42287b25af","assets/file-music-CIER7K9i.js":"00638400d0798ec04a66c1faf7742dd1033484089fdf4e23f2bd9fe20ff479d5","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-DOT83NjE.js":"434f2df1f7b7bc34793e5a509844e68e99946a81530dffe2747828973a7d78c3","assets/finder-mMhZFt0r.js":"57c690497eae6b1f09c455184d86a1bb19d917f9c6b0a46a437432bdea07f3bb","assets/index-DWrE_yFc.js":"185d5a0c0e929a80de0c357a328003e501537fc0d3a5a119f1689232be57e06f","assets/index-Dls0KGCg.css":"62112243793bb77daeefbb39354c9cae04d00d071856a59caa13a99783fbdb81","assets/jsQR-By9La_Yn.js":"6b2e8c03294bd86629cf0125f929845020925549628bb6148d1294708d1b445a","assets/linkCandidates-8GMz9BEV.js":"c7b7f0c85f249cb6bb72b486b90e07ba258fe52350dd51e2802919a71858d6e8","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CCghBghw.js":"57a7f1387aa40e87697a4968d980d077f8399c985d32e159f04ff1efcc6f3696","assets/pen-line-D-APY12V.js":"da17ed53e3a66b7a99ca76699a578b4cf52585e0d4eda1c65279da77b284e403","assets/printPage-CGAX3mD6.js":"70b2d29f90c9dc6cc191f8f9577ca2207ff6bcbaea35cac23521a4869d23daf4","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DGROAUHI.js":"d5a2f8b6940421feebff6551707ca783d38826bbdaa04985b31ff4362234a670","assets/repeat-2-BYomVkBV.js":"a6af97aa524977912290090d8ec69f6283319165c015f6394dc70d620467feab","assets/scan-line-OWnXV5xD.js":"18c14e20dbb35393a42ee0121b364e0279ecc73ba32b66498aca1892f8110513","assets/zoom-out-DYzVd--Y.js":"fb5af2348a3f1b3607f7f33f727208ec0bea5134f5c33aa1bb3c8ed3eb72530b","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"fead313791af0a7b1fba0efb968a3fd1bb334193d60e4c70623f48555211217b","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
