// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'c14d2482041046'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Bpe1wR3y.js":"5fbed3eb5ca26036d8ce2cb889da9bf78eb948820c94212befd22b0deafaff86","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CQx-2q8j.js":"bea83a51ac544f73f2951ae489f2da84c4d792af623acc081551b7bd828cde48","assets/EarCards-BYZ-LfKr.css":"3e83db56f5e8734061381b512d76290eff98dcc533184577790e968329d384b7","assets/EarCards-jGxAA8d2.js":"dc99a8821f4ad42d9c48769e0cbe0c3aa117cf00eee4b7dded0006b0146ac1d6","assets/Edit-CZ8avl1r.js":"46890a71db87b1c3327f243d144dac10ff26f06d00bce7d77224f995f8ab5e18","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-Cqv3gvI-.js":"96c442109a66251d47c1d747be4430b6965746c60c3a1fcde7945157ac1f95f1","assets/Library-89u6vThI.js":"d7ac9d2cf1eb0e94b71903e82c015283a5d8dd2b4e416d15fb3183f99faee4b8","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-ChU3zn02.js":"ab4127d05fa0140f9e5f8cd6df369f204862268ecb80cd75a47e43f0b1a2d2a8","assets/ReadQueue-iR4JgZDh.js":"d263948c0e5ffa3e68f65455f6389588d761c0b8fe80287fbdbf99d2b06b257f","assets/Room-BNS0AVP0.js":"a91dbe6c282803644041949743b3fda36c011835a50b9324bf5c05137a81ac8c","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-BThUV61r.js":"4129523c1d67110e6209cdaaa510bf952db4e5ed8211d36d06e0dfa27f9bc7d0","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-lzlz2NSo.js":"fd9cd85e4a26d383b2c60a371c45e2d2d38cb6455e61968262d6f82b014aefd8","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BrmXDe57.js":"dd14025465be1d9b14305eb1a26b1ea40a7f39f950b5aa4cce99e28f537d8fd9","assets/arrow-up-B0xM7MkJ.js":"e58754fcd5d0920f5677f25d98422051a62aa80405f939805a9c6edfd7edb185","assets/audition-CYDaVeBC.js":"dd6a99f2d3b4f9a7bdb106b942d67f077d7462fb081380341e9b241517700564","assets/backup-C50pthb5.js":"617a23da95d4695ae9e48c4e13acd62e2560b4502c7c91d0aff4a4c3af8091d6","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/checks-mWJdfQEW.js":"8870fbb75e265dfe251b339d868ae1ca617572555059404c453827b0be88e7a9","assets/copy-CMVukQM7.js":"12c85cd688f12fa9ac1146891211c3f9cc09d03406d3f3ca45c2bfc1f810cffd","assets/external-link-Bj3LJQF2.js":"5a61dc03bb95c784a9f59edad46f49a5cc60d3bd117533c33553fd98de9f3a92","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-qN_3sTAr.js":"3e66952e1d632adc5c216a15617dbe94c618365a424925977d2b64372fb8c90c","assets/finder-u9qUKsYv.js":"937b8355be66af6c63022500e3a9ffa75a7ebffd3d26954a0937000965040784","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-CMueqyY0.js":"5376a96eb1d546b209594c7adfb97dfbd21075e922e83f1f1f9cb75e36f98f83","assets/jsQR-N15ej10K.js":"b5a121f92b4d432069200a8565c7ac3036bf06b7614d35059f34c6cdb7b955a3","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CgHrgqI1.js":"080f03f43df5f1a0a99387716cafb83ea6ac1af92461ab9f0b33df1901530cbb","assets/printPage-BrzJauOD.js":"60261d5ed2ede6d07b7fcf4d0b59cac7a2892b2dda193b7b1e3ed7e3bfb1ae32","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-CxGowJBn.js":"bf29e269ccef3e7889152d0cdb037474e309fe5e37a80db2aee125ee3d220968","assets/redo-2-Dgvqw-6z.js":"0d1710aab97f1e51fa2b31d1b94f3e72bb9fafa1acafca99c8d39932c67b65c2","assets/repeat-2-CUSd4ORW.js":"ca1aeaa913c4451eb00dc80aad603acf6bd36cdd76cd724dcf381239d93280ec","assets/zoom-out-DyqZYQlL.js":"26b4b6018d5b76db195fea19bcfd1de7b9559eff6cbf8b155395cfbadc90a079","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"c1a4ece24befec7cdd9c64f3b0156cb3816e82012fe9aeac66a17d39c23e4bd3","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
