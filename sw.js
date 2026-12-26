// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'d0a4b3b1844ada'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-B2tYAaw0.js":"797bf231da4bfdb9dd494ee88dc7b9b7c41f6e58ee0a41c54ac186297279e509","assets/Catalog-BN2SRjCA.js":"d7892a64a1affac0f77d1cef5febf680f7b02e4581eb5927c73f0fd9211e5916","assets/Catalog-DAy-76q6.css":"ce78009dc29cd676c2acaf3cfff5c317592a4df107dbce024dc52cf36b2f3d14","assets/EarCards-BplRrSfM.js":"ec1205a7f747080074f827993118f371d117883857f97a83d019a5efc79362c2","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-BoE4jVPe.css":"77a6c0be6f72687318f32126cf0748e47ef7d18902ca74f04943755a918e7f67","assets/Edit-Ci8aGHgq.js":"fb4c1fb08b8c403d1ede22ad038bd79460a1ed8fd450754a416c4760388e384e","assets/FindRecording-DtNcOEZc.js":"4e9f5eb94092ebdddb893ec1cec6b92a56962c276c0b5c0471edae2f256b8900","assets/Library-CW3WwaME.js":"fadcb38823479277f12d0db5c60652cc34f85b3062c4f628e629187f64251c68","assets/ReadQueue-C4xtX23-.js":"9ac5a48253163ca5ee972d2ce738e49cef79b5b45d7018cc5d9b3796c5d6eed1","assets/Room-DQz_Tr9D.js":"665db19f2b1360ec37b03d634c3029b9607d44455194b0187f34e51841333cc4","assets/SelectRecording-CCdZIx-L.js":"3cc91e57609f98f3614f4656fb01f4bebd479e8937fe7ad2d58fbe930e058642","assets/SheetStudy-ClB1XfSi.js":"fe0fa7abb09c838a7203fcb19a4e3774db9f8a6bae2ee3352eae3068da668f42","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/Shelf-Cy3fN9Xh.js":"85dd9fbef8b45ba74c8786f8f28491956ff6a7658b3adcae6a0c75574730395c","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-Bcpq7F3L.js":"84f769ca2651d27ae93c387b27977d0a65e81eadacff5e4c0fc625b3aba0992a","assets/SourcePicture-C_gz7xap.css":"0303ef09e4e7bf53a6f93f3720b84478fd357acfbec0d2e7afd8ad8554d9a551","assets/Storage-AQ6APPd7.js":"0296919206e968368f327d6209e191ac4045675ef3934ea9adf3870edb090a40","assets/WorkChoices-DZ4bdtB0.js":"35732f752e9cb831c74bff5fce894aa596f1933cb18b9d1c88ee786ee4fd28b6","assets/audition-BDPg3I6V.js":"ea67201407f8dfc1bcd80a088d3278f0388df6dd6fd19da3a964bd201dfbdfa9","assets/backup-DD8dhkv4.js":"e9c79525c11d0c335c57a4bb5a78aa3e0e865da11d32aa0882161cf0bf409106","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/finder-CvsFIt2W.js":"2957ed5193992997af71af5d4dc69142d9b46a03ae8616c80011ab413c66464f","assets/finder-DgzHeTei.css":"8985e86e571d4d3ee0742fc77564acbcd225fa2a65dc4530989e1a3131eab94b","assets/guitar-CaCMIZyE.css":"e6f303ac9711ad811bce8faf3f419cba9d00497da531cab3d4c98754bb47fb3d","assets/guitar-YABZjrMs.js":"065ca0ae0d0c0c80e703851c0e3828fe8a7bb702e7900d5ac78e57fbde3f5f67","assets/guitar-eBuiTs5f.js":"5afc57ac8d9ae05c895cc67eac8248df86252c1d1cd8b9aa85443ebcb12edb92","assets/index-B_hsvK17.js":"aef1a914e05e043218f95250228af7e5231a12ad216424a70c1787825a441595","assets/index-Dko43ABn.css":"17fff9e049c2db5a447d9ea65a4a9a9b28873f87a8acd9deba577d280cfd0ed9","assets/intake-D_MeImNI.js":"16147c9e3fe0e0d2ac6d7ca6c7fcfda38745b94bb00efc12f7bed440a3028f7e","assets/jsQR-DpSgcZ8q.js":"de0dc7434e825298b8143efe63cc57f715ebc5d6a9631132261c3ad0e9211727","assets/library-NJl5K2Ao.js":"e29216e9f948ef955e3d8bd8bd21527d8afe4f48b891dd31cbab06568deb085a","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Btqe83B0.js":"9483408a6ae7d61489fa6637f37c608a34cde6717a2f793752751dc14c957aeb","assets/printPage-CBF_fqXQ.js":"09c3fec3228fff39ec0efcae871605b50ba562e436cfaca455e8e47326467abb","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-B8mqOOdo.js":"7db37ac42cacdf516c7f1ddc13158c41e957ee4a863a0ff6711f0c1b6f06bd0f","assets/repeat-2-c2zrbaIP.js":"09044ed18e2bea78634d847f2a2423a1028d02d78b4e51d5e413c81359601f50","assets/simplified-BDHTXQPx.js":"1f10f0a4e8177e0608f5f9a166c275801157f7a7acc5bcd40401f2cecec93ea4","assets/star-_wNOeduy.js":"269c9e8e8dd803229d450b1a372d3fd720f2bb3f1e0ebe98c53407bd872b4751","assets/zoom-out-BmwMbxyB.js":"04301f36c5e9666213d7b89ddcf596058ca733ed4770c5b964c5e30fe727bdd8","cc0-nylon.txt":"71d4308b98e3f20d6f2a22c993ab11362302c368a15dfbfa2e8c73cf9e45f7e2","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"93e75078290f18e6e7986b917503aadf4bfb68cc12709308c4d06ec0c5b61681","licenses.txt":"ecd964dac1c07293cfbb6ed6166c7bf77fe2f0cf6928f7f4aaa752a5c4e5b8d7","manifest.webmanifest":"06adec7739875c46c1e461837f6063651801bfa707edf5b9bd19406d190a0a8a","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
