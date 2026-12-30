// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'b907f18a03ed0d'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-BV_4bKhy.js":"edb6b15e1d1241e1f7237c813d258901d75ad11a69e652aadb493d6652a5895f","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/Catalog-kL5FiG8z.js":"0deb9bc49ab50a51defa6aa371e6d2f0a52dfff765419ffdc846eaaa621dd444","assets/EarCards-Dzg0OZxu.css":"f36b8350ae48b85bde27994b327329da9120a7c3872fc518d62a393bdc6c40db","assets/EarCards-JZtMJrzK.js":"637a5b4164422f1e78ab523bc52c3d759c995b6e54e2080fd1c74251f6e53bae","assets/Edit-2NOXEYFx.js":"40a31af4049ff33dc60a12ea734c4a21bec9e4e332c0421c467754e721f97287","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/FindRecording-HPO-LMAo.js":"772857a75264e8094edc454384a3b56620628c2e21eaf5ce581ed1d99105cc02","assets/HealthDesk-BzHnbD16.js":"88c07d0e748bde8a0dcbcf9e1a6b8e91a0f1891f0c7554afc475666783779416","assets/ImportDesk-B-CV1slA.js":"842718fda36f0dfceea57b9abdd0cd05a097cf6bfb265c160d6a4b406ec03b95","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-BKIh7nrT.js":"7e22c3697b41ef84d0625194ca9b2603b11bbc6001b70441a4b8aa4819dee4e2","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B5PnDqbj.js":"3a8c665db0ecb63e2e7f06ebb24a57b4d8a79c44d5502328121762fd63a7de12","assets/Manager-SYrSQ5b3.css":"5ec9a8e11422a1ef14369036375b073f25cd34d9ef69ca464553c97e2cf5d83e","assets/PageDecisionPanel-BLKn1ob9.js":"cd2eff2d3ea466f350555eb5f6b03773b6763a02e0eace227d78ef146822cf8f","assets/PageDecisionPanel-mt-We4Uk.css":"9b68fdd2ea50c94cc3d689da933ab08003e687048f7d1dabbac563ebb327086c","assets/PairDesk-JJrm14VF.js":"2521fd892693dceae32b82de5b56a557978f039dd5a0215f020b4581a60910ff","assets/ReadChecks-GGPlJ3GK.js":"21af35e4265cd9707152747a98b46fee4f6c1f7b5237ea82efda9a6da5a34730","assets/ReadQueue-DnBH1U4x.js":"3622efc82cd30b8837d4d85b0d04599505aad76660a930d339ef5707956389b8","assets/RecipeHistory-46_VtGFi.js":"d6510b5a3af63031a2e5dac1081c625d74f2a1b297a1f1de8828201c32bec1ca","assets/Room-BjRXpwcn.js":"b23abe7fd06b420f9c7245e00c14300ab9f35f87cb0c98c08e1e2d9549de5524","assets/Room-eohtsHrY.css":"665ec017cbd7e27d73b54a30f0abf54cb66492fe8f58c52827eaaf46c201c8ad","assets/Sample-BwAJLYsU.js":"b9285d901fd7cfbccb91a76618e4c4f249ced9fa3502d94e91505a2806134691","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-XNtD4C2S.js":"7097016b795f17e238dd02e72140aa4e917d10d4851c117b5202980d278f38b3","assets/SheetStudy-BlpK_vVT.js":"e5c8f54e577020c3feb7ba33033d16813d2cf11020ab5f1cd79d2fe71081c74b","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/SourcePicture-CKAHT8gG.css":"4396b14f00775d805bfa9f6ab346d264af412439a5ad1f7055ca406a4f18f218","assets/SourcePicture-QvszcoHq.js":"b1b5083cb528e3ed0155cdbff0c9da2a2766f59dc40b9e091efb3d8d1189740b","assets/Storage-D5enLwMH.js":"9f0f6dd2e5b9cb2db21fc564f6bf87fc9d26df97247adc448bfd531c77294518","assets/StudioHub-2BNib6LT.css":"a3f8056eb866d73b3c04dc55cd3d9c6c58185a716e42c9267d22def6d3c9b379","assets/StudioHub-CVGN07Q2.js":"2998a2f64074019fe553c24e1e2b9e787ea0631fcce6ef692b57c2b3000418f9","assets/TrimBooks-BvIoqqrS.js":"1d2a0c188907a1cd49dc13415b7b3d00f647f6b1845adaceebecc961891c04c7","assets/arrow-up-DIewNo7A.js":"7f8ac2a5e9cc641ad03ea051a68f5541eaa8bdaca5980f8b868eaf753314fb52","assets/audio-das4Cqb5.js":"153614d339689c6dd492d6f5a423e85e74de4b6461763d71fe065a973edcec87","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-DK1YYHsH.js":"9616e617b332b1838143b83483b0eb769b23963bcf4c82911a8ee187092a521e","assets/available-DayMZfL7.js":"7f38df9e318f99c943bc21a0411402da775b53c42c2b9e2a8e773384b2ecc236","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-Bei22Mna.js":"d9fcdafc582bb3f4c8e12a61270bb28681745406ec1db6e4ac2bf207857c5f3e","assets/checks-DqaBwE6s.css":"ec31028aaeff8babe7803d0cc3a2e7a0e78922524fc3a4704858bc310cdf5aa8","assets/circle-check-DxtxV2iv.js":"f77221bbf9e7d9e429b11ca072d1310379c5f28088dd8ae4565f93803cd37264","assets/copy-BzxfdvJ1.js":"301b8c0e50fabd1a29842d77544d6ae3e363b54042dd978fc5ce3b19cb5371ab","assets/external-link-BXnJgH0r.js":"1b485eb5846df5dd3048108bd82a98a5b94b7ff45ebe67426b19b29833847f8c","assets/eye-off-Dm04vBuf.js":"20e5fd0e318c0b6c12a915c4a17793f35733d8326b58dccf235b2d915967694a","assets/file-image-fh9nSNGt.js":"8e48a73331b03831c8d8027559f8d72f1b995853979d616a3b3440a17c6d5252","assets/finder-D4sno_nm.js":"2bbe3ecdbd40b88e77253f94717d1ceb878ad8e978073dd9c4722f2807f69d32","assets/finder-fgfIHKK-.css":"5c72bf2d99e17c4d494f1cea62b373863b704ba6a1c237b83adf52b54dd2f1e4","assets/harmonyPlan-Bc9tRzeN.js":"422fda40fe3bfdfd2f9003ba33884c5166523322f542a56958cfa6bfda5ace04","assets/harmonyPlan-DY0HxAn2.css":"2ec1f2b922aa175493f85c13712efb9664ca38a3f3a237c889922e01b78add23","assets/index-DSIaXlC0.js":"64eb89ea927323779d966f97fabc3d8513ed5ad84f2876e2abde9f61da4f52f5","assets/index-DXoAUcjs.css":"d765938eab661f48ce056c1b53b817b1764a62e2046dd568654eabcb2f291997","assets/jsQR-C9GxilMN.js":"a2997db352dce460b5732f7821eb87357f1f8588edce0a983abfc37e15f8557c","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-Bm43q4O9.js":"03090d186111d13849d0418c131e99827b17a9543ea960da5f770142bc5abeb0","assets/pairing-BtPhdX18.js":"8bc9fcd19e92462d623c41beae648da0cda8475376086a50a1910a2b12fe32ed","assets/pen-line-DEGogyZg.js":"3b56072f60e38a57df48e75280972cd1231313c3d406c5fea106dbb532e9d987","assets/portable-CJlWvbeK.js":"9dbeb920c235859f393800db0da41de790c9f17c1e2b36d8905d92c8c3fde427","assets/printPage-BVE7kq9M.js":"28ec21de9877e53cd7e1d28385bc73bd4b102f03a33234cd703cd921c28c1e2c","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-yHfQTKW9.js":"2067946defeff0bb6b2806fd569c1581fe984349ff025f7f8abad29456f1e0b5","assets/redo-2-1tJ19xcH.js":"d9fed5a9a963daec0edb8db575e6543cedc63acc38d34131263b41281865e8f9","assets/repeat-2-CIBof3Fx.js":"7a3881d4724832f3abfe16afd4751eb5e91ece0cc4b71b969201fb8a097fd073","assets/submissions-Dtn7ddsy.js":"8015810ec0594a7b259fdeb16c424e9e1e2bfa3578580d12d7ca4bafeb830a29","assets/zoom-out-CdGaBMs-.js":"0c85d9fafb7f7f2512d9fec8570dc50f72bf54633f5f1db8d50262a46c68b517","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5b08818437fb486332d2412d64c365169f18c67f8468d6821b6bbe3876671af8","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
