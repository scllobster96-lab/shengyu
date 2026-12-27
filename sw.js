// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'4f40b2029eefa8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BFg1U7W_.js":"5e05eb1b3d8776e8c5cdadd0428bd2ac0ed4f6d92ce322d4e2b882e01dafd1fa","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-CHopotKp.js":"4f240a95e948d3796884647b4cdf1d51243d5c3ef1640b7e045d8b64f8a70515","assets/EarCards-B3EAeqkf.js":"d67f8a9345cd83477e5fd4cc882a7c18df339bd57fd264550552e04d49091087","assets/EarCards-Ca3MFG19.css":"8e41fe5cd741735d6b4409012d85e59cac8d8138bbaf4a665f464d5b2208e82c","assets/Edit-BIaBAJQa.js":"f9208e618e4f289209fe6dbe5860d02989b565107cc13c540340ca7dfaa4e8d3","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-GwPfwIrq.js":"7e5a695b8738247f4cb29c16866adf025837af7e4600c69d3d9ef9b2e04eeade","assets/Library-DWtVgALF.js":"34d53373827ee471b3fe59d5e815ce5aa25795a875d6828b13c367497b4c60ce","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-Dx4pAdVf.js":"c1d711d1edcba545cf0c671214115f702af3388db752a2fb128118020a986870","assets/ReadQueue-GKhdIMVw.js":"8299dd2e8688c2469b236187969ff8518f301f6e633b25de7da22c685b8fa5b5","assets/Room-CXdEc6IL.js":"b8a43d002bacbbaed5278ecf06d3a7a9db6c476b041f8d7af62acf33c067c2bf","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-DgYKz5kU.js":"30b9e1c638dc39a913e73a2395e0652f79b2a963c56f2b056b7fe2b55f7f9e1e","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-obYoUSaN.js":"96076d424d18e42307811151afdaac300e7469f08b3d05519dad3fb6065946fe","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BMyFhNDO.js":"a513bd96305fdc192adbf0d5750648dfd93ec6043031ed51b4f8e55946dc5d19","assets/arrow-up-BliVAjoN.js":"0a966260b8024473b8ba4880a175c96651e658446f23e69255493b3792dcc4be","assets/audition-DJ959LEN.js":"3f3003d5af28a2bdcc2cea08345447f7cfc8e193f4fa1ed5f56bcd6060a14caf","assets/backup-uRDloMG9.js":"752aca1db3d70082e3e3045d6a4adb6254aa13680fce7d4a3811afb3669e8876","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-CmPlfmWE.js":"f5d9b5bf8fbc31608f7e5b740e5903a93fc90fcd083ee1d953c7e600c6f81990","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-CJLGQ-ZN.js":"5185a4836677b4cf4045f9303482e4e1bf34775c8b115e8f5a63398f2ff7d907","assets/external-link-Dvi03gWz.js":"bdf9fcf2d5b53fa44e75e406e8b54535e6202422d8c915bc8df48eec6fb1e68c","assets/finder-B3IUlOge.js":"4f169fc1b329f516304250091920b892c50cc3aa0512ab224d1fa9d9deb42c18","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-D03hYkcj.js":"2cdeff3d4a73226f90d7b4b50a0a4a7dc94b58332431980d2b46a245bd1ce938","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-eM--wc0I.js":"b0107520701bee60fe61d2ea4fea0cdd71a301bd757a997fc38e8d1e679ee4bf","assets/jsQR-D2rIybYn.js":"798c38a06736865fe1d761595721ccaf4a8f73278fa3a5251b44a56ccdcf42ab","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BR-uxkfF.js":"6be2c436e5cefe644aa7cdfc02ec6be41cc0a779c98c690b20d7931ffe4bd163","assets/pen-line-eeSJfnoL.js":"a1e6eae7508e1fdecb0bb2aff64a9223363b7ec3e8d5e9520471a68a7fb8bae0","assets/printPage-DBgRnQGX.js":"c6afaee8854afffc5aa539136aa33f15fbae464ab12834dc5ccd409fea323a07","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-C6jnqf1R.js":"065e25bed8aa1d582ab499c53e866cdbc9de3e081d206e554a50c714505d2659","assets/redo-2-DpvdeO1B.js":"cbcb22190900ae6839e274ab85f9d4bd2c9b5be297f3796f0b41987c01aa5b40","assets/repeat-2-DU1aygUa.js":"8b9e7ee003ac66cf9e65331ba3fd64aa15d1666c8336af971247fdc5b21b49a2","assets/scan-line-BT-wSWji.js":"77785a65f46e0837ab43a58a41557449414543f8d200979ccf8de584d2f868b4","assets/zoom-out-DWQnsIye.js":"742923642a4ab99dec3f958e28d9b8743985e669f4f1f9e21f27b0f132371701","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5ea34fbc5e2647ef041ccb04ab40470d81557b0640a0608c763ef8d39c2184ee","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
