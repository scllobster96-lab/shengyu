// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0d4c16d31cbf4c'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CpTkKvvF.js":"a4283adfbcaf32f5ecdc47afc75f7fb0534ecb9823e43cf194297415dc4868e7","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/Catalog-DUMLkf3B.js":"cc4898c38065f1d8e6a55eb3ac03c530c9a207f20896904a22b003d077c7dee1","assets/EarCards-DJP0Ogfh.js":"c2b66704c77e852bdf68ff177e66358d244b1a666d623d24721e8097d9eb2f3a","assets/EarCards-Dv_BtAQS.css":"30986eef6751a9700cdebf969f4b2d34efa468f4973538a0f7c04226dcc10802","assets/Edit-BowqoYtP.js":"abc524ddc861b2115eb5d8f4617f3edb7ce943869d41c6c9e1bbbcf6e3141b77","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/FindRecording-CG6cqndg.js":"a38dfdc29f3fda09986ebdf17394c645216abad5348fb44270715e18f489cbc0","assets/Library-Da39QaPq.js":"3d0940d2e207ba25083e8a8ca279614bc24492539340abc9d951258f645c982c","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-PKEZxwL5.js":"1d00b7e997978be84e51efd520c6492cee457261500343a8ea4b7e3f4894359b","assets/ReadQueue-DT-ZxSMt.js":"227be14a1ab97e33e7d0a3dd27231542e1192e33a6df3d4427e9163bbfccdb31","assets/Room-Be_VQZh2.js":"405432687b5ce3b6fd42999f502c3927bda1fca6a4c4a67d1e0eafe842573d8f","assets/Room-OLWz_3_X.css":"1dd248bc92fbb1370ff0724110b975cd91022e9fa6c4e7b1278030bfb5cfd799","assets/SelectRecording-CCGr5Fui.js":"5db4314df67ed10e3caa44876905d77f3bfc52d9bd96e4e1d5a841f1a064db51","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-nFfhgeJ4.js":"71bf5ae9bace1e5867fc022015f2b908faa8d71a2f3055c3e56d83439a618a36","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BZUrlUPy.js":"8019e977db8088b6559565612b10ca358f3e169008a9003177057eb5bd06265e","assets/arrow-up-O1t_mNAq.js":"7b6843dcd5536c909f948a24864ff17ddc2f9be9110d53de28a19f3f2dc526b9","assets/audition-vU-gdyzy.js":"a35f97c09817aef35855510dc2ce7731a2b93d069525f73f6d505056233a5cf6","assets/backup-CjXzqrd1.js":"d4c370ac733e95e9482c30600698338b5bef1a7dfb74f1e7c238ef7bc779fe0e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-CJ_AHnPN.js":"cd7e75a3e2e5fc4f15f056df41aee5392439c192a215d441557c5d6e58b30e0f","assets/checks-I_PFyBYc.css":"8d0586f89a99267f1fcbc030f28690d9ff70383731b99eace7831d937c493a81","assets/copy-BkCd8NBL.js":"0bab006c3520b3797175001d05efbc12503f607deb41c88311daa1aa66a5907e","assets/external-link-QflM0B9Y.js":"772594dcf82b55f44d631689347030eff7ad6ceeaac36717ef771195a50686f9","assets/finder-BA0VaRDX.js":"bee13e3046b08350ea10994875519236c16a634b298a458e1fdeb8f8484acba2","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-UY3K9gsA.js":"19edc7cc6e52776410d3ddc19b0aec9ccdbf574e14f7c01e2d5990f2ce56d7bd","assets/index-BK7aje_V.css":"64817c42c819ca09778ac8ffff11e494748ff20c5a450209497187bc090ad2ce","assets/index-DD9EXqY-.js":"9566e8b816d77375bd42c7be541b96985f545bbabaae2d0bf1206504c0f18544","assets/jsQR-BKNM1gJ6.js":"7567d7780ccfd12c90fbbb511f33a7d4b128617274bf4d4175e4d53f79aa6fbf","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BYulH_uA.js":"c891c1ddf94caf7b1758bef5c280d943253c7e7ee85eec4ed5dc46bb719527ca","assets/printPage-CJCOV1xd.js":"9394af54937b5afad573ec655a13fef8dab36636c6f248ff0d3879f89b869158","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/readback-CQ8hS9Su.js":"93f9ecb2ba74db96dba5961d81e9a8c2a3ae926880696ffd661d082f713ead48","assets/redo-2-DInMzmAn.js":"b0aca919eeb6a1658b1188440b22b790eacae18e97e65d6c0cbcac88a2f98a18","assets/repeat-2-B3_RsiGU.js":"65054c530c463a08d0bfdd6aa21744aaf6a0aa885161875d41a2cc4fbe38aef2","assets/zoom-out-CjGFX4wd.js":"c9ba39c53dbcfe038c06dcd029fe16a4083bfbdaaa399b760a14fdba2cb3170b","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5002f74273fb11a8f3ec0c1d8da33ae15cadec654a37a1f25431897754aab376","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
