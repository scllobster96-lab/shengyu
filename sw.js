// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'ca434a43e1d90d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-20fDNibN.js":"10fe259442d9575402c96ddbbf29a9355bb4b000515c33133b73071b0ea2c661","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CS2VzMIF.js":"2de89e43bd794b039519e5858aee9e2fd735362e345b3fbb9c5ceb58239c23f3","assets/EarCards-D2beeUVq.js":"7858a225ed8f9f3901e6a956f4f5eb870ac1841763cd573b0a3a6c988e82ef3d","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-BTPtjsVE.js":"1c820c2f82d5758529f2418ea28dbdd10d18ca54abfc4a537ebb9067f0ef75ed","assets/Edit-DJbD6_wq.css":"41539a87ed4c846431b8a4ac098cd2d2a9683ece12f77ea47dd19985307c9168","assets/FindRecording-B5SH7186.js":"2695197c3fe280a57da1bf658ceff6f599af4c4333d2fd5d5501232f5e947d35","assets/Library-BAB3n_8V.js":"ae0e2f44e18d5a9e780315247951d1500d0e51d9171a86bde6b3e816a4fadc65","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BkbUSrBn.js":"76799637c2cce5012ca46dd632801bd26c7c6deabf2427bcafedcc1fd36a741b","assets/ReadQueue-BrcRgsdX.js":"de3f87182efdbb1822f6884077be4d1d44d7fdc6f1dd31cd3908665f61eaca2e","assets/Room-HNMt1UBv.js":"bc49e765a5ee57dc40ee324e6844f2ffbdcc6b47fc6d5db86f3861f369d05d28","assets/SelectRecording-C_AH8XA1.js":"d5b1a19363a7fcd7a5fb948bed1d3eabe70cbeae2fd3c78058f9c05d61d836da","assets/SheetStudy-D97eTh4A.js":"3c6850e2b0f34239b35ae53da3e690063c0bcf360639e31048eaf2c6fb6522e6","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Ba8DeecV.js":"69405810cea5d2d909398e062346fcabf421b4538e743a3b13c4d668c0703644","assets/arrow-up-CMuW_kge.js":"58f8909264546933eb416934222606bcc1f2dbbd896babeee0dd7fd68baaeb44","assets/audition-Bx5fiIy8.js":"f39f4a1b8457a4d162e925513b08fcb2e92e51848a2e626ca2e3096c8c53aa9f","assets/backup-DxY5vgjB.js":"75047c42b3f056df18b22898583d5481ee162b2a42c44db59b1564d5184192de","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-BBAA5Scn.js":"45dfceedd95d49023649b752ea0c0a406b79d4eb66245a2d9e9de35db7e6ef23","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-BpaP5_2B.js":"78a222745ff6e734800dec564c7f2d141fc9923d595eb75433ae81b560024488","assets/external-link-BiykKDXQ.js":"71da68ec915a67381bbeb8ed8e2394d0284e5bcbab4d60b500a3c5af5d5a0935","assets/finder-B1AJ8CHQ.js":"74667e05abc4ea4939812170a15e194e8d57d4fc4c2dd24b84faaae863694473","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-lU8YX_is.js":"f77beb2cda596708f9804c895ff1f1f56b6d453abc9c8c6348b425737c01811b","assets/index-QPSdfnU0.css":"72dd0dc84acf2fe7a9f069f7651a43b79729ec9d0cdcf13b909594d4085e7977","assets/index-aMYe5VPu.js":"d5ad775e66b7d98d31761ddd8447266397f1536df776eaedbcd063a795cdd936","assets/jsQR-BXHN6ga6.js":"8c5a7b58355f35e352d99232dcc25985595297581970c3300dddcb2291a12e0e","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CQ3E9vSi.js":"0feccccf51515a1066b104207a0ce186fe60397d08ef6fbbedc0a4b26c504346","assets/printPage-XMG0go5q.js":"fc002911f6df460cf45edfc48ccc72b47f92a29bcba90db68c30c52e8d4b24cc","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-v4L7Ji-X.js":"8a85bfd45383218758138db9b19a7f3f33d491bf257dde8c492aebe00c46f0c0","assets/redo-2-DaN9lM8W.js":"4919c1a4a3a129205dae7a754b0c2611c8ac13ac5bf56c7cbbcb217e12a7f197","assets/repeat-2-BtF84i2f.js":"2508106a0fea5f24d444104fbfe8d8a072947f4aae07a2680e37b61192567af2","assets/zoom-out-DPYdpwtd.js":"23b9051e10217920b75eeace70dff2b8f88d3642e86ab17201d063724a7ce8f5","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"8d3b7df3394e2649cfa73b15330d400129b0b72afc536bd28d81c29d51f8803e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
