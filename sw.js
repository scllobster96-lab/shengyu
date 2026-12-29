// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'e166c55b0dea57'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BDWvO7H3.js":"9f4c1f107dc8f75136fadea33cd329d2dee840f3d5e4ca9f769435d3d0ceb35b","assets/Catalog-BFG5UsiG.js":"73873898b6484a6d9192b002ee50514cbe8756cbea4ca9a175d14296025b4428","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BzNIA3OS.js":"2e192849d34d387752867f199b5e66a9533e921d4bd0972e0db62c7faaa91f83","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-lWeUHtVe.js":"ae8d5aec160c21f977a13e87fc4dca6729af34a1fae515012411ccfcf3dd84f5","assets/FindRecording-PDJgCjpx.js":"ac12c602244499b8a5b9567830568b538977d324d9c362c0045015deca1e751e","assets/ImportDesk-DAGjdzTY.js":"36f6304dd59350a73161fed0e1c5827dceae68407be2d5d8e5232387480be957","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Library-u1dGS34I.js":"badc124c7ddf54139a66267a3d230fe3d7bc49a05394050aa40a30cfc0c11b5f","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-VhGW7_8k.js":"8bd77f13f68ba7c926948a7754473c7d304f5ce0012993c16b69e9a434e97d46","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DsWsJHrS.js":"2bde746bc779dc68346d6fd078ff538b3b181a0f06c57ee030ecc86d01bffa42","assets/ReadChecks-iM8HFhjp.js":"e700950b38596f62f9401e965564834b17b26f18050065a4cfb727aaf1956e7b","assets/ReadQueue-DXGvbCdP.js":"10d765c327524a05ae483a99f082ab14de3336d66a3bfc548c4a88a1b5a28bcd","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Room-CFN1Pz0c.js":"734d9778b948dcdfae44195f690fa9942bb7d0998ac2a30b053720c04ba20161","assets/Sample-C9f0wOht.js":"6195a1726c20464af3ece9d57b89dee148a0ca923e0fd5a2d1b08ce216d119e5","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-CAaCWWrL.js":"25f23eda043d275c18e956724b1c6a67e27d348dced4478e3acd41a4e3871484","assets/SheetStudy-BztuvhHn.js":"c11aaafe2a28f1114d07e8b320a418ce53101103dbf324d476eb1648a2c46149","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CsyqLM7z.js":"809fbb9cc140e1f46fcc8f8699d4420702c9b5d47f564853dded8d37a5328d57","assets/arrow-up-C3a9Wp_V.js":"dd6951e94edfced099c8b8cd5e50d18234378d0aed7151f3151e133bfbd159ac","assets/audio-hQ0fZtz5.js":"81dd7e4ccbf0d7b07f595303e9a031edc9c66701d05c7bfd926ecd91f9010cf7","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BFWlNug1.js":"ed62ff81308eb5b1fcbcc81ae238d8816cf5863cff0011678c8c7215216ed861","assets/backup-MSh95pjA.js":"21ddd5c18d32deea68d6aa7089d71ecaee3f0924be7b78e9da184116123eaa7e","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-DQG2PsmP.js":"e93a369523ddd1142a41055f7bdec67629feefca720deb76a9c6979988ef6344","assets/circle-check-BKizndQ-.js":"ccdfcf077efa7d50626418609abd830b29389442fbc8d32f4918501f211ba2a7","assets/copy-DZ2ze2Ua.js":"585c8a9b1107e3e67574e371ecb7ff2fad146ce70d3244116a9b56e1986bc514","assets/external-link-C2UM-90N.js":"902cac4f95c8926a8ab695513837564661fe83d1b762f24859f9fcc744cb2fa9","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BvqdhmWi.js":"accde4b6237630b72d73713a98c3ef4bb5968a11e36411838ee9c2fd08781494","assets/finder-CVqKppBg.js":"b433144f3386f3893689f0089dd69f667fbed7cca8f5151d1ca1c6fd9daee8a0","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-DovfsM3y.js":"caae935c1ddd8e3e9630d9e20e603ce9814e9ca256d186aa45874b74fdb51151","assets/index-C492Jpdr.js":"ee1fa40d0e17abe8a09d8a7e8c4c911aef33d2f18ccf1cbedbceb4d45f7b5731","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-Be0w4Bcs.js":"4f318e29f61f946a59277a45b9a71b632c26e3b3a0faaff746fa3eeb558e4042","assets/linkCandidates-JsQzX82N.js":"23172b43b7175dc9d4898c5bea6ee2c1d4ced20fb0132ca74ea5ff1214ba6043","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-D-MI-fyH.js":"2009446d1423445877ef35c57f5d5cffc9de8276b12e1487275a95dd3221d9de","assets/pairing-B1SMKBVV.js":"27dea3f853d080b06d336c4c6ba2eeab309e04ea19194360fcded26f7d404309","assets/pen-line-C17u1yUM.js":"8fdb96e100b60b7f2ac3c34a24fe892529ae67db1efdfdf5078754247c0c1999","assets/portable-CBJUb4q2.js":"41d45a1e2de2cc00457bf25f697a0fff0543f85abd8b36a784f303602989ab88","assets/printPage-BqzlbAmM.js":"ba6d4b79af7cb1520bcd1ada6274871357dbf34324403eeb3de19623d1010b61","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-Cu0mEYP-.js":"7fc4091e2d73fdf3b0eb50937688909d4b500191aac648cd4f7e83923ddf5956","assets/redo-2-D0M2vknq.js":"7edb7a1fc01e4247935b0e15dfeacd69febae85f5363df045a692167bf62663f","assets/repeat-2-DLrayBq5.js":"f8051906e8a1e7e58a291d0475f45eec653cf32523f8da09ba9f65e62380ca52","assets/scan-line-Bj5pl_2U.js":"00655e487a5506121020df1b4f7dd10faf3bec772ea83cb1a5c98109041e032e","assets/submissions-tEWBWQBa.js":"23ad01c4c6e851cf1ad6e4841aafbacd595ea204d368b6ee639e8ce0142763ae","assets/zoom-out-DACZR8wf.js":"b1eee18f5fa3b105230dbebf09c9df3bcb32d191f786089a3117d53db1824856","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"77fa36644b786dc3f59a1e1868f5472fe381033b8c4f213c1acd5e55abec346d","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
