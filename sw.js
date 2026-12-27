// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'d8ca25a1592fca'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DuUNQ0Wu.js":"fc3524bd423bd1c99b18c022ec3b7c007b9bfab9075ceecc3a506298a203f4f3","assets/Catalog-BJltvlt-.js":"1b71989016508d876bb9a5afc69158f3d8ff43544166ccebaa880fc9735e34d5","assets/Catalog-CwWquGJM.css":"be9974e275b0705bd2a60a60f4c5e5e852fe729f22a6856f03258b786a639e33","assets/EarCards-BORz6HtP.js":"35e7b77b60fb66796782048c5a39cc0873a5e6b981ac80feee0776aaf77f7f54","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-Dcq_1gpj.js":"5be54c622f95c526feed7b6ea743f67d1251d19d62bebef1df1b6d9436cd1be2","assets/FindRecording-CG-_qUz2.js":"a87e72bf6b0b266a59152e8864c091b94926fa96cf7288a1d948265ca3647b47","assets/Library-HQETJqKe.js":"15c6966fa07b8d8d7efe5870c42d776d33911375c5dd99e80f2ddf6aaa12351e","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DMwAYrsq.js":"883f020eb4443fd38e6779ed39cc6f90e62112f99b0fa89b9a4785f9d506b2e6","assets/ReadQueue-BrNBoLud.js":"1ccd92399b257a0c95483183ca27c417699ad145bd7bef418957d324a8d75730","assets/Room-BMMQVrTL.js":"a4a84020a020dbda617076c029944eaae983c709ff95fce1ff22565274f2f577","assets/SelectRecording-Bg972vIa.js":"4f7629379afa62700f1878b89edd53fa795dd04dd11690e8cebf938627ec2b90","assets/SheetStudy-CHNcn1m8.js":"dc9123e883855187ae655bdfd694cfc863f4f6527047f523d6c75f5573325e91","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-DzX0n-bl.js":"5f97787033459a2a93510daa82c58dd5ba299fd62871159dd862e8b4ed35d255","assets/arrow-up-BqAPdtir.js":"a1e6518138242c314a7acb4b7871d1990789bc35344ab1309afde30b9a9737cf","assets/audition-Bwhqw5ss.js":"cd998854fa5ed18682e968f4b58949a638f0ea5e7d27b59a1e238e5f6ba77e36","assets/backup-XVlNRpVV.js":"029b9931dc7834b0b428d2ba7779ca35fe330b6e583b78b3f680899cf3599fe5","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-Cge-oxw_.js":"71acbe85bc72401a756e41d823c02b38ad0ac28fe15f321a3daeff16850eccaa","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-Cd9fSvlv.js":"8ae9fa8e2f97b439ead1521f524d873ae21c3d07810ec6a28aa7b7bd12a34503","assets/external-link-CnpybHCa.js":"dee3237e988ae0e27bd48e6947b7fda08b06ae3e0e410b6a9a8cea04f9e60d96","assets/finder-B5eHZLaC.js":"87453952fadd9675ac2dc1ec7d508901bb3f5687ed8fd4a9a123ce91d8a8995d","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BcRIzDiQ.js":"af60247db66af1854446b4d3c472cc06efde8eaf5128e468d312145bea26ecc0","assets/index-B2-HF93j.js":"b971c885b1fa8efe318e2698b5efea57a8f6ae35d9959cfe6602d15c178ee96a","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-oy_yTHOa.js":"4f6ddd26416de8429bdaf4b1b0b03c35a76eaccd7f0ab51609f4464e3a3d302d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CR7Ewr3I.js":"2a7d4a58c68e3d6cd6efc1df2316d1c86b067ad7228a8312a53357adebc944b6","assets/printPage-Bg9izhKi.js":"9c4c2935abad41af8b96a2b4ca50359fb3f3d18d138e2450843e187839efd6b7","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-Dvmh1DS1.js":"f16f97b19974a0adb758db3de69e3a14dd74ab48e7141175814c0ee23b4ff8f8","assets/redo-2-C0VjKFHQ.js":"209548f26b3b7db25d2fec0fa572675f8bc484c518dbfbdc8ffe5921d3bd13df","assets/repeat-2-Cww4ysSN.js":"ec6fcfab5af31662a25bec7e6cc55f2582605af96a83c3f6a245893d2863f96e","assets/zoom-out-Dkr1BzAe.js":"143d1eacbe135625e9dae46a04234a617a3540c995bc1e2350df5ada1a268137","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"914440dc4114a4c681366ff4f11c4dad5e91e2b0ced05b10173b4cc06a2312fe","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
