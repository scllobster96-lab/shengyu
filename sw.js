// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'ae5aefb0637aa7'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BZEzeOcr.js":"c3ddc74e0a844d26b222e04dc33cc2ee52739f1d30ed42adb0f4f002264f4976","assets/Catalog-CldNfUbQ.js":"3c318ae96aaf84b788737d8ceaf66515e115684cdbb1a454dcf479541e8461d4","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-CniiA764.js":"59230c58af88e063d174431d0ef400d459d16d8cb7ce381e58577aca9b906036","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-BlIuDy5U.js":"bba6106ee2723bbbee4b25fb852a8ae7406d89d3962e38d8f93643232fb73f5a","assets/Edit-Borw-KmT.css":"641f497002297e6472be691aecb3dae9b1e0dccedef99105015d799c43a1676b","assets/FindRecording-D8QpcGp9.js":"920f9e9e79d3c0ec15fc35d5da200fddf47dee8452de12f7b78876f198eba073","assets/Library-DaCwnvwc.js":"9da3ef0482d023b181cbce7016e5b9bb4dcbcd2ef18745c59b03accfd4618cc3","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BYyyf4C5.js":"c1c2d96a23dc3a584fd866c2e3443de39d18c2331f378ca8c5c9e3ee957f7230","assets/ReadChecks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/ReadQueue-Cd9iQEk8.js":"fc42b6535fb313e23994d015e5233f84ad448924cb9ea164e951e3b611de1650","assets/Room-DKqv9Aje.js":"10f0d9ce036d5d0efbc176e526de1f01706ab03cbc65c00126a84458cd6178d8","assets/SelectRecording-Ctiicp0V.js":"e0afb693d129fc6dcda8ce7f0b501917067b562212683415c5c168c4676a9430","assets/SheetStudy-BpcIMbmg.js":"bea4311848982e8d7ab8596bdaf6b1df6276af167aaba6be42cddf64505bca7c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-Cb_CMr2b.css":"320eae8baa4d73507d4b0bb017652ee5fc474f3f2fb41c624086a8cfd5684280","assets/SourcePicture-DGJsXiSs.js":"b041c91f48132f66b2c05e7053400dd57c5d7120c23df34a9c3da77a0ab896c0","assets/Storage-5mUYVgLb.js":"42e278cd71efd7659aad53a7b81cd5878fd53756d0aded26f2a09a40b21a844e","assets/arrow-up-Bz3GkN2i.js":"34c73e32aaa0c39b764cf8d93d40f7a4213c4f87a1e090234b0972a82920948b","assets/audition-CBpZ-W68.js":"931b6cc725efd10a4876235b70e1830ab66f76fab1690489e9ba232176be6982","assets/backup-o_z1i9vK.js":"6ab74c8a888b93e65989801b52c07c6d08b1c2f41c60c31c4c86c2d75288c0ad","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/copy-nqsgf5vR.js":"2a9d6af802296ba39436911b1b217191305ecc0852847f3afe6507efeaf1c76d","assets/external-link-5l_DHrCr.js":"11da368e6218928dff1828f842336e2bad9fe6987e474bfccd1cc93f3cbdd281","assets/finder-BGY0AtGG.js":"26e44623eaa7ad3df2c489c8d99fea67673c872681048d0fb7d21bbcd71e09b7","assets/finder-BI6fqg_P.js":"3da9bd5dafa0cb8bf0d6abfee3e2ad8d9e67f46200efcea479172a0b813a9c19","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/index-CpRVZ193.js":"d9c15c41d67398e15cabadeee46da367978be6602663825fcd8e02f72fec7fb2","assets/index-k-x_QE1U.css":"122ffa3d8fbd9da0bf20006cbafd170e4fbe14aee317f3219951b455f9e7ac2c","assets/jsQR-BrWvzZ4k.js":"39fa77357ce041c70102e573984c93f3b89c5b65668e0eb2650fe3b0514021ca","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-5G4dNlDn.js":"75021c10497f7311e2778ab4fa929946177df1dc28e25458d5e7aa73ae258a7e","assets/printPage-By3Fa6Wg.js":"5d58987d2dad15e032d5901e2b7c0686f900af8f1958baea3137c5416c3cf09f","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-CiUFczDy.js":"1bf1ac54d0effbd434dd017bfa010acc83fc5492963336ccc40fcaf551e4ee90","assets/redo-2-vZlsshvu.js":"9ee6f23f66461dd23cd8130a3e382c8deb6482e1698e9bdd82778c2c2f0d96c7","assets/repeat-2-BEqZLr0v.js":"bc9f6f7f0bc3110a86b70bcd50880adefc898817ca1e6bdcaaeabff2f2bf1688","assets/zoom-out-QfhcPoA3.js":"852c533c403ce1007adef2c1be1723e9c9c6c6003fd085e03eaa8ebafe74c9af","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"1bdae12069d33a20b1f172cb5a2297aa086ca89da762240f5ad255021474659d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
