// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f94b5ec6df87f7'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BXZYJPnb.js":"5bc37ec44bc84f92d8f5ee9b1497c920f183f40049977aa13b90257874d7a046","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-D9JUdGXe.js":"3d5e3d56252ee6a6b95dde13fec68a8c844f6f14144b11384f0e6e5d357d8733","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-Ug9qddxa.js":"9b179a6a4eb37b67f5581881601352d0d5155554c69cbd9750da9113313a962d","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CZNRm6ZD.js":"8144a4f798d620ed13ab43926f61a6a4c42559c25c972b0e6e3d5f086461e8ad","assets/FindRecording-CWsEKMEy.js":"86a66090e5735f9732be5ae587dc54b16a4657182864aee6bc80240eefd1b4ae","assets/Library-CxZXqqVH.js":"7dde1294c5c3bc901a24c1284a0cc5487a71bf0a642724fdb7b23849d7d0c561","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-DEv_HmQ7.js":"ef2bfd7e1906cd2ac7c2c22729ee18992011ca1aef771e4cc99d5707a8a58238","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Materials-BmFpSboq.js":"d6f805a55839cfea3d12a7b3eaa44a0941dc9e9fbb13b76b3a7a33c30b031735","assets/Materials-DxW-2wdx.css":"26e2564473d3ac10b5fd864439e0c6f6f8bead370ac873bcd5c9e644e0b50d3e","assets/ReadChecks-Djfwm0f3.js":"d2db6e8230d3ccc1d0864a92e83dbebf5bb1818d80a916dcfb1d565ad44db8ae","assets/ReadQueue-Df9I_cg6.js":"2958f94fd3250da88856bf3a20d0c1fbdc939684c740a93afa3c95dd9478bf49","assets/Room-BvdWlUHK.js":"6894a8573ecd4323a1f42b4c04641c834b67577a28b8382ae1f480da60702786","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/SelectRecording-C_TigXnL.js":"42559d13c07142ee17b35142a01996b933d7e17482e137c6ca24a0df1652c513","assets/SheetStudy-C8SQjXle.js":"e5d0c096cc6831b48a360b8d12687125c0934de9905b26c10db06e08b884b5ca","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CIicFcYK.js":"473a6ec3ad5700347fb0e1f304b8ad75084e6351d252fd6ca5749d94eb699802","assets/arrow-up-Cd5mvIoa.js":"09ceb39c7184d66565b6762e8001650469f60444a49419607ef1ec9449e4be46","assets/audio-1WYdlKTR.js":"7db45b286c90b3f047b7f9dccd588a26fc1be7ec047de66d54842a578f929b9c","assets/audition-CFe_-vTx.js":"e61345824d88d884e1abbe547e1940168d50d723a82d1a69e41fb369f5c6fc55","assets/backup-rctD8hwL.js":"89ca9d178315a38ae84593e93e5f4d0573556723afd2e66bb409f7a9e8c96ed5","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-DMMExAkz.js":"d0fcc21eb0f0c11f101530c3f721f05b21e87fb95490ee38ba6c8c554ba70125","assets/circle-check-DClov7-e.js":"8ade2931216e79ef5ac60322bb56cabb0f5e976250a4e7a2aa8e2194d20ad08e","assets/copy-BW5G7q02.js":"56368e0a52c5382d4b986759df1c2c9acee1da96ed3ac67a6bc87d493cb3767d","assets/external-link-CXejibAm.js":"42f7b60ce845922f0dab74952d8249ab207b8769fc94f33cb900edfc2101a7f6","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CVXDd17l.js":"1070120eedd9b64c146b00046506becd09c8a0ef7676dcae0049da94d394f61a","assets/finder-c7q1pfg9.js":"d1e20821cbd13c8591f9ea6ead0f8ba94c464e5ea08da6b641e3634391ebfa6e","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-b7c9yQ91.js":"86cb5aa1dd95efd716bccd416fd1054e513bcad65a885226f23e11b8b28cc8b0","assets/jsQR-fAHfNnkh.js":"61c1e5e77cb4164be3541e3d1ed9546340487dbcbef356ce74c3bf120184ddb2","assets/linkCandidates-CwdVqmm9.js":"81c77481f99219135f75aaf505dfcbc5a9271d5f81af2093ad42baccaeb13dca","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D9KexJXc.js":"edf3090f5e9db2a1ac438b0ad6e71f8f4ed4b11b4ba692aae1647447446ae056","assets/pen-line-CB_pR-ZX.js":"0a8020f5f52cedec3b5937b70f67eeb8c186331ef9e5dd6ef61da031950d7512","assets/printPage-DH8RiVsp.js":"9f6e34f5012f0d62af5cad5c81c4444958db6b763bea8cf6fea09de575813c08","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-D8abYpe1.js":"6a2ae7c67acf76afd612301f2e6d38335b081fdf28675d63c64c099d12eb0ccd","assets/repeat-2-Da-qWq45.js":"6027c89b6624a073bf5a3ce4281189c3f818f4b7d34996611712fb98b358c039","assets/scan-line-D_48ctLx.js":"cb3db7b2feae3e66ff845f3ec496c9ed3b0fbededfbfafc804c9da555b67c277","assets/zoom-out-WKArm61R.js":"d88865d5c9a6e388ae32d24a498a50dec320950717ceefdb7a7be4bcfdb49b44","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"97de189973818b7f6fb98106e0995b437db303f66665a81f4feb65040b6309d9","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
