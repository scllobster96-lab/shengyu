// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'bfa2fb7526a90a'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Doomia7K.js":"b9b4979ba5a25382b8aef84c1f3fc612d13b95aa47fbecfdf20d33b56809a592","assets/Catalog-CtuwQm3i.js":"f1415d8e9fc17eaf478d13a2856a95607c0a432a468250d963d7b2486ee80d01","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-it2Vf6wK.js":"374ac00740d5f29f4b2801f228c949584b124f1f7e5f16390338e10c2041478c","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-D7ke4fnp.js":"40ac9968b45fdab45aa93c31a22cc71e3d673c2b42ea131f5668147146e392eb","assets/FindRecording-Dui9FQCy.js":"7d9f00f9f19eba7905cb3979186ebe3d2a13dbffa92a0452e04bb9ad14f7ecf3","assets/Library-DzfX9Cho.js":"0b4c9156d525999a632a04f4f52ba196fc18f1e70bf3b6f293d46da7a7e562c8","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Ccef8WL7.js":"e5f4549c671196946cce5adc20e4272fed468b224bb849c57323bf9ef281fa10","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-DUH_zspp.js":"8111f25624de94f570886ec52949e69d621ced369cac3c0d3afd22a429115566","assets/Room-BaLAeFtK.js":"94347b9544cfd4a35e12d6318748331889c1c1cea37cf33f317fa035ba952869","assets/SelectRecording-CpGA9Yur.js":"4aeba847ac8415bef3c216d895e41e251ced2a57d98f12116077e6fba0fdb6e9","assets/SheetStudy-BoG7Ewsp.js":"153bf5e8c78cd0163fa76bead340169c896f6935c9c8742ec1361f32e2dc7a53","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-t8MvarGJ.js":"502ec09f9bc95b9a0f0f02d629788b4041d637abe64e5e2caf91a780ec510f42","assets/Storage-LjKeI16B.js":"36c75749fc06ae11ad31509b639c15273cd06da7594c19bc3dcade9c9d280984","assets/arrow-up-CbtvVuhM.js":"e0e9e8d5d2b861a5622725a257bc134109c0cc3ce677265ba9ab7cf0f0a3c2f8","assets/audition-BD3yFihs.js":"4b9c09628c9b826abdc563fa426f03b0989c9228762eedb59adbd8f5e27a1c5d","assets/backup-DdI28Vvl.js":"477514942b7f65007a9c84e7c35d0ecda702cad1aa2836b2de2bd0332d331a47","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-CwmCm81h.js":"37305ed4e864cbee303c1982f4a9b8b4680373871ed245e8c3cd104f48628a60","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/index-CavvH-c0.css":"2519e60f1363499bdba090f8e8432f4e6b7e429d34ad2f1b999689389dfe1cfa","assets/index-yIl67m0S.js":"015cbcb63a65d782c90967934bd473d109f33ca194c55e8ac076617b3b7e2a57","assets/jsQR-DoXfHvic.js":"a2579714e866042a217cc425e098470a84a51ada2ef9ca8c46c24e6a29cf3d61","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-1EKckmoY.js":"fd8aa55cad707cb17146c9ccd972a91022700e5d0414ea7ac33bad185b7a3f81","assets/printPage-ByQQ218s.js":"526044214d6251f323e2bbdfd7f59bed5d4213186a5c8c6374180b18252eb36e","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-BrW_fkrf.js":"e4c3e817c20e85ca4b65219b125ee5d27509ce98f2e103c16c4d325b4b692017","assets/redo-2-Dpr7P75o.js":"73b21440eaf98673547cd1a591bbe3792904bb08c102fcf7f35130a392ce0d3a","assets/repeat-2-BAHQtRTj.js":"2c4a0b4f52b4fc38e11f8e2f38aae5d3e97705f1f10dcd655fb278a6c3832b2e","assets/zoom-out-DVF9Zt5F.js":"99dd01e4669e2ca56c64459ea58752e4fb265261925c8a953adbef900d51138d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"834032135eb9aeb6e3d4d4431ca0370184826aa55eb01b0a91616057b47337de","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
