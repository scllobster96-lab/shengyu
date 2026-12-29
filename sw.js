// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'a4c0583e8a12a0'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-kpZCz5P7.js":"6df6bf9d9bfa0a8a9657b2d7c40d54025af5434f969d9000835252155e57f5ce","assets/Catalog-Bo1zFmev.js":"0f5bc1ee55c4607c870516ae503e63c316a1709730bc78b4970065fb2eb8ecb7","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-Ckr0Bjqc.js":"b2a7956f16dbdd80d04cc3ef9f227567310a49ddbef6543d5449cd05b1aef59c","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-hGUrJZM_.js":"aaa3e93faa76ba4109868cc3b0e45b4fdd161c1aa51a15acb264f65911310976","assets/FindRecording-BmD9MOgE.js":"a018f1c7b938d0e2bcd15882e62aeb65923d508dea3d8b5b2c3732f76f63bea6","assets/ImportDesk-BsNmsr7J.js":"a592a430b39062153e1a3c6381794e0a6f3f4f20d50f356a97fe84db8b56dc06","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-DAV5WubA.js":"adea5b7c009090957e2ecdf9cb128e1a6aa438c8e2154df57587110d1755f7fb","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B764bw2W.js":"c8f8b63fbaa84383f616e271bcec9ae1769b923f0bbc518d40ce50e94f4e830d","assets/Manager-CpG8RKD7.css":"eec14242366fdc0b3590f6dcf14312a0eae067dbcad9a54b0bb93ae9509eb946","assets/Materials-BCeR_NB6.css":"bffc5aa298835c6aff3af86a56de59348b95b3ab52919c093f2adfcb66b4b3e8","assets/Materials-BLv9aXoS.js":"a9ff22ceec327adbc5fd8db1571a99f638732ff06938ec1f1b562d7a3f1cbd9f","assets/ReadChecks-Io5VR_rO.js":"4632ba822aac39409f91e2263664caf25f15d31b3c555877092de7ed055b55a4","assets/ReadQueue-Bw3bZO9S.js":"680cb2d71891254bfe9ecf04a1633f8665453a4ac40d5f7db5e5dfa6933f8d01","assets/Room-DAOOpKNx.js":"8d02be6e99897ce2eede9a5cf5140228a481959c2e442ebaf46aa8693a02216e","assets/Room-DBg_R0-O.css":"60078ad3ac09c330d69beb3316a20d1f4784c83fb2f4c0ee2dd0bc1f887a8cc8","assets/Sample-CE441-fH.js":"d861fc31065dfe603c3ca92a24557021246da0d121790435d4cd8ea02ada7843","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-v6szmByF.js":"d8dccbeaf841996c23774a4e61cb190979f0f6c0ff56b8b33bee3184484bf366","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SheetStudy-_GfxseGH.js":"450086fa91ee2e44b46468419ab984fb92a3ed57c816b083ed239c6029369c34","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-Bitf8Z3e.js":"a0aa9edd1073d8efcf8ef392a1d3ce9880eb182843aee12d354fea263065abef","assets/arrow-up-Dkp_TTix.js":"1dfa02622d851086377d9933a06b84144c4be79e79dd3da5010e5a77b50dca62","assets/audio-CuDZ7FQv.js":"a4088f57c067cd7e3a29664c8021afd966246bd166f4300e7271bd6e6c6a7aa3","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-kLNndd8j.js":"c411fd979eb0e6e26820d8a2dee4ffe924b3b5437f99afd34cae092fed7087f8","assets/available-CXow_Aam.js":"dadc148f543fa13f8bfd125f253254d7409e3edbeda6c2c058321b821e5f8ad1","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-Mf3wGnHI.js":"ef7ab4b15e3be75fb06f79658861b630f45e10c91bd4dfedcda00f72e69e1c99","assets/circle-check-C3-YX84y.js":"94280d67e0c937ea9bd2b3c1007f5ea4d1091a6886444469423e6c6ae09bf5cf","assets/copy-CQCroKFd.js":"d02064bd255f646b6f79d2fd4cb8b07343499e3a701d3f871dd52ef0d7319588","assets/external-link-BflX5QgG.js":"70377ee2fe0ece7c4c88395bdf82bf5d378f03d27c413bc643767f02fc5546ef","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-DZHrdY8B.js":"3d81f007d7ba26243f3b7581f34ba27a1fb06ee364d5c2bbe1a9b588d7c8cc87","assets/harmonyPlan-Bahcywbw.js":"4b31bce28cb762476d09e9e2ff1c2caa6773269894199d5736f53032841bef29","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-BAEUl245.js":"9852190ebb686b109c5a0c5fdf45a9dcfd4c005d41ca73a38259987a1d35225d","assets/index-BeNngB_0.css":"b76a565200bff7ed8f38d0d9ba1e018228eb3e32853a63f5f6e212f502ca4b86","assets/jsQR-CnsFEGUB.js":"5fa6d04b7b03e8fd0ca0dca5ba014c3e6e0d26fcf574cbe2016471e74939361f","assets/linkCandidates-D4NC3-WG.js":"143e79441aaa5a68e9493451f6a60a0e93c86ef06a77792391667b67e04e07a8","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CzmTi5oz.js":"87c86df0a9beb13bdfa9af0f1aa7680dfd74761184d29705f280d258f688ac1d","assets/pairing-Du5OL2g7.js":"f5c85642f5a30af8246c63f4e62dbff094e3eb88d45d9acbecbb0d03ad4cf612","assets/pen-line-Bialk5m6.js":"bc70de09ff55160b71d0b710c40aad9f8d75edbb28349c9c471dbf82654ac470","assets/portable-B5GB4F56.js":"3230a1d1fb3c77763668e6b2d52a9e34028874262cc14cab06b70562ca666802","assets/printPage-DOdBmtCz.js":"a31dd8dafb8c78eb2d6b8923a197531a4bc896d92bc88be279f2a6366e3bc615","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-gfuJsZjy.js":"b870e986c688b213b1bfa29891db8b8643a064abb7bb9ee25edca19488d9f114","assets/redo-2-MA4_FuQo.js":"6177f23e6722c05c5ea57d8c811acd601631d6128dadadb61b734b3a6087221a","assets/repeat-2-CkcsDc_R.js":"af3b1050537afb4c4a4117b565d3c0e6daebef7a791370eecc16414ab4bdfde3","assets/scan-line-CK6eJqP_.js":"a2ee9b5bb8d75b52ff1d15f7a7338f9b81dc12531cd3f198eb3d39ee04ad0503","assets/submissions-XZmRfr8R.js":"c4da8c48802050bcdc25169e20f136dda71f428ace6456fd985cfb62c353fff4","assets/zoom-out-Dwhf59ku.js":"edb2e4b279eb332d489b1ecb6c2dfd0ffc79a700f9ec36d153680da5b5769aa9","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"0c95bc6854f7114ea576ef9ebfd32d4f4925e48f83cc8d8eb285d7c59026b3c9","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
