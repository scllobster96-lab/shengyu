// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'f1ade6e9d4a7ee'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-Cvl8bhIc.js":"1f24d0e1ce767da969e3b8d69237cc9be116e3f10576670231068eb43f921db1","assets/Catalog-Cq3AnUH3.js":"48d6f81f89c337c14ae7a6e59eba82eec0d0f12eb0d3c5484a83eb9d6143ea8e","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-DD-hB3R_.js":"c347d1201ff70917eb3494e050e2254a5b94cbfba225d757655f3266647e69ac","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-CjUAEb-R.js":"6a9269af4bca4576761110e1a45a4fd44127212db9d30f21d6bd3a51e5df9c2d","assets/FindRecording-BeK0NDQb.js":"813c1c275bf88a3fa4b7bf55fc36a9aee02bbfc27c95e43ebcba7a16baee5be7","assets/ImportDesk-CwAJczSu.js":"e93972eca1f318f1f7e0df604a8483fe05b729e7ca528ca21ca7c30d63b64fe2","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-D5pA1Jiy.js":"56dd016aef5e7d33d829c00d606481a821a186e62e8473000a3d9b429ba2a19f","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B1sH1N5N.js":"f089f19118a58dd746edc5421e8a97d379748b33ea3a085febe90c34e501c187","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-OQf1gn0H.js":"c24be88a12cb45fcd4185909276f1a6be6870e181cb5c42a1a680fe8953fb6d7","assets/ReadChecks-Cq_LZoV_.js":"c9b1576c0b4612532a4bb03b70219e8fd5e8e24f6d7efb512820eaf0d1936e6b","assets/ReadQueue-YF55kTTz.js":"610367410fa584f5c21d2783d8cefe80f9f72bb7c8aed7797b4b163c830a374e","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Room-JZADhZx3.js":"decbb0776c19b501771702f2f975e2008ab2f9cd87b72ac4c3db45528239df76","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-D2VDhNGy.js":"d7048fc596c326606ffceec03c60a46693f8582488bf2f6e545248e4374f6991","assets/SelectRecording-Ch5IvYrh.js":"441d1b1dade750f88b7b9db788612b7c50f4b9f4e184952ce9c99da09d7f47b9","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-bHz-dl-O.js":"0ed23755e94282b3323c5c7a73a5a98d86927093023f0c4c8bff37ef72421378","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-D8_GxdRf.js":"aabef96935da63b12fb670cfe242141c3f8a0aa0db2083a2949300eae42ea395","assets/arrow-up-Drwu-9-k.js":"60438d695c682442dd6fd1a9dcfd777823a36b46864e67499e9b2e4ed89590ae","assets/audio-Brrj3JGW.js":"624751d6a7709a2d86cf99f09d0d4c80bcf791fc5660db0301673bfd6c8509e8","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-ewecFUt4.js":"fd01823af0265a8f87548a146150d27a5f4ab152c721161747676652cf0a2b93","assets/available-d_WclHBH.js":"535b250a628de6d0e52ce33b3714a79a5e448a10c639972f8e2d1a40554276ac","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-wJ_9ZHkF.js":"b2e20eccd9a3500bbd3d5fee68ec42b18bd2507c3b82cd6816af19696a196c05","assets/circle-check-XIZVa01v.js":"2de5acd257e1814f332afc4f51df663d0b8e3adb8909cd286a26c818aecfca24","assets/copy-C9YCEOUX.js":"cda20480708e827aeef8ed8d30db7fdf42d0e9452eb3421d163b5fb4674c47dc","assets/external-link-DhY64LGj.js":"48f13b95ff125518b8d4797bae6c3e6aac9d75d6a00a17fb07a1b679b28dffd8","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-D22h52_y.js":"223559b8cb47b52c8cd6a5dd9b10d6165563c8c5eadd61f490efcc06138a0d00","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-DDNWrwpY.js":"a1155a955c86b659938c75d6a11cd63bd73aa4af57fc159c0722f885bf0b4d11","assets/index-CZgHLvcp.js":"e2f02a841a30bd149be6be8612273bfce647e5b266ef23e860e80c10354ae396","assets/index-Wd76Mgfd.css":"960e88e6bb6be0626c300e26c580b1668c623858a81cd19d810537af2e3f2f1e","assets/jsQR-Bzlf1XXq.js":"4e93129558e81155f64441eb1da00dec46615790a79c15703e11e4b4a8786d78","assets/linkCandidates-DkFQQEdw.js":"5872ac16b671e3cb0d188f3481a7aa90e74591753da49d689c0a548a622d8300","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-QVxsJvz7.js":"817ce067ada341554ada57df7a976c98af4902f5e0792cb62572b9add3c28042","assets/pairing-DB1hcj5x.js":"4c2442f30bd32e5d15b78c7586ec0c875c286dc9576380055201f510bee34fec","assets/pen-line-CzZOTJYH.js":"de2e6549823fd2368afd739fc5fce30269e46f25b3e870a6d312e08ca81a9bda","assets/portable-DLCwtryS.js":"43d25063da7bc197fdb5b90610ab85bff3ade85e44c0f91638fa04ba325f1385","assets/printPage-CBKyhJNt.js":"00240dc08ab8f64d235282f37d869b84bb5ed0ea3af49d20c42fab6801416ff4","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-C9zu3kTL.js":"17a62b3a53da66495adc8425c8aacd29eb198afd35ae7a97052bc0baff874f3b","assets/redo-2-Dol-Zjk3.js":"b8c6a28ff9afca417097823ab7177af06dfd2f660ccfcc000040b355656f6023","assets/repeat-2-B6c0EQHn.js":"9baf0090f5fc4cbe67bcf185a3a4450286cb1bd7e3d9234aedd19f18e21ed53b","assets/scan-line-CJTl6QOW.js":"083b32c88d6f4c513322ab5b6474c9593225ed2f944d2370fd6339b35327c2a2","assets/submissions-Brs63sJ8.js":"e2667b92d9d7dbc3d15bae5b23372d08efc11eb03ab21f0ff443ca3ce8a02d48","assets/zoom-out-CVLJ6ZsB.js":"3ee34a9102a1c5946cb6626a6e40779167fa981f0982bb681a316e1d8a8d6fc5","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"b32d0e83749bb7fc0fb260eaa91a335661f6c3dca2ac74d215e33e27a8a747de","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
