// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'0d14195b5329bd'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-C-xwv67F.js":"b007281d521b7b38a618f689f0e0262bfb38f528e31b0bb7d2b19a93b447ac61","assets/Catalog-BX2PZZq5.js":"f7bd72e01a43dd5122c177b5c859a4494e16c05e45ae51c52e2e059eeb095086","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-BygRDeC7.js":"c184dc650ab05dee57e67728f00c9658bf933a6646fb045ab581e8477387ee2b","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-Bc4RcA8u.js":"7e4416198bbc2b20c80a5933a4e66507a344361641bbf00ae10f02eb9ac62e47","assets/FindRecording-DYDZuqqt.js":"214880c249a13147755b3963762fab90329732e94b7700f9cb86b1fb4bea0a97","assets/ImportDesk-CaLTojfF.js":"ed3333f3ad80647e3717d45e93a23428a994672a2c5c0978f5ca5fe5e9aa0d46","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/Library-C2Rzj5IA.js":"f2fcbf61abff877aa98c96f22bc174e5a1dc0423b8c21b226946f6e325279273","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-PNN_iXe1.js":"0e33c432e6dda21e7e663c02a15c58fc2eec5c48b59c6273e51c47b264fb1598","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DtpsX3zS.js":"851fcbdc6231955834fc42c483d032c44d29ec2c1c7bbe0ccf7a9cf582311f29","assets/ReadChecks-NLJQb9zO.js":"0a78d352ae54b8df698a5382e5bb5e874b43e530f28ddcd2f331eb60328dc17d","assets/ReadQueue-DHpaoAEu.js":"9df4aa2db0c1b412ab3b062364e20ed7f6fe5e479fa1d734875cbfe0974dbfe8","assets/Room-B7_dDwnM.css":"45594cef7d53eaee10c2cd7b0751407a577f137d22a8f687590907cabb09c74d","assets/Room-CjURrUSX.js":"859b81efed0509a0aacd6b32b4ae7ee2cf04f723647995d3b737276f800d608b","assets/Sample-BnFrVK52.js":"314fd3e749ab2e37b9dfdec618f4b185111fbea789501f73a74289b992558103","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/SelectRecording-CA0Vq050.js":"1ec3f97f22c3673d8d8cf593e4683d3f7faae5455b5187819e21498ddbecf3ac","assets/SheetStudy-BemkZOES.js":"5e08299bc361134bd83074ef4763aaeb1b57b4656a9a4d08a0c5ed9c5d303f2e","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-CG0Hl44O.js":"74cb2ae83912aa17a42bbf7654b2c7206008f9a3535917ce5461ed14352d6c13","assets/arrow-up-DA3hdrff.js":"ecbc52d565aa02f6f13d25732d71c127f678c02b2c704b9da5c8ed5e9fe10c2a","assets/audio-BuCSYRvf.js":"cec5f4145b446ef0ca4d587a31d2ac1dfad0b871349606e0c2e288e871832627","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-BnP7TEpM.js":"cb82e458be608eb80ed77aa961dcad08d1105dcc9e2cfc67bfc41582fea81a87","assets/backup-BnfH3jL7.js":"925e8d834a98c65c0ae6369cfb15b2adf17a1383add493041a4fe6ea3d8cca3c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-CvEz74o1.js":"0da9f7672d9b65b9e7254531f457fce9305c79288bc5e79377153ff6b7f5a96a","assets/circle-check-C29ynsxV.js":"473c699f171421a5584f543cc1f6172437f3e7e28b9e6a1e3005f5dd23fa7b77","assets/copy-B4S2xfEt.js":"04d45de220d4fcecbc5eade0cad22283312b9755eca9bc63fb56b0aab58bf933","assets/external-link-FIYOVszc.js":"b0c98d9be2739af07fb1e0bb425c75cdd4f8ca827da83267b3799e77caf1f804","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-Dw-TaohN.js":"ef254cbabecb379c7884db64376602bbe0497b94429232f975b8bdc5bf3bd6c2","assets/finder-tOUBkWFS.js":"8e3e570bcc36ce8f9265b6428e48beb70e3cc3751f4d886cb946c9da74e91a75","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/harmonyPlan-SdC4mpnE.js":"f0a63d9c72050d58eaa91067ac8ada8548149c8bc1df8198b7e718f08ed1e2d5","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-D0ma-NRo.js":"925ef05bbd803496d3d4bf261fb1e5d7b1c26307baf8387ee9aa2e3bb768f63c","assets/jsQR-DSkxzkTu.js":"517a939cb3ceb4b08a2f58ac45a567fd96c6affffc400f248afc95a85e4ca66b","assets/linkCandidates-DEPkhKpL.js":"0af5f6a78bc3bfa49fa3bb6a76c818b82680691fe879537baabec3c138c66f16","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CZHEAxmm.js":"1c6da21a75a4104db0be89189250e01196d504956dec3135cbdd1fa99855a799","assets/pairing-BJLs4XPP.js":"6c5ef82f21a81592d50f7af8bfdce611f0d6df2d440b74cbf5b4302254508a47","assets/pen-line-CFH9hRAa.js":"70264bc88572a59cd3a81f0b788b4878e1de1b84e5e9137b93a67e37fdfc69ae","assets/portable-D6fQOw-f.js":"c5f1a31d3a4137ee9efe7cbcee1261e317361aa1ae4f44eec257f00f8bf09ae1","assets/printPage-BN2AL0Wh.js":"53a85624136d5557aa703b760ccc33ab759be371f80dc1be952f21351fef5d1d","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-BbTC_rMB.js":"41aebc2d7d48160a8281e6af427aed063f715dae48c885aa0057c31801f674d7","assets/redo-2-BpYD7gxK.js":"1270849414b05fd90d7e441c3b53447815afa4559dd413a2b7a25840844fac57","assets/repeat-2-O5zjw9WA.js":"c014946ba184f705afc7821b914f739eae6b47e6e9e25926233245a216d01fdf","assets/scan-line-DBGDRKZJ.js":"70f58a34647283ce0bdb2113c805d1702d9d108f6a05ba710e1c9bfee3a4bb03","assets/submissions-j-950ICN.js":"fbb98bdae4ee4ee39b6ddad2ff40dd4d9570bcc031aec8b6f72dc50670b4a957","assets/zoom-out-j9N4oOhi.js":"07ffaf59d9d7a245daf7dcdf8a9fccbd93c2495417cc7a4f46db23d1118a992b","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"e46f594b77a8401cbe86b2f2da3a0ac54bdbe31ef10201dbaf5481c327711e8f","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
