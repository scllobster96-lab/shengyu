// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'99e6da3fefb675'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-X8SYRb0o.js":"3f123daf8922138a2aa3feecf9f4dac9f686e07903e604d27b6a100104308af6","assets/Catalog-BieC2PUm.js":"a3ffa87e7878c4620c430d2e9d32fc9866328ca374bcf5f3f48e1ef13d12a51e","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-BaWOJyH3.js":"de866561f2f51a959cffd0631cc1b0412d037c09e2720125aee2409e21181a59","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DWi5NuB7.js":"dec968acd6f6c0b2bb0ac8dbced3ae94df91bc3152ac42b87653659a771d052c","assets/FindRecording-nngizxNE.js":"997784db736042b6a152b3cba6058838e999d702094c14968c43b34c2b288dd7","assets/Library-Dky-YzDA.js":"1aa2db995f28bd69818454c84fc813d02aad01c78d0862e1ee4d861c9614a673","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5TNDfRh.css":"2e7d9dde3de4966ce79f0980556d2ebd6cc741abdcc337ac52a66946fcc7284e","assets/Manager-BgicsMT9.js":"679a509a1512ab5148275e82e36a7aac9d4be34480ea47f35d9e78a14f8156d1","assets/ReadChecks-DEszEujL.js":"e475389198fdca734bfe2d02054926bfa1968db189b6a8bf29c81d0a064cad35","assets/ReadQueue-C39PJduJ.js":"99024ed0b2f8d88e21bb6366301840931211ddd087e459a42efc13e26a1e78c7","assets/Room-B2wdyKDe.js":"1398ab573af89f218481e10f5051f3a0b3bbcf8745988d8fa72eece9589a606a","assets/Room-C96rLi_9.css":"af53cbc3f2fb096546bd7fd3d9e5078e87c99efc4d2975cc1408b9bd36539f12","assets/SelectRecording-qZuu6SFP.js":"936f822b1c5b374d6972339be39ca72b28dcdf1663b8bebb5fe96261698f9c07","assets/SheetStudy-BjmV2ed1.js":"2918fd2ac48d2d7573b499497c8f258f4d76a8d3ad41bd5162346b56a04f6430","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-F4naEdyp.js":"5228e1bd5ca824b6f6dc82061d99fa873a631ca68bbdb888fe10c68e6057663e","assets/arrow-up-DZkY6SY0.js":"f159acafb6556fc9a0c94ce82243ed84a4f273057fec23b07334e8f1da2a5163","assets/audio-DuWSU_vu.js":"164eba52ec81c08248bb3d82c0b777863ceeab0200488a47b79e6eee07e9d5ee","assets/audition-ap9Dla8d.js":"af1ef361b7f55f95cc744794bd96ed2d8199261499de82e1fe1d5b0bf4d223c4","assets/backup-CWATQbQo.js":"b34b318e2bdd99d540a8cf6034a374ec12cd7535174969be13041c25368f21ae","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-Diiv0Fq3.js":"1b2028e1f2c76e9a580b3fc34c9279a43c5eae5c410bca51a792615a049730c5","assets/circle-check-B9az14rz.js":"c58a93c29c76834c15e7aa0335d94cd1cd181be9fa1e72c97e10a941ed7a25b2","assets/copy-Bv6Amv4S.js":"10b839d0581654baa2cb59aef1c52aa63a1d8a90991ecfb1b1a47245438c6fbd","assets/external-link-6HB0UaLq.js":"e846f8c4e4ef39454127a9c5d80ca0a0ab3868dcd2bb99b51076491013095820","assets/file-music-COdyf7I2.js":"7878a04589009e016f3867aa13cef4c19edeacf45fc37d56c84793c030162136","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BxDXYVGc.js":"1bf0dee1593870e3bbfe40f311c7335b6cc5d21bf1bf01a8fb3b2401a84b97af","assets/finder-cxNqIPmv.js":"06cfca1bcad0c191b7f5bce8638707bd9bb96571505a72ec6f9f5d95b5bd3127","assets/index-BYTftqgl.css":"c477c698f58b5f5c478d1b7454edb04da85b07bb9f58b08a2b4fcfb166f15259","assets/index-CRBFDwX4.js":"676c387a753f0610ce1ba8dc35fd422b6c6fa63ebe70a05c37cdfcf9d9d71a6b","assets/jsQR-CzWNqSyL.js":"65244e1505ee36180bf28944e6e405ccf35e81822b0f9d3c7e582b33b260281d","assets/linkCandidates-DXqxDJrU.js":"5bfa7b40ca08906e6672ee4377e478b3f06364bb65f4822b3d2fb5b575e23522","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-f9uXIRMg.js":"c15deb368834171acdb79c26a2b5f0cbc4904cb8f984836f2d6f60e472891016","assets/pen-line-zrGVh_Kz.js":"ab36b4f196f65bbb860777980a65418610f40b1b2ca1ecda40cdb00390f6f0f4","assets/printPage-DYncCeur.js":"292af38b21c0c5212ff823b635edea94e9cfa97fbe61d952a39c682780b57d62","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BXlG-REp.js":"79e14702fe4dcd55e6e36e4dbe01141ec6c849f0f371cf7b02e8e2b1f40699b5","assets/repeat-2-B2iyigSx.js":"d99913689b44ed36c2b33dc40b30e83ef772abcd8fae4ea03ab7a7e7c110cbb4","assets/scan-line-CT1LgF9V.js":"7a3c3d72e04eda40ff11366f4fdccf69ee975d5630a84e38828bb9e985fb3346","assets/zoom-out-l-SHIdvZ.js":"4091312530f2267d7c250125d5aa3689520d1b3fcbd44b93c7bdeb83e0a3d3db","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"6df26ae3abe99ccbf700929a10edfc03f4926b40269e92ba61948dff8f7cd7d1","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
