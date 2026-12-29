// Only the exact build manifest. No shared cache match, APIs, tickets or private media.
const SCOPE=new URL(self.registration.scope)
const PREFIX='shengyu-shell-'+encodeURIComponent(SCOPE.pathname)+'-'
const CACHE=PREFIX+'081c046ff99995'
const FILES={"art/cover-0.webp":"44fc744be942ccc71c5f3b35fa7772e8b9d5d111814339920a2b5d0afee5c572","art/cover-1.webp":"05ad0ad79fbae120ad6205aa2782223fb1662bb3e84041b77b96573b19033d40","art/cover-2.webp":"e040d1c04a82f6abc25cbf51a2c999811f16044e69bd529639e9028e5509ee00","art/cover-3.webp":"33af7a479faa8771b545cfa02cdc77466de724a77331766d4ccd8ef22211c472","art/scene-0.webp":"2145e14441faf5a1f7ec387d37e901c6c8fae05055d7e5e66d2d5a2fca3e0bf3","art/scene-1.webp":"f7c678a8c62d349ecd1d3e3a3b880fcdda4595e7f71803b52ef2c464f2246d26","art/scene-2.webp":"32e7ded92ea216d77a49c174edd3fcc5e1e3915fb68ac628c214154aae413f65","art/scene-3.webp":"6c87a671f26d642ae1d96ade5c6026f8f05da6a4b237304b9ca612693e8d8fe4","art/start-375.png":"8ea3265dc2a97069e10d9736602477cdab47d901d8e4ad8490369607d650808b","art/start-375667.png":"36489681e6004eabc422a5f0718403b89002eaa75aada034faf1a52e8baa5fc9","art/start-390.png":"6a1663367578c9573692396e50b3c5e5ecd801c8c0201b24f9f99b8b23b5f458","art/start-393.png":"abf8a7d96e8cbdbe3caf7ac8093cf4816026309b243dd976698ce013c7055d07","art/start-402.png":"c05ae7fef56e78a5be70b03992f7f32c27be76f0f2f14205bb80ab6600b510f3","art/start-414.png":"a3ec373e125647894d68f48db067c061ccf8619d050c282e575013b30c4ccffc","art/start-428.png":"841766fad9cbd5ddf096e895b5e04a76b0604cdcdea796caf118c77782237e47","art/start-430.png":"0d15e17154060563b0ad557d138c033ce50ecd061653ba1e3d6c8af71875d7b6","art/start-440.png":"68b133f6bc3d5daf90e00192a0bf1e319e8d564913d2f90fcf7f62ac92d2d65e","assets/Align-CdRzqDeQ.js":"961acde66b6964bb07c23f595e95b7f3e8d39f5b90b0de50e24d2306452e6de4","assets/Catalog-BsyBbckp.js":"5d4a01e360088500e8691a2b2c903b582aac5991eb054dab99197e11bbd6c7d9","assets/Catalog-DfOQlByH.css":"2d4c6db397e39e92cfb869fa2e35a1cd4926c891f5d7459e39eb2837342ad3e5","assets/EarCards-B_aRfkj3.js":"2b9c46b63b330feae12494fae8572c268751b93d2bf7a434bedfa571a1f4eff6","assets/EarCards-DIXpVgfp.css":"54d7875ce8c5089dc9ce22a9e1bb080ea992380140d21ac2c699d7dcbb131cc0","assets/Edit-BI9AeAWT.css":"6d75839399838f4a4c371fa7978f2d1510c9346f47ecae5f70b52d0c8db0d455","assets/Edit-DjRF8IgF.js":"0ad3876202bfd4846aba574027b7d4d57077acd64762242436e84ebcf0b54bee","assets/FindRecording-DxTI2M0E.js":"8a0c1758aebadf9c057634158f8d98d93779ebaca62bc767cc8244c28f26b5bd","assets/ImportDesk-DBMxwM1P.css":"25c678da9d5762e123f2c1de0cf5afdbb591f6f5654cbaeb53b8d110467dfbe6","assets/ImportDesk-qFsEW1wq.js":"d5de4ce281d53a4e0e59c190c990ae7dbd34753f1a302402e4d678e0c67d114a","assets/Library-CM6AGxNQ.js":"5516daa226e23f954fb3ea5ed0f049b14d187d01cc3d483a1a01f9ee31384b91","assets/Library-PpxQoxOx.css":"a4b5d979f2082562adc917be6ac6b376ff51cc4523cd8ea87806e540065ecf43","assets/Manager-B6sadsma.css":"3d812551ff472bd18e80ac5bce8b9d536d2af1918a095ab8dd8d1e97bb83c395","assets/Manager-CRAGdqey.js":"132bad7b5e122d8be4d7c0e29417ad78b77f3f61f574257e4c10d8024019a313","assets/Materials-BQgIrQP7.css":"77a7c6eb856ee5b86f24775ceed11ffc9132c3750502e4ac754b595aa9cfeb1b","assets/Materials-DO_DfxUb.js":"e284e1b9fedde0c830af70c6179085afc4b75d5efe85de84a87c6e162728cec1","assets/ReadChecks-CWGhxKQq.js":"f40375b75e97ab83da0294447021cdaa5d60b31beccd2bf52325861ed9036907","assets/ReadQueue-aIXEA8Xj.js":"e6b3efeaf1d361d70dbafeb885e27f73a021159f4351ce7e85d15543b55be4a7","assets/Room-2An3IYs7.js":"7b5a39de89c8e9491e7bad951d993843ffead3cdc8225519a96d3406f172419a","assets/Room-C1rEMucX.css":"7f3335be9931dbbf3b6fe38828c0fd21192333ff1068ee15ab4e89c72d52417e","assets/Sample-CWAZGnxx.css":"81d33880fa058690b10096e68673e79098953c4fd70fd14ee1e351e570001410","assets/Sample-DKGaYehz.js":"45f2e7926e8cfd6d56107adba9576ef0dde97b0f795a43def37cbd9c1b73b8d8","assets/SelectRecording-BMXex0MM.js":"91df6e3a823076aba221fe52379414dc989d2c395a1ceb3a0b4c173738d19bb0","assets/SheetStudy-BfHXEUIK.js":"b32d857385329f07592ed96a0388df80b2f439c9b4dfb93d25a4435faad0a4a3","assets/SheetStudy-Df_4LIks.css":"45efaecfe2395110e935a3867d6870deb4bd4122e853051fbf68a21be453275e","assets/SignalsmithStretch-Bav8mAzD.mjs":"97530b11d5bc01015af4cde40d6aa55ff10c40aa1294ca4c8c5762027d517a46","assets/Storage-BTOXuhNi.js":"bfed9266fabbcba92ac2ce88248f67101534e0c7dba3516a24ad461357167f51","assets/arrow-up-DvZG0tfB.js":"875b9aa2233aedb81fbabe09e8cdd6f0691f1db754f0a5b9eff5d9007c23b060","assets/audio-DL66pPIp.js":"38a95d819bd1bfdba272ab0e4e84993631039c320c31b09036ab27b88f180d6a","assets/audioSession-ql1n6SIu.js":"2f238ab5314a663be663d81087a3a0177f903246cb589bfe1fb1166857401535","assets/audition-C6jYffIP.js":"33651331001adc0b4e019dd46be2845f1ddfe927304c99a829f2d38626d1b297","assets/backup-BIs4iu27.js":"91a4ff95a77642e43d42e8e37df3114fd4dee4c5c47bfc60a3cafa8ca044258c","assets/capture-Cm5G08ea.js":"c015d1a27875451a990a57fcb90422aae60b64376aeadecbe44d10c2f80f6e4a","assets/catalogWorker-bvoxlyeY.js":"29b49b6a28d88234e630345f2f62b1a92f047416182720d0bbae703566fcae7d","assets/checks-CGmKk5DG.css":"1e813070ebb8c6adb4b0a452c4cb0ea1723c35cabea68b03e2f5488fb95fea53","assets/checks-Db1jkRGL.js":"0669966be9f7b3c6f27fc2a82e3022d833fab7e8997182f7c517d88010704d18","assets/circle-check-D_wbBmDm.js":"ec62c7d25951f9bc25b747edc4b1dcea70b58d2d7b6ba4093573e9d95f50b2c7","assets/copy-yMBHunrh.js":"10f512bf7eb6574da295fbfac440925f56c53e9813b2f8d929d1d24f598240b8","assets/external-link-BadmjZzb.js":"0f7ce84d80615ee34d2ec8c1d19f889688250d052ffe84dbc233a0a4428b0937","assets/finder-2ym3sZei.css":"f4349a65a556968cfc12fd1607eae2cf999e092b36af6f903e31a89e06f6b1f8","assets/finder-CzD27-wG.js":"fe6fe2b6ac85d4caf4784d45dc0780e503c6227fbfdf939e8c8a7f294a595220","assets/finder-fgVSfp1u.js":"bf3f7a111b7cac4987d04bdd67d5d176a3883525c378e328d30e96d9d1706766","assets/harmonyPlan-BA-OvvCt.js":"71cc4ef0c87a412df5bd5ce2deba75e52b7de4eded6bd480055c019d6507c6c8","assets/harmonyPlan-Cs2A3iAD.css":"58149e160a067c16f249de89b4edffa93f58f1f294f74d8ed9629b7f724b9fd3","assets/index-Cmis0B5I.css":"cb27ce1743d79accdc47416a338187a4f4a83cedf569a26e817e022195f221a3","assets/index-QmGJT8_3.js":"926d074cb3ec58010d9be4b4143e0276ca301f8d1f33fded3836aac9f2fb3505","assets/jsQR-CYc9NmAr.js":"d5d454a4c54c1abe7037a51f2acaf076bb8f4030a6cbb61f6dd82c2d7a87e848","assets/linkCandidates-BkIieYal.js":"b08a569c1b833a11540c3eb27f8a974cafd60d91c84c745349bcee045d244722","assets/measure.worker-Ck7uwk0A.js":"755832dda7ebf6f9533c83d55a9f4a2ff8dd9b2d3a50a32735fb918a657aa086","assets/musicXml-CK6Pgkps.js":"f39adca2c9c22d14836de6656ccfe15518ff08fe3d6c3bb442d7eda9207c2f0a","assets/pairing-CDigbtew.js":"b54a5e303c15ccf33582183b4dcf812101a52ef006bbcedb020299b10bb4077f","assets/pen-line-BC4qM1cA.js":"0158af787cb66b31690f091c7db723e87d03b252218072fc4044558e6caf4095","assets/portable-CENMp3RB.js":"8fd39f757124a8346a0cba62fb346583b300f9321134cfcfa557f73beabb2add","assets/printPage-DN4u_jXz.js":"1c5dc2eda758133e563c9ab52daeee40c7f214538f972c3a0a09e60b8316fb95","assets/probe-Dq_wA3fK.js":"6072eb0f26cf154e6528be6998fe23cc9e3ac78d1093c97ee04cf18db9ff2027","assets/qualityText-VqBpnWY6.js":"bfb3fd52be04abc0ab4883c86e0d2f4e05b57662d28e73a39b9639d1ac3151e2","assets/redo-2-CGZ599n5.js":"4f66082602a8272bfd41a621d823cdd3441a33909e28e043cd9acff113844685","assets/repeat-2-DaD_RqHe.js":"a46ff5bedd1f3f6bc18485287d3ab1d9c60b3990282e643fa80f41820336445d","assets/scan-line-BQUBt56L.js":"39e71c11b4e2f48c4de3c8aef2d40c85c357e6c73b13078aa2a35a833147b87c","assets/submissions-NWnSr3KV.js":"a1c37a09bfee3d81452ccfdb7d7c1a981802d0ba7adc9afc7394d52e8ced3a01","assets/zoom-out-UElLcyay.js":"3510d0ee04bb3a89a1ab95de4903cff21c1f69d827f897a97046194c1ec7efb6","cc0-piano.txt":"8d9e8d259574e0d749ab3f2fcbddd41d2779bb85b0c1ebbcf08e77422ebd2e8c","icon-1024.png":"6f2721d87900b8ee0ec6dda301b55bae226194e44ac8c4fd3e4ac53ca85ed3d4","icon-180.png":"65f303d47e6d13db10dd522a356a4bb51310b04e0c31e3c39ca2d440606e2414","icon-192.png":"2fd772d74866c1821c6e7297a8e29bf5bb9f9ade1ef331013aa0cfa4b885f8a8","icon-512.png":"c8b9b3909203370d9c9fe094b5ce1475454f0e72ad54b8b43a50178f43401d1d","index.html":"5b457d81059b4baba2e0524e430881d60aafc7b9548fe7403fbc386c0a3a3820","keys-s90-89c8a8840903.dat":"89c8a8840903eb42e930c2c918d136a3e461c3fa6ee442d32efc34daf070e4d3","licenses.txt":"4cbb97afa90250c41a2d2918ae3ebc25d32c00b567b06a1c6de3192bf5faac55","manifest.webmanifest":"a6468c9d17b7442e499414649136d3897d242fbb0e841ada12f263333528e47b","mark.svg":"e2695d1314a7d99e5ffe7b05b80bd355b8cae2c491f16a5067fceccdc007e8f1"}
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
