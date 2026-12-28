// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'3909d616b3b242'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Dgerhwge.js":"38d76140edaf6897a600b9aa5779a5e0ae8616d2a5ff1b8c6023010f433dc842","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-oulGyigI.js":"0f7f856bd26e79fecf67c593d0433d9503d975d7bb1de779cb71a23ef4e44bee","assets/EarCards-BTezMbZW.js":"6a9ac9f4cc852d75abcf6bb43d2b4814c2fb8b948c61eb477e2929cd3945bed3","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Dj6_5WRX.js":"bb5f82747dbf9a8c58c4d4e2e1b49091f0b3bee3259864627004c2a6971ead23","assets/FindRecording-Bp5GkEjT.js":"aca8bfee72cc36e1dc8bfb0982076492db5e090a4796604b719998da13aba4f0","assets/Library-Cw_4J1S2.js":"a312a3f1c687b71489e350de784c1461fdb1ddb6a0c3b1fb56f9f743128ab70c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BTUoO38K.js":"b692ab9ca37730a3fbc7d6405a08afdcd5487585b7300d2459ff91163c6f96c1","assets/ReadChecks-BIof4NBJ.js":"b498a03fbc17eba4b714e30ff718b17b8ddf7aecb5212a87ac14a7594e0aa418","assets/ReadQueue-Ce1wCjI2.js":"4d6444a75c8d796aea3a6751187a3b32116e06ab60b46f21778eb2f68bf485fc","assets/Room-Be-O0_zf.css":"477a519607deb1ad295dc600ecebc60dc192d5f3781532833d3950f976847734","assets/Room-D1XhvhC2.js":"f488d078c463f58f02d1d61fbadf9261df78ce6964334d93c476ff7b439d0e7d","assets/SelectRecording-CjtQz0LJ.js":"9b9d1fe63fdc879138ac9e190d2e026bda0641d60f6f56ab0757ca43e28de30a","assets/SheetStudy-DC_aoDqY.js":"327a723eeee9906af0143521360135db85af50b15ab975c0f4297bf1e550378c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BIn4anHI.js":"f22c2540d099ec915747d5a78aaea19035de4416f96f878adb68c772052a9279","assets/arrow-up-DUnGjxFr.js":"ba3f6294ef32ba5e63f9e44843b975f47a9cc54fcc0fabd362901e0ac6c19df0","assets/audio-BcAJ6ZFv.js":"09a9266b4fceca5c72b0a68e3bb3853c2012186e0cf65cd05f57bffc5b8b6872","assets/audition-C3r78eV6.js":"c36f3a78fbe9199fd2979450ace23ed09c1445148ced345e465823f13f017194","assets/backup-DSN3euzj.js":"2b8d03ea114e60617de61e958c1524f7b3abaf0d25bdd096d232dbf73f585457","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-Be7oOh87.js":"c72b54428b6caea7404dc5f94d01307ed4a1d2db8b3102c8cec209e4e2d8fb70","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-DmCf8RSc.js":"feeebd064e92052175ffeab09c0c4acdb90421f0265bfa59edea1aba941b9701","assets/copy-rd66Djzs.js":"dd363fa1a6df9b546d8aec5d94b5b7f2ccd2b72eb9a1855ef5267b272cb7859f","assets/external-link-DSdWc-3b.js":"eb1d8cf30e18957e0ba093180f97a19e31d7a85795a6d5f2bccb7cfb3e6e8b89","assets/file-music-BabMiEpI.js":"35f3baa5d2c765bbcbc659b15aaa8eb0ab08aaf6f442cba056b4dd1516584c70","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BaMQqqPP.js":"47db5dbcd9cfb64a09e00db5ac32f6bddbfbf25d7a98a8a2923f8b969ca77521","assets/finder-DF_hAZ8s.js":"ab697c9d447707d35376c1b8ebd8f9703778466c5b5c9ecd5ae2884dbdff5538","assets/index-DLg0d8eH.js":"81b51f4823434e71d0dd8c90b00d9b53a4efa87c5622f1230ffe38a20e3612ea","assets/index-Dls0KGCg.css":"62112243793bb77daeefbb39354c9cae04d00d071856a59caa13a99783fbdb81","assets/jsQR-BQ7yn-J8.js":"1769031dba688b64810b65b20c3a848bcaca153f1d4de5195935e9c24bc6752c","assets/linkCandidates-BheFKh9m.js":"b491ab8c72cd556ec8879c60e0f16e8588c6fb31ff8ac79b3ddfbcc0994998a3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CFd5Sc72.js":"0b52c17c1f7ec37face652251d2850a243067ac874a8a7b406a9164998568e1d","assets/pen-line-CyTwwUZZ.js":"867649a8575a7be993ea8f2445271de272820e2dd5c2811332ba553ffb2f0790","assets/printPage-CzLGolb5.js":"84e02321f22c0efb6462d9d4a7ff122d66ef7654e870945ecd8adc0cfb5d4636","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-sA3apV2Q.js":"f2525c44ce0ababda4f7eb3077954906a1c84d182c2137afa5546f833b5a65d5","assets/repeat-2-OddYqY7k.js":"b706829abefd1e2cfde9fecc98a4730d8f86241e76cc68a1fc3506783b8c36ca","assets/scan-line-C4LqfLiN.js":"b73951eb98b44edf6c047ca1c96813e484da4bd09f621fd7408c8513f85f4ebf","assets/zoom-out-DGTqy0oL.js":"5cf852078cb736c9c63c9f8fb3ee89053b0223262e8e878fb575d0b268ee78ea","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5625dbc87d2398783c172c078109f7016cbb5054753d5cac82fb034a2c1d2dea","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
