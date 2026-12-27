// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'04033b87b3a42a'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-pHpwGtUw.js":"972cbfebd6f778d6102eb178e1ffad7ed36e6ef935cd6b7321c9798b9bc86f00","assets/Catalog-Bv27UK3W.js":"09e06bcc6e0b852751805065e35787d104ba900efc9426ad458969e157b96708","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-D5kvsWLt.js":"03c8703a44e904c09726b0ce3b85ff7498c4cee80f88608271d22a441823b0b2","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-cjVHJkho.js":"0946305b88b7a9808d42678ed1ab7dbe6abe28a5f02c2c07e33894cb4016dc79","assets/FindRecording-BGA-BVcy.js":"c121d0c5248824c6208b26dcb0fc204bb6063c8ff8cc884ce7a649bcaf908cff","assets/Library-B05UA8yI.js":"04cc0b181791e1f02c8b13b196654fcdcb8c2860fa3aa080d3b503be49fe9b10","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadChecks-Du9wfd8P.js":"6836c6073f9f9195a03c768c162e8879fff7973f2da785d1653b9aa7fee45624","assets/ReadQueue-B9woz2nC.js":"852cfaa0cf57a454edd3007781574df3b013f76b62b9eb369a688b22c405151d","assets/Room-ChsR5Sg3.js":"dd34dc6ad209077b2af9402607bfcc291471987f9a8cc3e4c93676f6b93ba019","assets/SelectRecording-DBeglIRi.js":"45b5cd0820f4bfdb7eae7f84e7a30d6f5e46072e1ca882f26205fde97f911bd5","assets/SheetStudy-8HWjckHh.js":"154efd5c78b795b0c55a29570bb93a0b822fec624645df26612530c656306abf","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-CDAHxr9d.js":"2a5f0d6b211304476ba5c49a7bf07a755ebc3ca43a3c70b74a1d5c1ea4219a30","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/Storage-U0l7EmtJ.js":"9a7f1cb1abd3b4d28745eaf53a6e2bbbea8c3e574572597082b5d61e75926512","assets/arrow-up-xThzk3wt.js":"87b5a211bb9ffa66adea17a6f31ab790355fc7133d6e14d055a5e0605d6c239e","assets/audition-DmZvIuwF.js":"c2d651ff30f3860a46f5044047aa6b67ccf5147b91d1d9c14f479d48f44ad803","assets/backup-Co0PE02U.js":"487d311412c1c4832c442eeb3c905e877e29801eab998793911f10dc598f759f","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-Di86tf9L.js":"a6e7ad5e05ba933d659609944899990d7591b22841197fb264779fbbb97cecea","assets/external-link-YuoTNWht.js":"6ec994ed4ee2c739c087e0ce7253c63db82b88484fa5ee2af8f1861c3d7beb2c","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CgEisIh2.js":"5b4ef508c02e0a14c541cb0a973a9de2e1cfbc8668349e4ab76b52642d4ca92c","assets/finder-DUPtAhOX.js":"e2884369e1cfa3d953899cc0294565e1259374bce0449229e0beeb1e29872734","assets/index-ByqZ27O3.js":"4d9bdcea711c7214305db8943e28e2957fa2ec2ff8424e881d10ee35f7efc19b","assets/index-DDNsiYS6.css":"bdbd6fc043d1c2d372a17c565bb32480336a837689d4309c30312f80b9417aa6","assets/jsQR-DSwbgSxC.js":"2a131afcdf1a96a2259d50f4f1a7f23750ad519b1fb1d720b507daba46189687","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-jnQetT9H.js":"28743e042fa5060cf052e21ea1e3797885620190ff71103476302d89939158d4","assets/printPage-CLDXWDvq.js":"74edc09f23e956cfe18d1c406a41eef91fc89a0141e5cb24101f0c7b9f1cc7ea","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback--SgtlsES.js":"ba5b62bd5a6b6155dc990b1a275b785d6ef604ea9c686a811b0cd318293b1ab6","assets/redo-2-B7i6pnqf.js":"15f06b6eef6d6d0553929b70f1d7a08b1459978c7bec7c528d18f74ace1c0db2","assets/repeat-2-BbvidMo5.js":"777b1d8f9b01836d8d2540090d2543c0942d1d65ddce908d958c684f89eb16e8","assets/zoom-out-D3GVjt5y.js":"5a91df462b1a2ba7f29506944a437b2faf36068890a1f0016dc25ce9d3826e64","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"bd2844f1259524013b51fb85ea369ef762a9edad2e269a66c221f47d5d8a2247","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
