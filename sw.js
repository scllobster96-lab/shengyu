// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'46992281465d66'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BdPBzAsc.js":"72da2b3ffe493a193b7b47c45769c0486bfdab53059b7e9a8895df5b87ffebf8","assets/Catalog-B6rgQacF.js":"866bc7bc0ef32baaff366b0b4b832a71b58c1674a5cc2f4010a21e3c02dfd0c4","assets/Catalog-CuYuPsFj.css":"96bd6bd0989e7c37f1ad6668694f561c4551d6fe82bb9f19cae167727adece50","assets/CopyReview-AXU53-Bh.js":"69ba13c3c9f0820968f310e87abe6581565b7cd57b6b5edf519f0fd9c42f10e0","assets/EarCards-BPciKj4-.js":"6c6ae4f23fc1f5fdebc4dec744812af51c1284391584cc43b84b419d21b40ac8","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DFVthDqq.js":"c367dd68f143d9c48cae61d3bd5861eb64eb775bc771b9fdbf641c3491960f6b","assets/FindRecording-QxToOuHY.js":"d095fd1c76b3121de6a34f962dfee069ab46c42db151e9cc4793b4a02194d8fe","assets/HealthDesk-BXQiA9H1.js":"95c04f8cb548cbc0992e4c292c3b43fc16007f95fa0900132ef4457a784bed82","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DcwXhMht.js":"031d36bd3713735d707b12c5895df4d1f8a817df6036e5650339e6bbe6af22f4","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-tnov4zO8.js":"6b4173433b9e44e9cd694fc2ee2074c84f0ea03cece56af1d73c0c93b7d8ec76","assets/Manager-Ceoa3Y-E.js":"c0ea7245876163fb7d5c49b4ca96dcf0b18c2dffbbc514f120b3b6fd26359fb5","assets/Manager-xCf3uc_G.css":"41a2b3d0ef36b744548c5821cf1715f3af7b908a579f53d3c63a5cb99ee4dc80","assets/PageDecisionPanel-Bq6PcLMo.js":"af62194fa04d424223754fdaa47d1973d9409dd1386c34ec42b54922435d8f24","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-xN_KnVLF.js":"a83fd5f67b6f86fcd386912cf9fe98efbe573620c731648ca4e348a847871101","assets/ReadChecks-B0EKOJ4q.js":"b0c8094b405724f4e2eaee6806cf90c43b14909f492df8e45c6490b7e45608ee","assets/ReadQueue-B1EdzD-5.js":"4dc42dc1c459c7115ed052ffcdf428ec38be7a11490311f57d1247191ac1885e","assets/RecipeHistory-CO146Hpq.js":"aa05e7df9fab23d64b0fa7ea4440da9a9c8262fff304759e066c1bdab85b429a","assets/Room-dowt53HA.js":"953da1ec23248150086cd8e6826a0853b45f2505c766165ca82e88143e3c117f","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DqFLiALh.js":"9007fb6c7e488442960e8201378c07867001f052e8c821c736640c67aaab7fbf","assets/SelectRecording-CqbCS-De.js":"1e9d8f6c1a774dffbaff2812d1e0b61c6ab3d432dbabc8a9962f90d71f53334c","assets/SheetStudy-D98s8Iut.js":"e274630fb4954d9b91ed7e3df44b53da919b2f7796865f47a84c8477ea9ea45a","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourceAudit-eUwQgvCE.js":"1dbba5b7625589aff9a50d041f91409d4002429ae2faa339b0945f2af4427612","assets/SourcePicture-C5nhfpBa.js":"d9265b2590558d2056d67835cb05344bcb6a42813b6efa29aa73c9c534a67649","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/Storage-D5ProMr0.js":"a005392fb24731a8ef6abd39e1d195718bd8fc0d93dc0add9562f1ce2da08a1c","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-tQ-G7JHJ.js":"64eaad5d1c16a192efded04a52a51bf0aa80f763462d3144ddeff7ecb7b0e3e2","assets/TrimBooks-DgFh4TXB.js":"6bcc43db7c7f520928add76a898a44832dea18231fb44950ddceabc8f0c803c1","assets/arrow-up-BqeBRWjA.js":"b0af5c4a3336c1a64e8bbff2d0777a485277820381caa7d578ad287e7325a6fe","assets/audio-B6BMbS8L.js":"3845adb6cfbff1489e326949bb29c3ff4ee30f32cf89b6fbeea0909044528bae","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-C7DronCL.js":"c0d52a0b83ae0bb40a199b9fc8198924418b46f7cef8618233093842776fb793","assets/available-BfmxgKso.js":"cc8f280c71b562f4a3bba4320352b531c2114cf33ea1555cd0ea9e543a50133e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-4ELsqex6.css":"e4307e1661d42a65b2e9a797de4ae23355dd4ce7c6c961be80a78f98b3fd0293","assets/checks-DLnMkaG-.js":"570cd940f150c1a5e67fd65b22d829012463fd9ad7a8d9e1508673f678f84a4b","assets/circle-check-7jiACSYT.js":"585d8de2e87468de89e7bfbf0beab06a44796bccafe3b959792b5d4b085cea7d","assets/copy-B6opMzC9.js":"0313ee9bfb2503ce4ccdf7d86fddde496328565a674c52abb9d32ec93029f5dc","assets/external-link-D4HuV2Aa.js":"ab114dda8bdbfd8dada07205d04dde11cfcf6a2647b747662d318dc82d5cde83","assets/eye-off-DsuOaj-G.js":"c1274161993ffbf6fb7f3729dc053c6030baf59cd18e2625d19dfc709b044038","assets/finder-C_II3qDI.js":"251154f2cfd254c24f54171c4e2551bdf5181a04b73ed84fdcd27c740ffabd87","assets/finder-fgfIHKK-.css":"5c72bf2d99e17c4d494f1cea62b373863b704ba6a1c237b83adf52b54dd2f1e4","assets/harmonyPlan-B27iQZ-m.css":"0a6a8cb1ff47ebe4be606853a5ab5baddc171ed86a4af635a54db29bd887caa6","assets/harmonyPlan-CkNl9Yp5.js":"81f25001366ddd8dbc2b55169256009dba3fdbeb4f8118bc730d59c82aec0a22","assets/index-Cie7oPyq.js":"386dd9b16df7d6eb6371169469e280f5be7600bcb07a9f237bfbc8f77bcf0648","assets/index-D2wuPQVM.css":"e485b2e2579831b6618cb68ed02e8cddae840b47f4ff42371a49f872c1f6367e","assets/jsQR-BLca8bFP.js":"88becf9a835253351334760f30c036c293234844eb1b58e76137d3da8b0b6c07","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BCLzNfrP.js":"f5f7178954cf6a71e2adb98fee9a6ca1c054169b614255a45a3a32a38bf39215","assets/pairing-AC-k1lWd.js":"5435e8be9a9faf72ad68bd85eb2ae9d0a403275842cfad63db1473c9404ec411","assets/pen-line-Cu7Qe-J_.js":"fc426a07f08aa779741f8f8b75e624bd051d7e14975ca223eab4519aa45054a9","assets/portable-Ccgv2C8G.js":"5bf56ed39aa8bf8616f2442f15026627704d2763863de0b534f585a56fb65751","assets/printPage-D7qbXQyf.js":"93372136063015d98ac801a45387bb142256c57643da18d586d6471473f534e5","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/redo-2-jFOP-7le.js":"feec012afb574f90ae9927adffbd0c40fa453dd8628eac28cb8b1f3d8b9604ac","assets/repeat-2-yQDME17u.js":"30fe337c9fc3c272aa9eae711cef14750bd12687ce921c39f735e0cb1fb119f6","assets/sourceAudit-CznQwPk4.css":"b2a977978f12d13b392e0f283e3ca01ef1b6f3f8b8b27409caa43fda14b93d77","assets/submissions-BtcHGJRW.js":"93d4e2ec1bbb60f4f9e13369de439fab0a39bde0f8e8b7a54de35fba9c52b88f","assets/zoom-out-B0qFCOUE.js":"e67cd59683434d0bb98dc627359ac3bfbac233cf9c5dfd1316eb9712ffbf335d","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b9af0436b807d9a91e1cc97b8464ffdc27d49f29ddbac9a6136fc974de02ef3e","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
  if(e.data==='APPLY_UPDATE'&&e.source.type==='window')e.waitUntil((async()=>{
    const send=value=>e.ports[0]?.postMessage(value)
    try{
      // Activation retires the old manifest. Another open score can still
      // need its old, lazily-loaded modules, particularly while offline.
      const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true})
      if(windows.some(w=>w.id!==e.source.id&&w.url.startsWith(SCOPE.href))){send('in-use');return}
      await self.skipWaiting()
      send('applying')
    }catch{send('deferred')}
  })())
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
