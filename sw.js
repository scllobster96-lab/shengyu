// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'c06dbab74c59c6'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-8rWxf9p1.js":"f16c32c0aec402b9e4026f0872d6337dc87f3b7d7891623ba51753b4562d9b3a","assets/Catalog-B7OCkn6m.js":"d9c4392bac5b658e3f00e3cd8ca151d70e0df95b9fd4d407c593bccfac83ee13","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-BGVvz_U0.js":"8a9869b4a5996496e81966f9b2b52359af98d964aca8f0dca82223eff83197b4","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/Edit-DaMIXfWT.js":"392efaf717cea49892a688f2f0b56a9f81dae8ff60b8d2c5e929f8dfadead3d7","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-gZqtu0yE.js":"ae96713dd71738129c0e273635ede6a6a8fff60020ed3609bd4c9a8be5a4cf32","assets/Library-B63BA8Gt.js":"fcaf0b13809eabe5c0e2aa810697d451a704283b4a5f2d2572a73b193210244a","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BWiZzcDg.js":"8eb5c1f98fc5985e49204fa5a9b2b76364a699e077ff967b909cd479ff9e64fd","assets/ReadQueue-DkvWMk6M.js":"a818c766a84847fbb3ac41753ef38336ad8d7f3ff886446cc105fd32ae569fca","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/Room-DuSMwlpd.js":"05e551f7b082fda0cc4ac3a9b0f24ce68e163484c1d5ad21264275c4ca491911","assets/SelectRecording-DUc8Jn1W.js":"7daac0cdccfc776031f306e31763f872f568bc497fdd70a780c34d2cbc9439b1","assets/SheetStudy-BsFHrp8G.js":"3c9ab1a10aa55f51084283fdc7e8d1baeaf11c3b75f74ecec5ad8f3ba6a09f55","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CzisgpAs.js":"16393daf147299d0267ed3dc8397dacc03308e3440d0f05430d301d2987eb41f","assets/arrow-up-C-8Riyrh.js":"4927d43a4be32b53b37653d495322956383133c880320d8a385d1fb79b0533ba","assets/audio-CXVZFaRq.js":"0d149d60fdc3e8c7d9ebc52dfbf2b3fe1406f838eb306949cf6ef62884d41022","assets/audition-DGOPOT4g.js":"40167c4160c622d3d3266aa25e4808f126585f5b8ce8781941a342a0c915593a","assets/backup-DnX0sFWs.js":"74bbfb79078ee02e9b4bb4625fc71a69cab2f444f981971cd50f2d7fa2f72dd6","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-CYcBDUJe.js":"be5d727ec4195af5003a5b8b53bd31be9e2d7f5f11a3249432796221edfe36de","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-ClWt1_4y.js":"82d5248a45182f11b268e68005175b30e520cbc934b727010d102473877c3ab1","assets/copy-DChGV6Kv.js":"6422965cee5d0dfe321b5665e5c669f91ff5c0f2790829ccc10c559ec709d989","assets/external-link-C10gc_SV.js":"eb70d72c0a6cda1a2fc5fb85d5c4aa3049acd4032841f5bfae26005efc7e97cf","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-Cpe3TSg-.js":"332ea8000edb7cba27adfd18a9768436ac834833c65eb7a0b9142c70b4531b7a","assets/finder-CwkjphgF.js":"5eb0078a712d9b2671fa5b563d0660352d13cda936551fc3fe1982e07865626c","assets/index-D7qpkmcY.css":"3bc47bc01bc689f818344792c54338eed2a1bf7989f56a15df0f5f30594bbea2","assets/index-DSDe56g6.js":"2979fc40081a62956dafbae7d443dd346c17b6da6720b690ba07dfb9aefb62f3","assets/jsQR-Cf426Ey-.js":"2f917d8ea58eed4f711be0af320e5777407e7c6020fcc5c4191d972f5fbd6d1d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-ObEphWh8.js":"45b09d3c90e647ab22ed18d0e2ec183d475959b75f83a234dd193e1f3493a195","assets/pen-line-Cu-ZDQFF.js":"b84923ce45a5d10f5d8df39851ca2bf24a4326cc05850f2acb257328f8dd83ca","assets/printPage-aJgXcZPo.js":"d9461317127a85925df23f65e44a781e6c04e9e0f9ac4b1fdafb82297c78077c","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BdluXQxw.js":"547b170aacf46c6a674b564b761f43e2ac3946cca9937446da96ed95ce20cc00","assets/repeat-2-DVavmxMf.js":"80bf1a5bee4ceed496fde5ca4e7b5e35782b8a508036b8c155051c8e0e1bad05","assets/scan-line-DaT22T7E.js":"bcbfdf3064d52fa3ceb1638474f356a34af991858a4ff35a60bbb59d9d97e739","assets/zoom-out-CGGaHNZy.js":"1c9a84d345e0f89153589fb2d7f7abbd07c3af40d7313b8ef4664d7011b45db0","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"48019d36eb5f705b0886e4fda6d1964e139fdafed167f582ef322392f258abc3","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
