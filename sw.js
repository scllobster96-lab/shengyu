// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b5cff955498a1c'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-1qSJbdop.js":"60dc83d8b091f55616a6801e48b7cee49f28574ff9732f6e3de86cd909bda139","assets/Catalog-BblkZQXY.js":"e854c00c0b7f9814a0d7cf2d1bfa43d4763ebb63deccb4199de73d539fc391e0","assets/Catalog-Bla8Wih7.css":"f3bacfed36d6238d21a3b8e4755f5e5f038fc202d21fbce2b46c872b585338e3","assets/EarCards-Cc_M8TlQ.css":"902f0d936aea50d3e7a4ea31227f7ca3e97646df4f56fe30dc7c87db3ab54d09","assets/EarCards-_wCpXxgJ.js":"2af470ebb011c58c01462d8380474dfcabf4e768b11586dd8897025d13f65ebe","assets/Edit-DrkG5L2q.css":"58ee47535a36b1a8a0a766ea0a3152300664bd108c1366090d98a0bafd4f9db0","assets/Edit-cqBd6Eh1.js":"5be3f60312ad65220a9c30412b9eb0834ed84cfc4644d77ecd3ec782309f1a52","assets/FindRecording-CZmmHYE_.js":"ee1f7cbe11807bfdda6e97809e850adae5d86c25b7b81ff0661e15d751b97f9d","assets/Library-D7ISHoml.js":"844033fb617aca36e06a5d1235d7f641406a88f9077b64aae8f8fb9013b720e8","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/ReadChecks-DyZ0w_U2.js":"530dff7a601e266f06bfea8e519977407f4a63ed8762f1b1d2091b2567704c24","assets/ReadQueue-Ch_cqEsR.js":"233d5134d07ca64547a38e02424ec2f29aadbd579b35805b69a7731bc1520fa1","assets/Room-BqAt8l4a.js":"5bba7cb390df409942f2bd25f1b0b313b88295f2a376550830d79c20205fcb80","assets/Room-DXDdmgXW.css":"c7317ea547ecb1ef089fde1d24681e7db6bbc6f86f71d09beebec1019d475a20","assets/SelectRecording-CQVLYMr0.js":"00536f96d238ec8db55e171f57880bd135f507bec7552354ad4800e59672b05e","assets/SheetStudy-Czv3_mG2.js":"a7b9a10ac33e69c016ec217aa3acffda925d10a990eda1e5bbf1644c8e90a21c","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BYyogGgm.js":"a9504c0a65c1f4be19412b1183e25c9ac4d0abf324f053ec9bf9f209d7944a0f","assets/arrow-up-Hr77lbqQ.js":"8d49b9b7370db6ed9287a6062a6d2228980f517146554311313917c64b1063e7","assets/audio-D-2d7hv8.js":"dd11cc0b27b404f586fd8e81662f36ae336eb24f9545aad5304f6f899b624e9e","assets/audition-C4RtJ2s5.js":"0fbcdcaf4e1d238147281da53b42b1fae4e83f567800c84892a4b0b6487a1f19","assets/backup-BOwFnjAe.js":"c66212ce9ababb2a5c575a53a45cde583de192545dae8a6fceb0cc86609ce237","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/checks-DHeeZ1G6.css":"c0fd7b36590684a147fb25e0e371e37ab4ed4e6f9c76818c38e4d9fd401435f4","assets/checks-m46xO1YY.js":"e6df129b31fc60c03ae45c14a18b11ef527b3ddcd935615b442be785af1eb785","assets/circle-check-BQtGf1s3.js":"623794f408a398dcaf14a0de0792b05876c4b33565843592bc623ae01e747ece","assets/copy-sLMDiHLJ.js":"88b92677c75f95808a6c0824623f9a9d217cae4a1b8a3882b1034be9f6e7938d","assets/external-link-DpyJiMQa.js":"a7913d2407e6769d32658eda6671401c2a93e2d11293e3dfe3813ef81ef02562","assets/finder-BVxFGYSt.css":"f7a08b1296dcbae55f91df71579a6d31bc2283ee3fdd21fbd63f7d4a5e27fc31","assets/finder-BWrWft-o.js":"e4b58b8ced1acdd2dfcd43af9001e2bae11dd5823fdf7c14fca6893673166373","assets/finder-Csa6E--h.js":"c30f642b8320ac41e1a8180306ee6523972bdae649614fd9ddc7e4818b87c4e9","assets/index-Cftq1alN.js":"4419d491faed5b9c060b0b0597b83db81c8fa7b12245abc1c8a5b2ff00eb1f2d","assets/index-D7qpkmcY.css":"3bc47bc01bc689f818344792c54338eed2a1bf7989f56a15df0f5f30594bbea2","assets/jsQR-DWpSV4RD.js":"1ebc231c26fa2bb7242cb50c299ec2e0d5b6b6809ccc4c8902c1d3af68a36997","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BczmIy2-.js":"5ab8519911103c623375c08a41a76bbda2c950b70b56afcb3958b3bd447860ed","assets/pen-line-DtBSup7Z.js":"5a26792e9381801c5d261db7be8fb809aee404bc179e34c59ed94eb0649d3594","assets/printPage-qDJMwOGv.js":"2156b949f8b1eb4454139a2d3d1c6bdd43cefab78b4425473cc10809c8cc8824","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-BPoJTWbW.js":"d87dba55cf27cd7071f89a5429520229bdd2ab08e9660bc8e8917fabac1a17da","assets/repeat-2-CohcvHiH.js":"b1c18e1f79839b54d2dd23d28f5aa3371224efffa1589e3b5bede99689da12ab","assets/scan-line-tTO5cogy.js":"106d2cd45792ec30ca41ce6defb461926ca6e5fc280112dfe4101fa9aa4e38ae","assets/zoom-out-IX5A1bKI.js":"095a82653d9089e9380cc8de69acdd5a428d3ab4c559fadd98f6f034f60fa14d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"962599511eeef2c8e4461c3e50858912ff6f1fd3c5a3a8dbfa3c5e8fd70d7737","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
