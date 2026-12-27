// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'deb118f21e9e46'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-B7jIHhVH.js":"388d85a85627ccf639b8164d84d46ae4e25a40606db95ccf584a24768aa84647","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-HeUdxuiV.js":"f931341721088e9e68a04d5de7170ce1616073006e39df7120f0edbc059ace4a","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-mvnPPqqE.js":"504a04e5164061ed9bcfb3ec8bc4982aa61358d35936bb1d5011c36c66852a75","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-C2wOU7Js.js":"3bb9ac94fb604a0dddb974bdaa94d9561e20734b489b55aa5975d7f3225e4631","assets/FindRecording-Bnt6jeSQ.js":"bc4f6f58b00e3dfe8dc96d8fb0e1a5a9da9a5f0e0198f91c005693c8ab553946","assets/Library-DrxCYom4.js":"380c675894f3d7a4771a3a2b67bfc51b2dae493b5f088f92fddb4f8cce976bdf","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadChecks-E9J0XGNZ.js":"f3213482c71a130adb7aa780f5376b91e2e0d19916f90b4683b0bbb90fe1e9b5","assets/ReadQueue-DCwjjQJb.js":"e87d4a060e7fa7f78f3a13b119da7b1dbec469110aa9716f9928801c684f3d4c","assets/Room-C4LBfiR8.js":"55ad8fb4883e025d257b124a0001a3377241d18567968c0fa802468a47c42367","assets/SelectRecording-JK7RCg-u.js":"a629c22a3e5ad3a37c4f218df4565d93f15ee1891271091f874ea28b2bc0a52a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-DgfUiWNl.js":"99f1d4e3de8d70f5deadee29d777b7b09983e6d4ea4879e934018ca36e04a2d0","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-l2jX60J5.js":"bbb957bd40da05a94b9f9f2fc3035131d6eb3b68d2773026f9ea2def147173b9","assets/Storage-DYKXQlhF.js":"c5caab4cb5df9eac2d0dde45230f6228d9f78ae1b7b03638cfa715f854b054cc","assets/arrow-up-B6VBbysm.js":"90dab6a5dd2fea8cb23324ef0e6f32a438c34582fd6a140cd86f924130e41562","assets/audition-B2LgiOYB.js":"28aa54db4a1ec52444abc1ba2c62786ddb89abc9d76119aefc31004c00b3bd58","assets/backup-BaK3crcH.js":"c8cd0862d0634974c891670222dcb02f728316b21d7bae551e4ae823d79ce12e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-DCW1yBqf.js":"e879ae70bfbee45ce608161656e893dd3884d573597e28264672e842043c080d","assets/external-link-Cb-_T79c.js":"17d67cb8c8e77da87868b38eec6ad677b07d17d85946935f4bfce948576c162a","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-CawYnUvb.js":"896b4fa3253d8f62a2503072738d7aaf842077ac30dad3334e3779ca96cccaf1","assets/finder-wtKG44oN.js":"e8f86ad5babe8c0ad528cd4f49a6c75cf291747a5f099ebfe99f2522cfffe6f0","assets/index-BaOlVnLj.js":"466e529a39a7e3c84e0b3825f55872dbe0377082d32053d2958e1125a6b367c1","assets/index-DDNsiYS6.css":"bdbd6fc043d1c2d372a17c565bb32480336a837689d4309c30312f80b9417aa6","assets/jsQR-eMpfKOXr.js":"9d2531535190e47486e8afe1c01b0578e772b63ef4cef38a839fa7ba637fd0d1","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CpKH4F5C.js":"f6d99555441304b8adf2579b46feee47b0ae7a8e8b78ca131bd8337e8eecba36","assets/printPage-CUY9gxLk.js":"400f4367e6e2eb70a811c8f9f383544707611e0fd81f679f3ac572639754730b","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-CtyyM4b8.js":"6a3d7690ae3d48485e8854fffad89a69c53b1f1b081984f4c05d9431ef3f98e4","assets/redo-2-DbyEx9K7.js":"2f2c3533c7f2d8023ad4fc4252a2d85735eaa5ddde59a6738a4fc48209b6da9b","assets/repeat-2-C4GORJ-_.js":"dfb4097daeb87ff91c1e0b5cb72a9bdfe6c53bfba8f098cba07d4b84574019b3","assets/zoom-out-pkE6nueu.js":"686ac994e2bfffda23a5d64b7b9bf93efb73125daf0fd8d01c5ca082a0f48348","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5e2196560cc60c401b9313a4e736981381412b37f0f1d7b2521e52b77d9402c2","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
