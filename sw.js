// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'be2065dc08e582'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BegsvhGh.js":"a16f8879292a04634cbff5aa78585ea0dc815aae0e17d2cc1c5da1037fa2ed74","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CEtEkfBc.js":"cef7d1a562b135fcb4293134b2611201a4ef641ce4bc1de421e20cb3ca7eeb70","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-qL1IZRAU.js":"410d1c022736971e336fba4ed3be31a13874af53a43062734c48638fa0379cbf","assets/Edit-CvkD1xGS.js":"47eb5baa4d15504dd356f56b155e99940e945f9e0119859af54ec6fed97ca9e4","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-C_eiFqkR.js":"4f22f01bdd23090e742dcac6637123196ee3342a94502b706190d44ab83b59cc","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-lU27XGTf.js":"0ca4eeba003b757ce8e3c30d07c5041aaaf9038725e711c3cf57d40ab9219e7e","assets/ReadChecks-BF8Qtajd.js":"cb824b0ff84456e4892164a269d62a07c68bee64df99af4a26e16e846d9e2809","assets/ReadQueue-CIOCOomc.js":"0f64bd16cb6187119714a1792496b54990c075807f6d6d865eb69f179489f90d","assets/Room-CrSxWFOf.js":"4318d02b5cb573666e0894150790a42362091ae1bca622589fe2e2e05eb155e7","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-CkdR6YoL.js":"8d95a8bca3e67029063958c03cf511f6784c91272be73cdae2f2dbfb2e6dec87","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-TG6iknew.js":"16a129acbb0008f6d0cae602757fac63dd0e2fa4c304c04053778f93a4c7919a","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BWwYEzPL.js":"be90b2c04a20ee5b9f2515083c103005b078e55b48e175ed447ac31a7e51db83","assets/arrow-up-DWdH6rJv.js":"d1e40f7605d341d533ec53adad9de871bc8d626bb56999fb4a5336f8dbab7a81","assets/audio-Dxr8Lzx7.js":"17b1a33696ea430228b07d6608012e6871a0aaf5ec4ccc341a646f7bf6d69d35","assets/audition-BDmhmaLc.js":"6141cdb6d33dbf4cfa9ea3a47b3a7bbb4725ad2b86cb4bcd77735701d0f53a22","assets/backup-BK7oxhTt.js":"79fa92fa458d5d540c8c7886d3faec88640f7fc1fed1184543276d89cd8ec6a9","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-C3ZY375Z.js":"2541c2638a9786b6312b77dcdbe950132a57e77d83d91bbd9a117a30c4848fac","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-CZ5-Jojv.js":"95d3b4d7a738b44bd508a0b714f7e7c0bf9fc5fb023c07c1c86922cc3ab0aa99","assets/copy-B1exs0eH.js":"ac8f8636baaff293e307075f619b4c29ee83238fa9d615015f7de80939649836","assets/external-link-0dVbNmh9.js":"ed41065b2ff73946a9d3a46cc6b1aeccd5ff6046ebe94903bc5ddcddf8668dec","assets/finder-8xynnC36.js":"9f0bc22c7610aa03a24e8d26e8370657a21f547e0d144b074af4c28a5e792ae7","assets/finder-B1SJ4AHo.js":"4f64218a538bc62252b8d3283635e92e4e244bbb18118a0d9c67b46be6ca1693","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/index-DJX05zUM.js":"a9cdde520c9892ab76ccc9759c7bc35b18bc713f27f5193c4e4092fe94351b84","assets/index-h0jVsMtZ.css":"4a20407302b6f5ae44d7cd741a5395366b366ac08c94bf210374ff59948fcdd5","assets/jsQR-BIGr3dY9.js":"61a93d521e30c201cb2b660f6425122ae2592e1b4b0892a7abfdf32831ff4feb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-2aFWZBAY.js":"4577487ae0de40bc40e3ac1d4bbec189b358bb297b6ac83ab7d663b9f1242de8","assets/pen-line-CrmOxf1w.js":"c4c3bd99df853e333f6ef49c3e478b56f4b6c3b623b14745334ec3633b39c695","assets/printPage-DU78eB27.js":"60670b347d3d2a27e9d681b84efe00e04c392ee0be0c55ddce30af1a6c67df4c","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-C743vQGN.js":"3005d7be34f3ce4243360b3de2144e2fc76f67487c0b9fdbb8c07829da3de95d","assets/repeat-2-BYCcOsfQ.js":"4962055e15df65ae5a80b1606e0256843813f2638355bc6b423eb010a41df8d1","assets/scan-line-W-YHNTfZ.js":"1f6bf245f00f3678f3d1a8cbf5295f43f153f28f0513cbe883b6ffbe747dce99","assets/zoom-out-ps4gNtBa.js":"96cbc4ce7d066e4af97a51b66093e6e2806dc1b1e55522367a75d2da029ab038","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"af9aa1193a8c080859f34059b9fcd906933c17b536966f1c95341e8befd2b08a","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
