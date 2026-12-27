// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'9d42ad22e366c8'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-sr7OzRTk.js":"62f7f2b3726a16baef8bbba83b1e0f69ff4f327847018d979bb7cc476c5ac708","assets/Catalog-8rYWXf9q.js":"370923155878aefe754fce1dea5007f63c23b6dba06e19c3e34835149c56d691","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-Dz_Veiqy.js":"dab3c1f66913e8e092d9ac8e9479ae4f3a95ae201e5d661b2f37c42d82fe98c2","assets/Edit-BS4YKb4p.js":"e39dae3e701b2e8ac7850ee07b45eb58d778ee222627c0196973d707472ca511","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-CO0tyBGL.js":"9779db38c88a441ee0cd143e118dd2de0af4686c24b2cfbfa072c18fd165bbcd","assets/Library-D3o-y_ls.js":"71feb1aa3827f8fac39fde5428a4da70c8dd7218463ee5dc73ce99219215d377","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-BwCkFgWZ.js":"890ccb6247e51ca30065edd172892ba664a63554046a8a57e8d5788141024391","assets/ReadQueue-sjaKttfu.js":"0e7c7e9b2bde1a0e13f7aefaef9cb64686c9b4ae8d86c81b95be47112dd881fe","assets/Room-CVXk7PVb.js":"1c7121182dc54495911f0eaea01574164d0127f6dbd26a1065f1d4bd2fa5e137","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-CKGe_oXC.js":"4a9395c8dabdd774929448118faeecd0d5d4ae64b65b8a160998a395529e3f89","assets/SheetStudy-DLBYB_VP.js":"0ea53b984e5744f4ae5de34605d808c50acad7d0c20429e0ff5c42319585de5c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Sbta8oZd.js":"76fdb8d96c121bd48a0f4c0c9b3d26bf11acdcd21a729cee2763b8d29b3e1595","assets/arrow-up-fyMa2_9q.js":"2d18839012e966cff5121a8a88eba1bb8a1b1b6985fe357f0e572fdeb203ee29","assets/audio-BEeRQIBf.js":"60a510b63532653526e985f422f3745d92eba0d4145c942628c200d3af8e2532","assets/audition-ChmcB0fZ.js":"85fadb6936528b429fdf6355270ceebccaf842a2dff321aee900d6e7d4b08dff","assets/backup-gf-tqEek.js":"fcbf11556ef4f8b9ac1f64512e111b66e7adfe373280e7450f0ab8677dad72f4","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DtNzbPHw.js":"7cbc9707100f4c6f7b0bc456d8e515ab66cd77db1f9abe082a3c2c6d9893c657","assets/circle-check-BAIkuYZ9.js":"a854eae5ce591cdb2d762604203cd1c5f684951548990d9bae023987cf7845ee","assets/copy-DemQbhzV.js":"ae960caf32670e250928acc41678f82cf82ff7a6912852fff253c89b6d412b32","assets/external-link-CEMFjs56.js":"f3596e116b54df9d23983495344f7c82eb79b2d14a0981988eaddfb8089622bf","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-D1LEP2JU.js":"4883d5959e32f3095e4f92e41fff4f558758885d1d68c43aa8be066ed81bc740","assets/finder-HG0TVUDh.js":"dadff7bcec5ce8912d03c8c38e0013131a4ad6b1af224ad870573b87d3cd6121","assets/index-CD1KcIyL.js":"1473ece61dac2481979f244e0b2819db9ebe53b337ae834e0c3cba9de9187bb8","assets/index-DH4vD_ig.css":"8bb67ed47762875287c63555221673b1260000117714c011cc94ca55981c7961","assets/jsQR-IkjvCsue.js":"788ea786653bb361f609710645db07ffe36d6dcdc8c11e256bf5e9b8292335c0","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-edThu7RS.js":"7ef6443ed941bc7fe5c333a6467ab55ffca5299e09f9d9274f7434fe3479ef41","assets/pen-line-DoZqNKVq.js":"554cc8d6e715f1ba4203dba956ad76c6ade2fa603797ecae9593f4fa49480e10","assets/printPage-B_EhQ1gA.js":"ccc347b349e9e8313f1674e4a50a9602912914bc841029db2e573af4b8fb629e","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BD7tR3fH.js":"e58b86bd126bd11fb2610d9f5cb470a1ef38696b2b032bb68d25fc547e1ad8dd","assets/repeat-2-zJseZESl.js":"74f7484df7cd2fb7130e92511da6f4bfe5f191cfaa8678e8daffb39be476f1af","assets/scan-line-CJVUO-ZW.js":"66e4d0756139b7dd839802029268d2c619b862567e06c27f4e91d0982366f100","assets/zoom-out-t0PEVXSL.js":"463ee7e692482aae75d503ccf3a89e0ccb91ab40d2dc8b826578eb0bc21ef006","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"cadbd253a8974d1cb9dd4315903278ec79f086e2be86277491fd56571a135c50","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
