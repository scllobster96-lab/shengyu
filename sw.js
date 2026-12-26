// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0c974f06935ca8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-DgZnuP-t.js":"95d5c539718baa64be8067f76769e7b27390b64c68cdf4e73e862b34ce33af09","assets/Catalog-CM4S6Dv6.js":"9c8f6d19318c71979cc7ce833acd4038c474773d4e9713f0a0214f808d476e0e","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-DHbDyjGi.js":"dee49f117d3d26f7824599bca21bef5fc301cef88b337e5ae65d56d7b33e49eb","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/Edit-DD7QIE4l.js":"c41c9d8d3748b943f01947a8ee2b9a01be6b5d22373bf62f57f5b55a279dd652","assets/FindRecording-DiEhImo0.js":"99c998a26c64608a4445c5a9848c2ae1ce462c819f7b30918d299b9a9669bec8","assets/Library-BabxaaS-.js":"d5d45a379e66dd4e06274524dfeb6f8826f0e343afccc26a99ae19bac234f7dc","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BZYOZ2qu.js":"b908bdd712fd5b99afb00d0effc8c4d2bf13df5aec70580eb1b19c84c66f7c4f","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-D_LaR8_G.js":"8b51e03f74c533ad592ccfbc779836a5423e864c966f69e883265d305d9d8e48","assets/Room-D7lbgxW4.js":"2aad529ebb3ced6810fdae421991d0451a1e8ea054af4f27109a7e92ced7cbbc","assets/SelectRecording-DonEojWx.js":"6b92293ce7e559366d1d28de495d4eeda967b7627a84728847011884295220e0","assets/SheetStudy-DNERVGBY.js":"9c82df5917b3617703278f9492993b5190d38a3ff62644839d4c8b3e7fb1a667","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/SourcePicture-D1MVfkNK.js":"4a4e6ed3b266ba3849bbc2f0503864d4646acb8180202584a5f30d19ce93d1c9","assets/Storage-CBod92K3.js":"ff5c4e20f5ea3bf56348b13aaa2372d1e54df5519f84818378b548520696bec3","assets/arrow-up-BkqR4Iix.js":"7938285f15d50a278463a623f2911ca8ae3b16f5bcdba5af56cdd09e1c4fb8e2","assets/audition-CPZP6aNW.js":"059aa65355de8a7a31b7009c4a63a4d543a6d715f947dc74e2c4bd26ebe883f1","assets/backup-lG7nHhuC.js":"a22c018912742f4958eac8a613640b7392c24f2139d2c775888aa00e7aae0c84","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-CB_sLqhY.js":"882a5b2fc9a6ed037036e401d08a3f589dc96e90d6adc1e4e43edcaacb0a1f54","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/index-CavvH-c0.css":"2519e60f1363499bdba090f8e8432f4e6b7e429d34ad2f1b999689389dfe1cfa","assets/index-Dx72YOWD.js":"4cfb55047e30de00323a1b9fe1d36ac85dbd31976bcafe2e2522e2e09bb19a63","assets/jsQR-CJgor7oi.js":"d564b38d2289c0e0a6c213a3208a18cad7582fcb447c140bba03c04b844a27fd","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DtVATd8k.js":"a14226095c826dbc1f5e8797c3b0f0c26252f56d11d1521e036cde44972a5590","assets/printPage-BmJNFuBH.js":"e3620981340e35d4b35d72abcba318d88acdfa6e8d5e4f0dec7a89b936f852e7","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-F2BkUcjm.js":"9452f03274cb159d4d1bf540f80335292162c00dd4579d771e50d2b4d1d6ae4e","assets/redo-2-CLo1jrVE.js":"9f499f8982735ffdf10cd34ea81d0002ee33db44b1da539cbba18b57d96e7820","assets/repeat-2-Dx2g8iQX.js":"ad228bf660925e06518254bab73f9e63e83b498dd106a42e249c76838b2639ff","assets/zoom-out-CzxNemwi.js":"4ece5ab79722ff99f56b3b0b64e932f2cfe200ca0ba2a5e41406cc708d0fe12d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"bada399c86af6eea09289dca3be50919f184341c14c4d13fff4fd587db4202dc","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
