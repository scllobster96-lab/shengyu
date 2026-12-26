// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'9def6296540241'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-C-r5KhVC.js":"20c8fc5551cbe48670beafe148d24d892ca2d45a38aa3eff86a6b6df0b155401","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/Catalog-zhvoW3xj.js":"ea81354599f491aa2bede45c29ddb4b09f9f5c6fb11755c270d8f68c602f74c8","assets/EarCards-D0eSLvlX.js":"5748b6edb4cb6eec4b694d4c4ec4a8254e388da065cd6e32dc799380a3d21dd2","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-CHOPchkV.js":"55150d2149cf4d20053f68a3c1a792c918446f63cd464f3ea128f333df0d9ba7","assets/Edit-DVqANAPy.css":"e6933f09c0a8943e99caca48d9e794a076e5a33da63c5c407549df53a1079be3","assets/FindRecording-C3L28NJQ.js":"71d5eae9492b0aa35bf6b6f2f8ac863c02c2aa7353cae542db3db7763e877d03","assets/FindRecording-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/Library-DC-0YWPO.js":"a61632b8f88644611a4cd6c939644fc8cba93d06b2b8fcf22cdb0ff623b4a746","assets/ReadQueue-aHHGYwqp.js":"d173b2ec5fce59d776958081cd550c43559f8f26f78cb87c73fa57effc123672","assets/Room-BqZZLllK.js":"a41af220ccfd4eacfa4527d825fff2ed3eae190077d9b0f7f1067f24e5e8aee1","assets/SheetStudy-D7VhK5-Z.js":"ab9fdf44fd306db4dd634775813f52846fdee2176876376fec64ef0416e65906","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-CxeaWXy9.js":"68f0b5beef1373806edc6b96c0684784bde48dca009d3c605ad505be6141e164","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-B__RNQF0.js":"c975bb887809f51109539ace2099bd44587ceb0d6301babac52dd67c132abc0a","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/Storage-Bwry3dK1.js":"714aa79a66148637e4f07e1be27b04f9463d3503fc07ab09a4ac810ee5210c29","assets/WorkChoices-DaiLciVK.js":"45b6fb4508ea983cb23256a81aa109e42c9df450bc5f2e849bcf3c04aa902819","assets/audition-BHo6kyLg.js":"fe17042f8968697890f72ae7876c0917043d839557064c1acc1dd2d9794689c6","assets/backup-aIcFTPE7.js":"2e7bc940674e97d893391d30de4315658e6782a7fbf1905d51088be72a0f8bdf","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-FXrFTK5-.js":"87a1c793fce334fd8a2c949db7e3c81375fb81bf9323625896d339ef29fd6ceb","assets/guitar-BE3LJkv7.js":"38fec143a326a1eba94ce605c1433bb67ddfcb88d79a594760917ab235c34111","assets/guitar-Che2GDBH.js":"738fb8a3b760d8534f87a79afc36c7729eaefffa9e148c5322aab1151a517771","assets/guitar-m_UoszNY.css":"5cfcd6a6624d5a7cc94007a7b0f5b5acdb8a886cf4c96abf15682c4ecdd84003","assets/index-DLyOYiXG.js":"e72b4cbe0b8df415312d60ca26dd1e88d2bcfc5fca1979fd7321ead87358d534","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/intake-CqLFXtZx.js":"db2c248daceb656a62425647b6382cb83bf79454f7e221efea77d919970ef428","assets/jsQR-E6CPKboB.js":"b20f8f024c11f6bff682641d2dc2d015bc9676a12d7aaad01596e3d5e8c28ac4","assets/library-uw1cGs3R.js":"55d63b104b03ac02a6b9286cccf63c171cb3c0daa6207201a2bf387e79f96ce1","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-GHkztym0.js":"1347168976b89a6fae153e502d1f300a0ef0d8ef3d32b4988fe8b56a87c0e7fc","assets/printPage-ilwSvr0V.js":"0e7145bf2ba002df74527a91534e395178228405b89b642ac889bab3d08fe68f","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BgyYE8G-.js":"65ba385964ffa8ccfa86cb4c25a354804d287104d987ec4b3a5fd135e84913f1","assets/repeat-2-B5eTXCFS.js":"a5ef202e3aab963ed85c6fbc85dc10f3800a4478a6f0ec7c2c20e62ecaa80865","assets/simplified-BDHTXQPx.js":"1f10f0a4e8177e0608f5f9a166c275801157f7a7acc5bcd40401f2cecec93ea4","assets/star-eZORPRq9.js":"028399c6297cc2f7234ab6a300513b17f042e5a4c9071ab1abf9f87357b05e3a","assets/zoom-out-BPGd9l_E.js":"b28d8a0415eb79b5892dc6dc556e6df8736c8c5c753907bfa5f5077ec50c6cfa","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"49438ccbab5a130f85f9eb6f2f8224088d1dec09fab59510a59a4eda2aadb497","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
