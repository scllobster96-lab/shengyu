// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'29adfb8bdd56b0'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-igVC4TXM.js":"973aaa696927417badb3ea6d1c35a5965ce404a372607bc099b619535891f096","assets/Catalog-CU-jn8uC.js":"fb909f4727e1723ec16af38a468273d23247f74689964b197ba73ae7425429b5","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Bve5-Kkp.js":"8b9457c4dff76846f4ac4e1e10e762dcf104540aed3712eb8336741617c22745","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Bb7mNr1x.js":"78212eafde9aab946372045f982f423009accff976dde14a6ef6c51376e07674","assets/FindRecording-iVNq5mMs.js":"4eaed65ea4c25ef363b1a5a758fd6ddd6af438a8a59ce007410b3eb6d85535b1","assets/Library-CWEGCQHM.js":"1ac541df1ccb09176e2c52d81c7dc9ab7b00351b7d73fddc29274b1750a16bfc","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-DtjVf88W.css":"f30fa32e3f6e122d79dba3f2e9e0e74e03ec2d7e9860cb88d328c88f3f92d166","assets/Manager-dnbjdLet.js":"9cc03e78010e544756eacc38a296c80af6a4873fde2d905cabe8314d8122026e","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-n6A6GNBJ.js":"1dd80dd197ebdde05a324f2cc9e43265e48f7d8892127072b872d59687a710a1","assets/ReadChecks-BFgsbZiH.js":"d2eed6806277b6f90223f82936a456d46a18757bd740147783db7fdc167bc00c","assets/ReadQueue-o-0pPGSi.js":"757c9ca39697600619a93a39d660571f29ebabece37d16e2088c316acff1f412","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/Room-D4DAjVDS.js":"e13f2f3717a3eb526cfd1a7273c5a5292503e3e97d484229ee5a8f7d53360242","assets/SelectRecording-DL-laPiw.js":"333402f8aa95a401241fbb902de55e6d11cb67a8d7be2b98a52ed4bf3a8de2f7","assets/SheetStudy-BrBV3-F4.js":"9097c70f65e082bac70756e505a6b091befafbc16482ee72718eee5e8d537fd6","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BhX6CB31.js":"2eb7daac6a5e96f2a2202ec1ecdc8a1ac04f5879a565529035b283c5e32f490e","assets/arrow-up-Dze4o4sA.js":"68e78f0df8aa9937fd56d5e7a9daa151aea80c65cca8f0636d44ec2a3323249c","assets/audio-DKXOzpRB.js":"c8ef53e68cc65394bc24f3ee18807be04b43268f13e391b97e73ee6c2b107c4f","assets/audition-CAInozbo.js":"9b2bf0be38449ea4d4cbab986127f88579cffceeb687cb31219ed0f1637ed47a","assets/backup-BXT_TAJB.js":"a7cc327a6edc0cec644da1a5dde3846b9c203a077586e98bd4ee05b677755b14","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-BC5bjvA9.js":"e4c63443ddf957722d888e0d9a78ada9055493fdf755dc87444d2c928f3cee29","assets/checks-CMOgD3zB.js":"78e8093088b4114b8e85758437532a0ca4a87492bc2ca49c8c21b30a1ba0602e","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/circle-check-QQ1FuCKv.js":"42e3424a7a6b5ae97ba4925e1a0ec0661054cb0ffc15d6025c889cbfec75bffd","assets/copy-BFE8bTTX.js":"8551fe2dc60fa17a36d248392adc2dac646a4d0391915d2f432fe7bb80fc8879","assets/external-link-BTbywk0r.js":"cc1d3b2d865f253ccf0a0eb3c95d3d008e96c97eb42a0db1c682fac7c4c81778","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-DR_-6vYH.js":"88a1b4e41fa3c80a410b915705992e040e877460be2e5a7ba3b5ac903e27e744","assets/finder-DU3aczgx.js":"627b9c76a46538aab437ab01485d791d936555ffff307658b27c842cf57b1478","assets/index-DzreD44J.css":"506e6ca869c0921439866219280de742b735345bb2744185b4f2ed719db2a451","assets/index-gAnz_gvm.js":"01be2f7de17ed266e67df53d7a65b078dfb4ed5332a291b3b97449707f254942","assets/jsQR-Cx8LVxkV.js":"eb976abff14b42cd849c17bf48ad8b173cee038dd44f30842b8d9030135d5c45","assets/linkCandidates-Dp4wwDP6.js":"07fae05be835f4ba8586bd82fae72960d860773df49983133f34afa3eb763cba","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-DnLT2EwV.js":"eac4318d04c31b035255de1c0a3b88c96cf5d549ad546205ec9e5a70496c40ca","assets/pen-line-CrCFUxy0.js":"b894a6c227f02f3a90c8ed02250ba0261402f706ce8a8599eb56cb4d9ff0c081","assets/printPage-CjDX83nP.js":"bca1b1119943bf1ae364ae98700ac128f8510bdfadb1048d7ffe2935be97ab32","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BRcXIG95.js":"2e7b0a32a59d931b5d1a1dac82edc11aa931f535cdba87756ef9fc1e2d18b0c1","assets/repeat-2-BdZO7Hs7.js":"707c3a4505618a33ec1c70a63f639ed9e6f53b343defee43a967acc589d2a6dd","assets/scan-line-5o8XcUG_.js":"487599c819d6f3703c71ee06940f541518e5949a02bd6602efca945ab3eb38af","assets/zoom-out-DphmgTBV.js":"c5e556e2347109853380a37b3f0f95975d4df53c6cda325f26ad36078578e4bb","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"2e04117cc0d23039c04f65253e0269dbbba1b9ed6c04a3e5022e93cdb2fc79db","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
