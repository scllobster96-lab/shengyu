// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'8456339ba6a112'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BYLS71MA.js":"2cd09f7f5a58e8ef926d06b554fdc040683a297d4b9a3251c96b3d592bbd5956","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-bCAx44ps.js":"c919cabd38209f6b6b156f0d0bae0216c427405d716b0f25005663ff04bd1baa","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/EarCards-DygQZ7Bi.js":"911a9cd9a4631552355a7bea79436850583bb2b166788a82d5ad5a882a820f49","assets/Edit-DTMu5tla.js":"54d516f6c0361fcae3a717d7017e2a44a3509a708c34b4e110bc622baeba37c3","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/FindRecording-DG31ZdHE.js":"bff9ee831c9dd6f29f49e4f7d31e34f909bde2cad854c9ddba47e0e9d089371e","assets/FindRecording-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/Library-Db-7zohD.js":"e7b3ca56cf4a1ca1baf797072ed1cd09d0937fb8be9691b0b1890de9ed7a6d48","assets/ReadQueue-BpECRZn1.js":"6d794e364491e7353c81eac1c564e2d5392250d5c4d99ed46bec998a326c3108","assets/Room-DIA8cNPE.js":"b16e78e1414b7a0b8eb84df920a3cc78da1efd9bb8fed94a78c9211b24b858b4","assets/SheetStudy-B7z8_aln.js":"8d989512399d15a13e037b78ba58f10ebb4bcd09d91148c5fb0cf3a43f68e1ed","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-CLYOf8rE.js":"52cf74a19532323dec9a85e05e887d77baa1447c2b020d6e8bafd00979403835","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-C116eXgP.css":"c7e7f6791da1dbb4e576855121dd98d445fe6edc7dab82aeaa1fd3b731abbd27","assets/SourcePicture-sWdxzb51.js":"f5e3411a7d5f9f4675b933d9b8e4e600f003bcca6ebc4f901957af77b6c93792","assets/Storage-D--BqKcD.js":"7bfbd768c13271c32a9e10d7227ea4d6d7c07adac06ee36e3d3ef39904d47d7c","assets/WorkChoices-MwHQLDn3.js":"08b9a2474e813391ac898d403cca64102b20027e5b6749f5945924053878e1f1","assets/audition-Czao9drW.js":"2bac6cd96dccddb755664f8376d68082bdf3987fa6b6494c656da1819b129f18","assets/backup-BjFr2Xt5.js":"5215c08fa3fe779e694da09b1512aa4ca1fa203e140b6ea63ea342819d393a0c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-BXkH1gAN.js":"a91e1297faf4338dc4e9124980b5a4fc723df215dc8317e5c0c7f05ef1c0d556","assets/guitar-HZ8uJnJO.css":"422bece97781d9c9bb5704cc95c6f762b0aed2aa088a5e32b540f1e18d2b142a","assets/guitar-UgQXa-uf.js":"e8d2a83627be0fea46174761bccb215da33c3b5b57e9b515fb678817e0d5e907","assets/guitar-l2rCcNUq.js":"4fed90924ce91ade37b2ca717105af0c61833a15fa9e09f89da5100e2facd419","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/index-DvLMWWSP.js":"87b722d2f5d4ecc2b93fd96054dc1baf418f2c67aebc3a5bfde7c6049f2d1334","assets/intake-oGPQnoNf.js":"095a084617fead8750a59a1662e75c2e78db957cab37db714b936e4795c11cd1","assets/jsQR-CgS6gDID.js":"71f77aacedd991857cc15e8baec3896fa9d7069d949662ae09487f8d7b6a746e","assets/library-DWjE2zm-.js":"4946cec16574c1460104084f6dc154ba83cfe38d3dca2bc4b200bba0430678fb","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-C4lgUakA.js":"2e16890eafa596657f0ee45c6e2adbf29fc197409a9caa34682a91b6eef88320","assets/printPage-Dw8Nk78t.js":"e466067c2603f9004c8f28e5a5c0c19806897e55a7ed0ab2acc6b4554123db30","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-DkuH8SZh.js":"811c591ba41981b1dc6299a025ee7b92c53fb0d2c86d498ea202313c19f29fad","assets/repeat-2-3pRnZz8b.js":"0bb29f065e4299e25f61dec7f8cf9498ad19190a2c5fd3ff8a08d8b1c8cc6d9a","assets/star-ei2PJMSN.js":"5916d4f0e3cc8abc86cfa98824a7db61d36f8a015db9132604ba640995ba5e37","assets/zoom-out-BZ1aJMf-.js":"f0023b004b31290ef072fddc1e7f304f2e48f0437fba8da667ca68869a175551","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"eb9074cbf41300a62eb6bf57537ff5b98ae43da9254c368a0ca50316c0ff826b","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
