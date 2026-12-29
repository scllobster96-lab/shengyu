// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'56fae030d4a8cb'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Shz6sdD2.js":"03847fff5b10d5ce4da60b3baa3bf70e70ca04c10da65882a622ee6492cc10c7","assets/Catalog-BmWHqWvJ.js":"8521641c8951c776777092d89a896fbbe923b8bf5e2ba226b14a11d7e491fcd2","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/EarCards-R8dDbz3U.js":"39394b9fceb848a28e223ad2a03662f07a5aaadbe2951d9207f899f6c271a45c","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-BKUBNoac.js":"0faf48ad486a2c2c438f82a756d1f847edc9f3d2507080ccd010cdf98d4d1b8a","assets/FindRecording-CRga2Q46.js":"4a638d29960777cc85ca8c8be9c10d1862f65617794c96b4838eafda032ce0d9","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-DVTZH1N0.js":"95f192d9fc78f4180ee435498cc4983ce0a5be36808c9678a08e8f89bf3aad23","assets/Library-CcmVahmm.js":"d1e6e5df50d7d51096f6cbf0cc36afd2d3665f28474879317fa4237aa13e5ba7","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-DFjS1LSS.js":"4473d5a5b2da54aa572a0ba51daa6e17c2d49eb9fcff4a0a28a68954e419a4dc","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-ErWF_twm.js":"461b0a99c0c0a6e8cbc5635c8d1ad55ad96bc97e5e6172223ba917d1532c92a4","assets/ReadChecks-C0qoiaj5.js":"3ed9acea117d7c37cb4566409c70cb0f879b60b4a879002343e9c7b20121a750","assets/ReadQueue-C1qhNS1Z.js":"1f5e5195019bd4a131f97b8c64d6b8b5dbb9e62a9d4cf1e621ededaa4f935a40","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Room-Cf3mBB00.js":"60a501646b7eb0bf8615d6057ef6d1c2adbd3f6d1a9581412f2a2b8f6b0b5094","assets/Sample-BDufiXVv.js":"e7afe34d485d206f72414a72ba6b20fc280e405aa1f2da7fa6015355837d445b","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-DpWGZUu4.js":"6b6a9cb6f0b896c60b8b0bf4da72e212b749136d82df1a1d5d900ae139031847","assets/SheetStudy-CoxmdHFt.js":"4a0419f09003940914e335c39deb7270e207741644a7ca1103e43350eaf1f685","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BnrQ3E8i.js":"ca81ff8114e50f6a3b254365466971d56d72e09353d1993bc61cb326de8c4751","assets/arrow-up-DNWjjW9e.js":"1bb8c750972f2982a9d8338d8c6a4f0eac77e099cfbd7bb430dfcbe04ca3b015","assets/audio-Dm-Vuf7i.js":"7735116a1a202e057ee54d5451e98f18dcbc7f80d4c7eae20829faf77beb0c31","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-rnlzD6YK.js":"1b3e3f354d5f24a3c8c863dc413d09c3366abac8a9f4e3fab8b97a414b664437","assets/backup-BrKTZmEn.js":"9d51d5c41420eb8ee29ef3c883de219533a9266d7b6769a831f6d37bff490911","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CXoOEP7Z.js":"b1c4de4cb84f979ebcbc107a6961a05482df7ba322821d3abb41da8312cc23fb","assets/circle-check-C0Fc5byh.js":"ce9d147ba016f58e40a5e85d66606c6522c5a8739b6d49ec837f12d270956b72","assets/copy-B-C8-Ivq.js":"a3a9013b64cd16ac9420248e6f2ea8c3385205bd5e2eccb87c2c18c1f9374055","assets/external-link-B7pzqA1z.js":"5bd42a4c2ff5b35cbef8ce7c9b779448445fbe7a76b98d949aa4fb92d237d3eb","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-BGjIn27N.js":"a4282f02b9f8fd12f2213699c1307361fe9b5ab833bb04d7bd802ee4ff459eeb","assets/finder-CUD-9D4I.js":"cca40f54eae3c527bc67204b6b53285d4b85508705b0cabc602d08fd8509b5e2","assets/harmonyPlan-BL_d8hKf.js":"183fdc494001f2f13dc3bcdae5a2922fd234fb74aaee226f67c760ace3418635","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-3zaxSydE.js":"b703269977ae932cbc765cb05fc39b71006bd71cc7ebd394b8acd216707ad148","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/jsQR-DF60SAOX.js":"b1ab24de4a6be7eec197652ba75848d463338bbf2534a1255f9f87e5952955ab","assets/linkCandidates-C1YgBQ5P.js":"2c22a4beae775bdf4b8521eb4c49fc9cf54bd0657914b5f6399002f7bfc1c83d","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-BYyBrf4v.js":"3e23aa8f49661569ba4a56f054aa1910d3aa95b9fb8f3016bb20e9e3b12fb1eb","assets/pairing-BOpWWXU7.js":"16639aa716fcb50fd4070df128d6aff15ed6ce295acfef4f1bb12ccfef0650c1","assets/pen-line-DoZGDpMg.js":"b8651fe5cc9ea6609dfc278ad545c926a2afe1ce62f50c7666874e628091d448","assets/portable-DJlmjP5V.js":"8db800e2f8f478e27e701cee56cf854805136e77347989ce374861592517b81f","assets/printPage-CRAKmabD.js":"06e56eba24efe0deecfb59dc5a84542fcd41dbd4f2f6cdd7c4a11f65561940d8","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-B2I8tDa1.js":"ab93d7a160a017218e2f9c67b0a40a6ac056281dbedad9dd9e9813f517c95eba","assets/redo-2-DtZ1ljdT.js":"24adc98fa8446570e4e1c9e21cdd0e35449d2d1e269eac546b794bb14ed9ff4b","assets/repeat-2-BQi3qotv.js":"083a121d7ffe7aca6e48ed7e0706b3a8d24df136f99d8829e470b95df62cc541","assets/scan-line-Bi-j89QJ.js":"a52bf43ec755195007f07543495eb9a5f841e7ec33aacc8c54d37ea0d22af22e","assets/submissions-CWt3uzyk.js":"0d2c233bde0e9c5e1a75da56538a936f8d8cf4e48fb63bcd6e6da3dffad7d742","assets/zoom-out-CoVZnTBC.js":"7b56aba67f65954f5be704d59abc5cec7a53eca1e980e157da71cf5301b73e7c","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"f26667ae2f4e5be83fd296cc538d45ed98527ef16569ae276623a4d89c3152c8","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
